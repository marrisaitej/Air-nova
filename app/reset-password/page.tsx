import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { ResetPasswordForm } from "@/components/reset-password-form";

export default function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  return (
    <Suspense fallback={<ResetPasswordShell><p role="status" className="text-sm text-slate-400">Loading secure reset form…</p></ResetPasswordShell>}>
      <ResetPasswordContent searchParams={searchParams} />
    </Suspense>
  );
}

async function ResetPasswordContent({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  return (
    <ResetPasswordShell>
      <ResetPasswordForm token={token || ""} />
    </ResetPasswordShell>
  );
}

function ResetPasswordShell({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050816] px-4 py-12 text-slate-50">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.14),transparent_25%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.12),transparent_22%)]" />
      <div className="relative w-full max-w-md rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_25px_90px_rgba(12,18,30,0.75)] backdrop-blur-xl sm:p-8">
        <Link href="/login" className="mb-5 inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-white">
          <ArrowLeft className="h-4 w-4" />
          Back to sign in
        </Link>
        <div className="mb-8 space-y-2">
          <p className="text-xs uppercase tracking-[0.28em] text-cyan-200">Secure access</p>
          <h1 className="font-display text-4xl font-semibold text-white">Choose a new password</h1>
          <p className="text-sm text-slate-400">Reset links are valid for 30 minutes and can only be used once.</p>
        </div>
        {children}
      </div>
    </main>
  );
}
