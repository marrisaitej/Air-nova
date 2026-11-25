import { createHash, randomBytes } from "node:crypto";

import { createAuthMailer } from "@/lib/auth-email";
import { prisma } from "@/lib/prisma";

type ForgotPasswordPayload = { email?: unknown };

export async function POST(request: Request) {
  let payload: ForgotPasswordPayload;
  try {
    payload = (await request.json()) as ForgotPasswordPayload;
  } catch {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const email =
    typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  let mailer;
  try {
    mailer = createAuthMailer();
  } catch (error) {
    console.error("Invalid SMTP configuration", error);
    return Response.json({ error: "Password reset email settings are invalid. Check SMTP_PORT." }, { status: 503 });
  }

  if (!mailer) {
    return Response.json(
      { error: "Password reset email is not configured. Set the SMTP and EMAIL_FROM environment variables." },
      { status: 503 },
    );
  }

  const baseUrl = process.env.AUTH_URL;
  if (!baseUrl) {
    return Response.json(
      { error: "AUTH_URL is missing. Configure the public AirNova URL before sending reset links." },
      { status: 503 },
    );
  }

  let resetBaseUrl: URL;
  try {
    resetBaseUrl = new URL(baseUrl);
  } catch {
    return Response.json({ error: "AUTH_URL must be a valid absolute URL." }, { status: 503 });
  }
  if (resetBaseUrl.protocol !== "https:" && resetBaseUrl.hostname !== "localhost") {
    return Response.json(
      { error: "AUTH_URL must use HTTPS outside local development." },
      { status: 503 },
    );
  }

  try {
    const user = await prisma.user.findUnique({ where: { email } });

    if (user?.passwordHash) {
      const rawToken = randomBytes(32).toString("hex");
      const tokenHash = createHash("sha256").update(rawToken).digest("hex");
      const expiresAt = new Date(Date.now() + 1000 * 60 * 30);

      await prisma.passwordResetToken.deleteMany({ where: { userId: user.id } });
      await prisma.passwordResetToken.create({
        data: { userId: user.id, tokenHash, expiresAt },
      });

      const resetUrl = new URL("/reset-password", resetBaseUrl);
      resetUrl.searchParams.set("token", rawToken);

      await mailer.transporter.sendMail({
        from: mailer.from,
        to: email,
        subject: "Reset your AirNova password",
        text: `Use this link to reset your AirNova password. It expires in 30 minutes:\n\n${resetUrl.toString()}\n\nIf you did not request this, you can ignore this message.`,
        html: `<p>Use the link below to reset your AirNova password. It expires in 30 minutes.</p><p><a href="${resetUrl.toString()}">Reset your password</a></p><p>If you did not request this, you can ignore this message.</p>`,
      });
    }

    return Response.json({
      message: "If an account exists for that email, password reset instructions have been sent.",
    });
  } catch (error) {
    console.error("Password reset email could not be sent", error);
    return Response.json(
      { error: "Unable to send password reset instructions right now. Check the database and SMTP settings." },
      { status: 503 },
    );
  }
}
