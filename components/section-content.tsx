"use client";

import Link from "next/link";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Activity,
  ArrowUpRight,
  BellRing,
  HeartPulse,
  MapPinned,
  ShieldCheck,
  Wind,
} from "lucide-react";

import { regionalMonitors } from "@/lib/monitor-data";

const forecast = [
  { time: "Now", aqi: 78 },
  { time: "10 PM", aqi: 74 },
  { time: "12 AM", aqi: 68 },
  { time: "2 AM", aqi: 62 },
  { time: "4 AM", aqi: 59 },
  { time: "6 AM", aqi: 64 },
  { time: "8 AM", aqi: 72 },
];

const sections = {
  "live-map": {
    eyebrow: "City pulse",
    title: "See the air around you.",
    description: "Explore air-quality zones across Visakhapatnam and open any station for its complete readings.",
    icon: MapPinned,
  },
  forecast: {
    eyebrow: "Plan ahead",
    title: "A clearer view of tomorrow.",
    description: "Use the local outlook to decide when to exercise, commute, or spend time outdoors.",
    icon: Wind,
  },
  analytics: {
    eyebrow: "Air intelligence",
    title: "Understand what you breathe.",
    description: "Compare key pollutants, local monitor readings, and the patterns shaping city air.",
    icon: Activity,
  },
  health: {
    eyebrow: "Personal guidance",
    title: "Make healthier air choices.",
    description: "Practical, AQI-aware recommendations to help you plan your day with confidence.",
    icon: HeartPulse,
  },
  alerts: {
    eyebrow: "AirNova notifications",
    title: "Stay ahead of changes.",
    description: "Keep an eye on elevated readings and neighborhood conditions that may need attention.",
    icon: BellRing,
  },
} as const;

type SectionKey = keyof typeof sections;

export function SectionContent({ section }: { section: SectionKey }) {
  const content = sections[section];
  const Icon = content.icon;

  return (
    <div className="space-y-7">
      <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_85%_10%,rgba(34,211,238,0.16),transparent_32%),rgba(255,255,255,0.04)] p-6 sm:p-10">
        <div className="relative z-[1] max-w-3xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-xs uppercase tracking-[0.2em] text-cyan-200">
            <Icon className="h-4 w-4" />
            {content.eyebrow}
          </p>
          <h1 className="font-display text-4xl font-semibold leading-tight tracking-[-0.055em] sm:text-6xl">{content.title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">{content.description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/monitors" className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200">
              Explore monitors <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10">
              Back to overview
            </Link>
          </div>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border border-cyan-300/10 shadow-[0_0_90px_rgba(34,211,238,0.12)] sm:right-10 sm:top-8">
          <div className="absolute inset-7 rounded-full border border-sky-300/15" />
          <div className="absolute inset-14 rounded-full border border-cyan-300/10" />
        </div>
      </section>

      {section === "live-map" && <LiveMapPanel />}
      {section === "forecast" && <ForecastPanel />}
      {section === "analytics" && <AnalyticsPanel />}
      {section === "health" && <HealthPanel />}
      {section === "alerts" && <AlertsPanel />}
    </div>
  );
}

function LiveMapPanel() {
  return (
    <section className="grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
      <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(ellipse_at_28%_50%,rgba(14,165,233,0.22),transparent_28%),radial-gradient(ellipse_at_66%_48%,rgba(34,211,238,0.16),transparent_30%),linear-gradient(135deg,#08111d,#101d34)] p-5 sm:p-8">
        <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:40px_40px]" />
        <div className="relative z-[1] flex items-center justify-between">
          <div><p className="text-xs uppercase tracking-[0.2em] text-slate-400">Live air map</p><h2 className="mt-2 font-display text-2xl font-semibold">Visakhapatnam</h2></div>
          <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">4 stations</span>
        </div>
        <svg aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox="0 0 800 460" preserveAspectRatio="none" fill="none">
          <path d="M80 335C210 210 245 95 370 158C505 225 515 335 720 170" stroke="rgba(103,232,249,0.6)" strokeWidth="3" strokeDasharray="8 12" />
          <path d="M105 95C250 180 340 330 455 292C560 255 630 350 744 335" stroke="rgba(148,163,184,0.35)" strokeWidth="2" strokeDasharray="6 12" />
        </svg>
        {regionalMonitors.map((monitor, index) => (
          <Link
            key={monitor.slug}
            href={`/monitors/${monitor.slug}`}
            className="absolute z-[2] flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border border-white/15 bg-slate-950/80 px-3 py-2 shadow-xl backdrop-blur transition hover:scale-105 hover:border-cyan-300/50"
            style={{ left: `${18 + index * 20}%`, top: `${36 + (index % 2) * 26}%` }}
          >
            <span className={`h-2.5 w-2.5 rounded-full ${monitor.status === "Good" ? "bg-emerald-300" : monitor.status === "Moderate" ? "bg-amber-300" : "bg-red-400"}`} />
            <span className="text-xs text-white">{monitor.region}</span>
            <span className="font-semibold text-cyan-200">{monitor.aqi}</span>
          </Link>
        ))}
      </div>
      <div className="space-y-3 rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 sm:p-7">
        <div className="mb-4"><p className="text-xs uppercase tracking-[0.2em] text-slate-500">Station directory</p><h2 className="mt-2 font-display text-2xl font-semibold">Nearby readings</h2></div>
        {regionalMonitors.map((monitor) => (
          <Link key={monitor.slug} href={`/monitors/${monitor.slug}`} className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-slate-950/40 p-3 transition hover:border-cyan-300/30">
            <span><span className="block text-sm font-medium">{monitor.region}</span><span className="mt-1 block text-xs text-slate-500">{monitor.status}</span></span>
            <span className="font-display text-xl font-semibold">{monitor.aqi}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function ForecastPanel() {
  return (
    <section className="grid gap-4 xl:grid-cols-[1.4fr_0.6fr]">
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-5 sm:p-8">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Visakhapatnam · next 12 hours</p>
        <h2 className="mt-2 font-display text-2xl font-semibold">AQI outlook</h2>
        <div className="mt-5 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={forecast}>
              <defs><linearGradient id="forecastFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#67e8f9" stopOpacity={0.45} /><stop offset="100%" stopColor="#67e8f9" stopOpacity={0.02} /></linearGradient></defs>
              <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
              <XAxis dataKey="time" stroke="#94a3b8" tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} domain={[0, 150]} />
              <Tooltip contentStyle={{ background: "rgba(15,23,42,0.96)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "14px" }} />
              <Area type="monotone" dataKey="aqi" stroke="#67e8f9" strokeWidth={3} fill="url(#forecastFill)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">Best time outside</p>
        <p className="mt-3 font-display text-5xl font-semibold">4–8 AM</p>
        <p className="mt-3 leading-6 text-slate-400">Forecast AQI trends lower overnight. Check your neighborhood monitor before strenuous outdoor exercise.</p>
        <Link href="/monitors" className="mt-6 inline-flex items-center gap-2 text-sm text-cyan-200 hover:text-white">Check local monitors <ArrowUpRight className="h-4 w-4" /></Link>
      </div>
    </section>
  );
}

function AnalyticsPanel() {
  const pollutants = [
    { pollutant: "PM2.5", value: 34 },
    { pollutant: "PM10", value: 62 },
    { pollutant: "NO₂", value: 21 },
    { pollutant: "O₃", value: 48 },
    { pollutant: "CO", value: 7 },
  ];
  return (
    <section className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-5 sm:p-8">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Current city readings</p><h2 className="mt-2 font-display text-2xl font-semibold">Pollutant comparison</h2>
        <div className="mt-5 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={pollutants}>
              <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
              <XAxis dataKey="pollutant" stroke="#94a3b8" tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: "rgba(15,23,42,0.96)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "14px" }} />
              <Bar dataKey="value" fill="#67e8f9" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Area comparison</p><h2 className="mt-2 font-display text-2xl font-semibold">AQI by neighborhood</h2>
        <div className="mt-5 space-y-4">
          {regionalMonitors.map((monitor) => <div key={monitor.slug}><div className="mb-2 flex justify-between text-sm"><span className="text-slate-300">{monitor.region}</span><span className="text-white">{monitor.aqi}</span></div><div className="h-2 overflow-hidden rounded-full bg-white/5"><div className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-amber-300" style={{ width: `${Math.min(100, monitor.aqi / 1.5)}%` }} /></div></div>)}
        </div>
      </div>
    </section>
  );
}

function HealthPanel() {
  const guidance = [
    { title: "Everyday activity", status: "Generally okay", text: "Most people can continue their normal outdoor routine at the current city AQI." },
    { title: "Sensitive groups", status: "Take care", text: "Children, older adults, and people with asthma should keep strenuous activity shorter." },
    { title: "Outdoor exercise", status: "Choose your zone", text: "Prefer lower-AQI neighborhoods such as MVP Colony and check local readings before heading out." },
  ];
  return (
    <section className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="rounded-[2rem] border border-emerald-300/20 bg-[radial-gradient(circle_at_90%_10%,rgba(52,211,153,0.15),transparent_35%),rgba(255,255,255,0.04)] p-7">
        <ShieldCheck className="h-8 w-8 text-emerald-200" />
        <p className="mt-6 text-xs uppercase tracking-[0.2em] text-slate-400">Today&apos;s city health signal</p>
        <p className="mt-2 font-display text-5xl font-semibold">Moderate</p>
        <p className="mt-4 leading-7 text-slate-300">Most residents can continue daily routines. Some sensitive people may notice effects with prolonged exposure.</p>
      </div>
      <div className="space-y-3">
        {guidance.map((item) => <article key={item.title} className="rounded-3xl border border-white/10 bg-white/[0.045] p-5"><div className="flex items-center justify-between gap-3"><h2 className="font-semibold">{item.title}</h2><span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-100">{item.status}</span></div><p className="mt-3 text-sm leading-6 text-slate-400">{item.text}</p></article>)}
        <p className="px-2 text-xs leading-5 text-slate-500">General information only; not medical advice. Follow local public-health guidance for health concerns.</p>
      </div>
    </section>
  );
}

function AlertsPanel() {
  const alerts = regionalMonitors
    .filter((monitor) => monitor.status !== "Good")
    .sort((first, second) => second.aqi - first.aqi);
  return (
    <section className="space-y-4">
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 sm:p-8">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Neighborhood notices</p>
        <h2 className="mt-2 font-display text-2xl font-semibold">Conditions to watch</h2>
        <p className="mt-2 text-sm text-slate-400">Alerts are ranked by current sample AQI. Read each station for the full local outlook.</p>
      </div>
      {alerts.map((monitor) => (
        <Link key={monitor.slug} href={`/monitors/${monitor.slug}`} className="flex flex-col justify-between gap-4 rounded-3xl border border-amber-300/15 bg-amber-300/[0.04] p-5 transition hover:border-amber-300/35 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-4"><span className="rounded-2xl border border-amber-300/20 bg-amber-300/10 p-3 text-amber-200"><BellRing className="h-5 w-5" /></span><div><h3 className="font-semibold">{monitor.region} · {monitor.status} air quality</h3><p className="mt-1 text-sm text-slate-400">{monitor.recommendation}</p></div></div>
          <span className="inline-flex items-center gap-2 font-display text-2xl font-semibold">{monitor.aqi} <ArrowUpRight className="h-4 w-4 text-cyan-200" /></span>
        </Link>
      ))}
      <p className="text-xs text-slate-500">These are sample product-preview alerts, not official emergency notifications.</p>
    </section>
  );
}
