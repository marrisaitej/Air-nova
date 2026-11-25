"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Bell,
  ChevronRight,
  Clock3,
  CloudRain,
  Compass,
  HeartPulse,
  MapPinned,
  Menu,
  Map,
  Search,
  ShieldAlert,
  Sparkles,
  Wind,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Button } from "@/components/ui/button";
import { EarthScene } from "@/components/earth-scene";
import { regionalMonitors } from "@/lib/monitor-data";

const navItems = [
  { label: "Dashboard", href: "/" },
  { label: "Live Map", href: "/live-map" },
  { label: "Air Monitors", href: "/monitors" },
  { label: "Forecast", href: "/forecast" },
  { label: "Analytics", href: "/analytics" },
  { label: "Health", href: "/health" },
  { label: "Alerts", href: "/alerts" },
];

const metrics = [
  { label: "PM2.5", value: "34 μg/m³", delta: "+12%" },
  { label: "PM10", value: "62 μg/m³", delta: "+8%" },
  { label: "NO₂", value: "21 ppb", delta: "-5%" },
  { label: "O₃", value: "48 ppb", delta: "+3%" },
  { label: "CO", value: "0.7 ppm", delta: "Good" },
];

const trendData = [
  { time: "00h", aqi: 64 },
  { time: "04h", aqi: 60 },
  { time: "08h", aqi: 58 },
  { time: "12h", aqi: 74 },
  { time: "16h", aqi: 82 },
  { time: "20h", aqi: 79 },
  { time: "24h", aqi: 78 },
];

const pollutantBreakdown = [
  { name: "PM2.5", value: 38, color: "#7dd3fc" },
  { name: "PM10", value: 24, color: "#fbbf24" },
  { name: "NO₂", value: 18, color: "#f97316" },
  { name: "O₃", value: 12, color: "#34d399" },
  { name: "CO", value: 8, color: "#8b5cf6" },
];

const healthCards = [
  { title: "Cardio load", value: "Low", detail: "Air is safe for exercise outside." },
  { title: "Sensitive groups", value: "Watch", detail: "Children and asthma patients should stay hydrated." },
  { title: "Outdoor risk", value: "Moderate", detail: "Favours shorter outdoor sessions after 7 PM." },
];

const cityStats = [
  { label: "Temperature", value: "29°C" },
  { label: "Humidity", value: "72%" },
  { label: "Wind", value: "14 km/h" },
];

export function AirNovaDashboard() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050816] text-slate-50">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.12),transparent_20%),radial-gradient(circle_at_top_right,rgba(96,165,250,0.12),transparent_22%),radial-gradient(circle_at_bottom,rgba(34,211,238,0.08),transparent_28%)]" />
      <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:72px_72px]" />

      <header className="relative z-20 border-b border-white/10 bg-[#050816]/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3" aria-label="AirNova home">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/40 bg-cyan-500/10 text-sm font-bold tracking-[0.2em] text-cyan-300">
              AN
            </div>
            <div>
              <p className="font-display text-lg font-semibold tracking-[0.26em] text-slate-50">AIRNOVA</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-slate-300 lg:flex">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Button asChild variant="secondary" size="icon" className="hidden sm:inline-flex">
              <Link href="/live-map" aria-label="Search locations">
                <Search className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="secondary" className="hidden items-center gap-2 sm:inline-flex">
              <Link href="/live-map">
              <MapPinned className="h-4 w-4 text-cyan-300" />
              <span className="text-sm">Visakhapatnam</span>
              </Link>
            </Button>
            <Button asChild variant="secondary" size="icon">
              <Link href="/alerts" aria-label="Open alerts">
                <Bell className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="icon" className="lg:hidden">
              <Link href="/monitors" aria-label="Open air monitors">
                <Menu className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="icon" className="hidden lg:inline-flex">
              <Link href="/login" className="flex h-full w-full items-center justify-center text-sm font-medium text-slate-200">
                VS
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 lg:px-8">
        <section className="relative grid items-center gap-8 overflow-hidden rounded-[2.5rem] border border-white/[0.08] bg-[radial-gradient(ellipse_at_70%_45%,rgba(14,165,233,0.11),transparent_38%),linear-gradient(135deg,rgba(10,16,36,0.92),rgba(5,8,22,0.55))] px-5 py-7 shadow-[0_30px_120px_rgba(0,0,0,0.28)] sm:px-8 sm:py-10 lg:grid-cols-[1fr_0.92fr] lg:px-10 lg:py-12">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] [background-size:54px_54px]" />
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative z-[1] space-y-7"
          >
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-cyan-200">
                <Sparkles className="h-3.5 w-3.5" />
                Air Quality Intelligence
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-medium text-emerald-200">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
                </span>
                CITY AIR · DEMO FEED
              </span>
            </div>

            <div className="space-y-4">
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-slate-400">Breathe smarter. Live healthier.</p>
              <h1 className="max-w-2xl font-display text-[3.25rem] font-semibold leading-[0.94] tracking-[-0.07em] text-white sm:text-7xl xl:text-[5.5rem]">
                Know your air.<br />
                <span className="bg-gradient-to-r from-cyan-200 via-sky-300 to-blue-400 bg-clip-text text-transparent">Own your day.</span>
              </h1>
              <Link href="/live-map" className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-200">
                <MapPinned className="h-4 w-4 text-cyan-300" />
                Visakhapatnam, Andhra Pradesh
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="flex max-w-xl items-center gap-5 rounded-[1.75rem] border border-white/10 bg-[#080e20]/85 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-xl sm:gap-7 sm:p-5">
              <div className="relative grid h-28 w-28 shrink-0 place-items-center sm:h-32 sm:w-32">
                <svg aria-hidden="true" className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="51" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="5" />
                  <circle cx="60" cy="60" r="51" fill="none" stroke="#fbbf24" strokeWidth="5" strokeLinecap="round" strokeDasharray="320" strokeDashoffset="135" />
                </svg>
                <div className="text-center">
                  <p className="font-display text-5xl font-semibold leading-none tracking-[-0.07em] text-white">78</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-slate-500">AQI</p>
                </div>
              </div>
              <div className="min-w-0">
                <span className="inline-flex rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-200">Moderate</span>
                <h2 className="mt-3 font-display text-xl font-semibold text-white sm:text-2xl">A little care goes a long way.</h2>
                <p className="mt-1 text-sm leading-5 text-slate-400">Sensitive groups may want to take it easy outdoors.</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
              <span className="text-slate-500">Primary pollutant <strong className="ml-1 font-semibold text-cyan-200">PM2.5</strong></span>
              <span className="flex items-center gap-2 text-slate-400"><Wind className="h-4 w-4 text-cyan-300" />14 km/h breeze</span>
              <span className="flex items-center gap-2 text-slate-400"><Clock3 className="h-4 w-4 text-cyan-300" />Sample preview</span>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Button asChild className="gap-2 shadow-[0_0_35px_rgba(34,211,238,0.22)]">
                <Link href="/live-map">Explore your air <ChevronRight className="h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="secondary" className="gap-2">
                <Link href="/monitors">
                  <Activity className="h-4 w-4 text-cyan-300" />
                  Nearby monitors
                </Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative z-[1] mx-auto w-full max-w-[620px] lg:max-w-none"
          >
            <div className="absolute left-1/2 top-1/2 h-[76%] w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-[70px]" />
            <div className="relative">
              <EarthScene />
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/10" />
              <div className="absolute left-2 top-5 flex items-center gap-2 rounded-2xl border border-white/10 bg-[#080e20]/80 px-3 py-2.5 shadow-xl backdrop-blur-xl sm:left-5 sm:top-9">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-cyan-300/10 text-cyan-200"><MapPinned className="h-4 w-4" /></span>
                <span><span className="block text-[9px] uppercase tracking-[0.18em] text-slate-500">Monitoring</span><span className="mt-0.5 block text-xs font-medium text-white">Bay of Bengal</span></span>
              </div>
              <div className="absolute right-2 top-20 rounded-2xl border border-white/10 bg-[#080e20]/80 px-3 py-2.5 shadow-xl backdrop-blur-xl sm:right-5 sm:top-24">
                <span className="block text-[9px] uppercase tracking-[0.18em] text-slate-500">Atmosphere</span>
                <span className="mt-1 block font-display text-lg font-semibold text-white">29° <span className="text-xs font-normal text-slate-400">clear</span></span>
              </div>
              <div className="absolute bottom-5 left-3 right-3 flex items-center justify-between rounded-2xl border border-white/10 bg-[#080e20]/85 p-3.5 shadow-xl backdrop-blur-xl sm:bottom-7 sm:left-6 sm:right-6 sm:p-4">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.22em] text-slate-500">Air drift</p>
                  <p className="mt-1 font-display text-lg font-semibold text-white">North-East flow</p>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-2 text-xs text-cyan-100">
                  <Wind className="h-4 w-4" />14 km/h
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section aria-label="Current pollutant measurements" className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 + index * 0.06, duration: 0.45 }}
              className="group rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4 transition hover:border-cyan-300/25 hover:bg-white/[0.06] sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium uppercase tracking-[0.13em] text-slate-500">{metric.label}</p>
                <span className="text-[10px] text-cyan-200/80">{metric.delta}</span>
              </div>
              <p className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">{metric.value}</p>
              <div className="mt-4 h-px bg-gradient-to-r from-cyan-300/35 to-transparent" />
            </motion.div>
          ))}
        </section>

        <section className="mt-8 grid gap-4 lg:grid-cols-[1.6fr_0.95fr_0.95fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Air quality trend</p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-white">24-hour forecast</h2>
              </div>
              <div className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-200">
                Stable
              </div>
            </div>

            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="aqiFill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#67e8f9" stopOpacity={0.6} />
                      <stop offset="100%" stopColor="#67e8f9" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
                  <XAxis dataKey="time" stroke="#94a3b8" tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} domain={[40, 120]} />
                  <Tooltip
                    contentStyle={{
                      background: "rgba(15,23,42,0.95)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: "16px",
                    }}
                  />
                  <Area type="monotone" dataKey="aqi" stroke="#67e8f9" strokeWidth={3} fill="url(#aqiFill)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Pollutants</p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-white">Breakdown</h2>
              </div>
              <CloudRain className="h-5 w-5 text-cyan-300" />
            </div>

            <div className="mt-4 h-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pollutantBreakdown} dataKey="value" innerRadius={44} outerRadius={72} paddingAngle={3}>
                    {pollutantBreakdown.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: "rgba(15,23,42,0.95)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: "16px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2">
              {pollutantBreakdown.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-sm text-slate-300">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    {item.name}
                  </div>
                  <span className="font-medium text-white">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Health</p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-white">Advisory</h2>
              </div>
              <ShieldAlert className="h-5 w-5 text-amber-300" />
            </div>

            <div className="mt-4 space-y-4">
              {healthCards.map((item) => (
                <div key={item.title} className="rounded-2xl border border-white/10 bg-slate-950/40 p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-300">{item.title}</p>
                    <span className="rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-cyan-200">
                      {item.value}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-400">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Live monitors</p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-white">Regional conditions</h2>
              </div>
              <Button asChild variant="secondary" size="sm" className="gap-2">
                <Link href="/monitors">
                  <Compass className="h-3.5 w-3.5 text-cyan-300" />
                  See all
                </Link>
              </Button>
            </div>

            <div className="space-y-3">
              {regionalMonitors.map((item) => (
                <Link
                  key={item.slug}
                  href={`/monitors/${item.slug}`}
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/40 p-3 transition hover:border-cyan-300/35 hover:bg-slate-900/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-200">
                      <MapPinned className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-100">{item.region}</p>
                      <p className="text-xs text-slate-400">Air quality zone</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-display text-2xl font-semibold text-white">{item.aqi}</span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] ${
                        item.status === "Unhealthy"
                          ? "border border-red-500/25 bg-red-500/10 text-red-200"
                          : item.status === "Moderate"
                            ? "border border-amber-400/25 bg-amber-400/10 text-amber-200"
                            : "border border-emerald-400/25 bg-emerald-400/10 text-emerald-200"
                      }`}
                    >
                      {item.status}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-500 transition group-hover:text-cyan-200" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Atmosphere</p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-white">Current conditions</h2>
              </div>
              <div className="rounded-full border border-white/10 bg-white/5 p-2 text-cyan-300">
                <Activity className="h-4 w-4" />
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {cityStats.map((item) => (
                <div key={item.label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3">
                  <span className="text-sm text-slate-300">{item.label}</span>
                  <span className="font-display text-xl font-semibold text-white">{item.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-[1.5rem] border border-cyan-400/20 bg-cyan-500/10 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-cyan-200">Forecast note</p>
              <p className="mt-2 text-sm leading-6 text-slate-200">
                Cleaner air expected after 8 PM as marine breezes reduce particulate concentration across the coastal belt.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">AQI index</p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-white">7-day outlook</h2>
              </div>
            </div>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trendData}>
                  <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
                  <XAxis dataKey="time" stroke="#94a3b8" tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: "rgba(15,23,42,0.95)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: "16px",
                    }}
                  />
                  <Bar dataKey="aqi" radius={[12, 12, 0, 0]} fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Map view</p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-white">Urban airflow</h2>
              </div>
              <div className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-2 py-1 text-xs uppercase tracking-[0.18em] text-cyan-200">
                Live
              </div>
            </div>

            <div className="relative h-44 overflow-hidden rounded-[1.6rem] border border-white/10 bg-[radial-gradient(circle_at_30%_30%,rgba(56,189,248,0.22),transparent_25%),radial-gradient(circle_at_70%_60%,rgba(14,165,233,0.18),transparent_18%),linear-gradient(135deg,#08111d,#101d34)]">
              <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:30px_30px]" />
              <div className="absolute left-[18%] top-[28%] h-3 w-3 rounded-full bg-amber-300 shadow-[0_0_18px_rgba(252,211,77,0.9)]" />
              <div className="absolute left-[48%] top-[38%] h-3 w-3 rounded-full bg-red-400 shadow-[0_0_18px_rgba(248,113,113,0.8)]" />
              <div className="absolute left-[66%] top-[52%] h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,0.8)]" />
              <div className="absolute left-[36%] top-[60%] h-3 w-3 rounded-full bg-emerald-300 shadow-[0_0_18px_rgba(52,211,153,0.8)]" />
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 220" preserveAspectRatio="none" fill="none">
                <path d="M40 160C120 90 120 60 210 76C270 85 300 125 360 110" stroke="rgba(103,232,249,0.75)" strokeWidth="2" strokeDasharray="7 8" />
                <path d="M80 40C150 90 170 145 250 150C300 155 335 145 370 110" stroke="rgba(148,163,184,0.45)" strokeWidth="1.5" strokeDasharray="4 8" />
              </svg>
            </div>
          </div>
        </section>
      </main>
      <nav aria-label="Mobile navigation" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-white/10 bg-[#070c1b]/95 px-2 pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-2 backdrop-blur-xl lg:hidden">
        {[
          { label: "Home", href: "/", icon: Activity },
          { label: "Map", href: "/live-map", icon: Map },
          { label: "Forecast", href: "/forecast", icon: Wind },
          { label: "Health", href: "/health", icon: HeartPulse },
          { label: "Profile", href: "/login", icon: Compass },
        ].map(({ label, href, icon: Icon }) => (
          <Link key={label} href={href} className="flex flex-col items-center gap-1 py-1 text-[10px] text-slate-400 transition hover:text-cyan-200">
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
