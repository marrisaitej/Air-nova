import { createHash } from "node:crypto";
import { hash } from "bcryptjs";

import { prisma } from "@/lib/prisma";

type ResetPasswordPayload = {
  token?: unknown;
  password?: unknown;
};

export async function POST(request: Request) {
  let payload: ResetPasswordPayload;
  try {
    payload = (await request.json()) as ResetPasswordPayload;
  } catch {
    return Response.json({ error: "The reset request is invalid." }, { status: 400 });
  }

  const token = typeof payload.token === "string" ? payload.token : "";
  const password = typeof payload.password === "string" ? payload.password : "";

  if (!/^[a-f0-9]{64}$/i.test(token)) {
    return Response.json({ error: "This password reset link is invalid or expired." }, { status: 400 });
  }
  if (password.length < 8 || password.length > 128) {
    return Response.json({ error: "Password must be between 8 and 128 characters." }, { status: 400 });
  }

  const tokenHash = createHash("sha256").update(token).digest("hex");

  try {
    const resetToken = await prisma.passwordResetToken.findUnique({
      where: { tokenHash },
      select: { id: true, userId: true, expiresAt: true },
    });

    if (!resetToken || resetToken.expiresAt <= new Date()) {
      if (resetToken) {
        await prisma.passwordResetToken.delete({ where: { id: resetToken.id } });
      }
      return Response.json({ error: "This password reset link is invalid or expired." }, { status: 400 });
    }

    const passwordHash = await hash(password, 12);
    const resetSucceeded = await prisma.$transaction(async (transaction) => {
      const consumed = await transaction.passwordResetToken.deleteMany({
        where: {
          id: resetToken.id,
          userId: resetToken.userId,
          tokenHash,
          expiresAt: { gt: new Date() },
        },
      });

      if (consumed.count !== 1) return false;

      await transaction.user.update({
        where: { id: resetToken.userId },
        data: { passwordHash },
      });
      await transaction.passwordResetToken.deleteMany({
        where: { userId: resetToken.userId },
      });
      return true;
    });

    if (!resetSucceeded) {
      return Response.json({ error: "This password reset link is invalid or expired." }, { status: 400 });
    }

    return Response.json({ message: "Password updated. You can now sign in." });
  } catch (error) {
    console.error("Password reset failed", error);
    return Response.json(
      { error: "Unable to reset your password right now. Please try again." },
      { status: 503 },
    );
  }
}
