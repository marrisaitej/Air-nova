import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  Bell,
  HeartPulse,
  Map,
  MapPinned,
  Wind,
} from "lucide-react";

const navigation = [
  { label: "Dashboard", href: "/" },
  { label: "Live Map", href: "/live-map" },
  { label: "Air Monitors", href: "/monitors" },
  { label: "Forecast", href: "/forecast" },
  { label: "Analytics", href: "/analytics" },
  { label: "Health", href: "/health" },
  { label: "Alerts", href: "/alerts" },
];

const mobileNavigation = [
  { label: "Home", href: "/", icon: Activity },
  { label: "Map", href: "/live-map", icon: Map },
  { label: "Forecast", href: "/forecast", icon: Wind },
  { label: "Health", href: "/health", icon: HeartPulse },
  { label: "Alerts", href: "/alerts", icon: Bell },
];

export function SubpageFrame({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050816] text-slate-50">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.12),transparent_20%),radial-gradient(circle_at_top_right,rgba(96,165,250,0.12),transparent_22%)]" />
      <header className="relative z-10 border-b border-white/10 bg-[#050816]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="AirNova dashboard">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/40 bg-cyan-500/10 text-sm font-bold tracking-[0.2em] text-cyan-300">
              AN
            </span>
            <span className="font-display text-lg font-semibold tracking-[0.26em]">AIRNOVA</span>
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-5 text-sm text-slate-300 xl:flex">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-cyan-200">
                {item.label}
              </Link>
            ))}
          </nav>
          <Link href="/live-map" className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300 transition hover:border-cyan-400/30 hover:text-white sm:inline-flex">
            <MapPinned className="h-4 w-4 text-cyan-300" />
            Visakhapatnam
          </Link>
        </div>
      </header>
      <main className="relative z-[1] mx-auto max-w-7xl px-4 pb-28 pt-8 sm:px-6 lg:px-8">
        <Link href="/" className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-200">
          <ArrowLeft className="h-4 w-4" />
          Dashboard
        </Link>
        {children}
      </main>
      <nav aria-label="Mobile navigation" className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-white/10 bg-[#070c1b]/95 px-2 pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-2 backdrop-blur-xl xl:hidden">
        {mobileNavigation.map(({ label, href, icon: Icon }) => (
          <Link key={label} href={href} className="flex flex-col items-center gap-1 py-1 text-[10px] text-slate-400 transition hover:text-cyan-200">
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
