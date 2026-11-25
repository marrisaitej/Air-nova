"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import {
  Activity,
  ArrowLeft,
  Eye,
  EyeOff,
  Globe,
  HeartPulse,
  Mail,
  Wind,
} from "lucide-react";

import { Button } from "@/components/ui/button";

type Mode = "signin" | "register" | "reset";
type AuthConfig = {
  googleEnabled: boolean;
  databaseConfigured: boolean;
  passwordResetEmailConfigured: boolean;
};

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [authConfig, setAuthConfig] = useState<AuthConfig>({
    googleEnabled: false,
    databaseConfigured: false,
    passwordResetEmailConfigured: false,
  });
  const [configLoaded, setConfigLoaded] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/auth/config", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load available sign-in methods.");
        const config = (await response.json()) as AuthConfig;
        setAuthConfig(config);
      })
      .catch((loadError: unknown) => {
        if (!controller.signal.aborted) {
          setError(loadError instanceof Error ? loadError.message : "Could not load available sign-in methods.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setConfigLoaded(true);
      });
    return () => controller.abort();
  }, []);

  async function handleGoogleSignIn() {
    setBusy(true);
    setError("");
    try {
      if (!authConfig.googleEnabled) {
        setError("Google sign-in needs a configured database and AUTH_GOOGLE_ID / AUTH_GOOGLE_SECRET in .env.local.");
        return;
      }
      await signIn("google", { redirectTo: "/" });
    } catch (signInError) {
      setError(signInError instanceof Error ? signInError.message : "Google sign-in could not be started.");
    } finally {
      setBusy(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");

    try {
      if (mode === "reset") {
        const response = await fetch("/api/auth/forgot-password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        });
        const result = (await response.json()) as { message?: string; error?: string };
        if (!response.ok) throw new Error(result.error || "Could not request password reset.");
        setMessage(result.message || "Check your email for password reset instructions.");
        return;
      }

      if (mode === "register") {
        const response = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });
        const result = (await response.json()) as { error?: string };
        if (!response.ok) throw new Error(result.error || "Could not create your account.");
      }

      const result = await signIn("credentials", {
        email,
        password,
        redirectTo: "/",
        redirect: false,
      });

      if (!result || result.error) {
        throw new Error(
          mode === "register"
            ? "Your account was created, but sign-in could not finish. Please sign in with your new account."
            : "Email or password is incorrect. If you are new here, create an account first.",
        );
      }

      window.location.assign(result.url || "/");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Authentication failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const isReset = mode === "reset";
  const isRegister = mode === "register";

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050816] px-4 py-8 text-slate-50 sm:px-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.14),transparent_25%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.12),transparent_22%)]" />
      <div className="relative grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#080d1b]/85 shadow-[0_30px_120px_rgba(0,0,0,0.55)] backdrop-blur-xl lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative hidden min-h-[700px] flex-col justify-between overflow-hidden border-r border-white/[0.08] bg-[radial-gradient(ellipse_at_48%_42%,rgba(14,165,233,0.2),transparent_38%),linear-gradient(150deg,rgba(8,23,42,0.98),rgba(5,8,22,0.98))] p-10 lg:flex xl:p-12">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:48px_48px]" />
          <div className="relative z-[1]">
            <Link href="/" className="inline-flex items-center gap-3" aria-label="AirNova home">
              <span className="grid h-11 w-11 place-items-center rounded-2xl border border-cyan-300/30 bg-cyan-300/10 font-semibold tracking-[0.15em] text-cyan-200">AN</span>
              <span className="font-display text-lg font-semibold tracking-[0.28em]">AIRNOVA</span>
            </Link>
          </div>

          <div className="relative z-[1] py-12">
            <div className="relative mx-auto grid aspect-square w-full max-w-[340px] place-items-center">
              <div className="absolute inset-0 rounded-full border border-cyan-200/10" />
              <div className="absolute inset-[9%] rounded-full border border-cyan-200/15" />
              <div className="absolute inset-[20%] rounded-full border border-dashed border-sky-200/20" />
              <div className="absolute inset-[30%] rounded-full bg-cyan-400/10 blur-2xl" />
              <div className="relative grid h-40 w-40 place-items-center rounded-full border border-cyan-200/25 bg-[radial-gradient(circle_at_35%_30%,rgba(103,232,249,0.3),rgba(8,47,73,0.82)_50%,rgba(5,8,22,0.95))] shadow-[0_0_80px_rgba(34,211,238,0.18),inset_0_0_35px_rgba(34,211,238,0.14)]">
                <div className="absolute inset-3 rounded-full border border-cyan-100/15" />
                <Wind className="h-12 w-12 text-cyan-100" strokeWidth={1.1} />
              </div>
              <span className="absolute right-[4%] top-[22%] rounded-full border border-amber-300/20 bg-[#0b1426]/90 px-3 py-1.5 text-xs text-amber-100">AQI 78 · Moderate</span>
              <span className="absolute bottom-[15%] left-[1%] rounded-full border border-emerald-300/20 bg-[#0b1426]/90 px-3 py-1.5 text-xs text-emerald-100">4 local stations</span>
            </div>
            <p className="mt-7 text-center text-xs uppercase tracking-[0.28em] text-cyan-100/70">Air quality intelligence</p>
            <h2 className="mx-auto mt-3 max-w-md text-center font-display text-4xl font-semibold leading-tight tracking-[-0.04em] text-white">
              One breath closer to a better day.
            </h2>
            <p className="mx-auto mt-3 max-w-sm text-center text-sm leading-6 text-slate-400">
              Your air, your neighborhood, your next move — all in one clear view.
            </p>
          </div>

          <div className="relative z-[1] grid grid-cols-3 gap-3">
            {[
              { icon: Activity, title: "Know", detail: "Air around you" },
              { icon: Wind, title: "Plan", detail: "Your day outside" },
              { icon: HeartPulse, title: "Breathe", detail: "With confidence" },
            ].map(({ icon: Icon, title, detail }) => (
              <div key={title} className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-3">
                <Icon className="h-4 w-4 text-cyan-200" />
                <p className="mt-3 text-sm font-medium text-white">{title}</p>
                <p className="mt-1 text-[10px] leading-4 text-slate-500">{detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="relative p-6 sm:p-10 lg:p-11">
          <Link
            href="/"
            className="mb-7 inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>

          <div className="mb-7 space-y-2">
            <p className="text-xs uppercase tracking-[0.28em] text-cyan-200">Secure access</p>
            <h1 className="font-display text-4xl font-semibold text-white">
              {isReset ? "Reset password" : isRegister ? "Create account" : "Welcome back"}
            </h1>
            <p className="text-sm text-slate-400">
              {isReset
                ? "We’ll email you a secure, time-limited reset link."
                : isRegister
                  ? "Create your AirNova account with your email."
                  : "Sign in to continue to your AirNova dashboard."}
            </p>
          </div>

        {isReset && configLoaded && !authConfig.passwordResetEmailConfigured && (
          <p role="status" className="mb-4 rounded-xl border border-amber-300/20 bg-amber-300/10 px-3 py-2 text-xs leading-5 text-amber-100">
            Password reset delivery needs SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, and EMAIL_FROM in .env.local.
          </p>
        )}

        {!isReset && (
          <>
            {!authConfig.databaseConfigured && configLoaded && (
              <p role="status" className="mb-3 rounded-xl border border-amber-300/20 bg-amber-300/10 px-3 py-2 text-xs leading-5 text-amber-100">
                Email/password sign-in needs the local database. Run <code className="font-mono">npm run db:generate</code> and <code className="font-mono">npm run db:migrate -- --name init</code>.
              </p>
            )}
            {!authConfig.googleEnabled && configLoaded && (
              <p role="status" className="mb-3 rounded-xl border border-white/10 bg-white/[0.035] px-3 py-2 text-xs leading-5 text-slate-400">
                Google sign-in needs a configured database and OAuth credentials (AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET).
              </p>
            )}
            <div className="space-y-3">
              <Button
                type="button"
                className="w-full justify-center gap-2"
                onClick={handleGoogleSignIn}
                disabled={busy || !configLoaded || !authConfig.googleEnabled}
                title={authConfig.googleEnabled ? "Continue with Google" : "Configure Google OAuth to enable this option"}
              >
                <Globe className="h-4 w-4" />
                {authConfig.googleEnabled ? "Continue with Google" : "Google setup required"}
              </Button>

              <Button
                type="button"
                variant="secondary"
                className="w-full justify-center gap-2"
                onClick={() => document.getElementById("email")?.focus()}
              >
                <Mail className="h-4 w-4 text-cyan-300" />
                Continue with email
              </Button>
            </div>

            <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-slate-400">
              <span className="h-px flex-1 bg-white/10" />
              Email and password
              <span className="h-px flex-1 bg-white/10" />
            </div>
          </>
        )}

        <form key={mode} className="space-y-4" onSubmit={handleSubmit}>
          {isRegister && (
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm text-slate-300">Name <span className="text-slate-500">(optional)</span></label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                maxLength={80}
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/40"
              />
            </div>
          )}

          <div className="space-y-2">
            <label htmlFor="email" className="text-sm text-slate-300">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white outline-none ring-0 placeholder:text-slate-500 focus:border-cyan-400/40"
            />
          </div>

          {!isReset && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-sm text-slate-300">Password</label>
                {!isRegister && (
                  <button
                    type="button"
                    onClick={() => {
                      setError("");
                      setMessage("");
                      setMode("reset");
                    }}
                    className="text-xs text-cyan-200 transition hover:text-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete={isRegister ? "new-password" : "current-password"}
                  required
                  minLength={8}
                  maxLength={128}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder={isRegister ? "Create a password (8+ characters)" : "Enter your password"}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 pr-12 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/40"
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((visible) => !visible)}
                  className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-2xl text-slate-400 transition hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-300"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
          )}

          {error && (
            <p role="alert" className="rounded-xl border border-red-300/20 bg-red-300/10 px-3 py-2 text-sm text-red-100">
              {error}
            </p>
          )}
          {message && (
            <p role="status" className="rounded-xl border border-cyan-300/20 bg-cyan-300/10 px-3 py-2 text-sm text-cyan-100">
              {message}
            </p>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={
              busy ||
              !configLoaded ||
              (isReset
                ? !authConfig.databaseConfigured || !authConfig.passwordResetEmailConfigured
                : !authConfig.databaseConfigured)
            }
          >
            {busy
              ? "Please wait…"
              : isReset
                ? authConfig.databaseConfigured && authConfig.passwordResetEmailConfigured
                  ? "Send reset link"
                  : "Reset setup required"
                : !authConfig.databaseConfigured
                  ? "Database setup required"
                : isRegister
                  ? "Create account"
                  : "Sign in"}
          </Button>
        </form>

        <div className="mt-5 text-center text-sm text-slate-400">
          {isReset ? (
            <button type="button" onClick={() => setMode("signin")} className="text-cyan-200 hover:text-white">
              Back to sign in
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setError("");
                setMessage("");
                setMode(isRegister ? "signin" : "register");
              }}
              className="text-cyan-200 transition hover:text-white"
            >
              {isRegister ? "Already have an account? Sign in" : "New to AirNova? Create an account"}
            </button>
          )}
        </div>
        </section>
      </div>
    </main>
  );
}
