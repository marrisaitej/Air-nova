"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Clock3, MapPinned, Wind } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { RegionalMonitor } from "@/lib/monitor-data";

type MonitorResponse = { monitor: RegionalMonitor };

const statusClasses: Record<RegionalMonitor["status"], string> = {
  Good: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
  Moderate: "border-amber-400/25 bg-amber-400/10 text-amber-200",
  Unhealthy: "border-red-400/25 bg-red-400/10 text-red-200",
};

export function MonitorDetail({ slug }: { slug: string }) {
  const [monitor, setMonitor] = useState<RegionalMonitor | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadMonitor() {
      try {
        const response = await fetch(`/api/monitors/${encodeURIComponent(slug)}`, { signal: controller.signal });
        if (response.status === 404) {
          setError("This monitor could not be found. It may have been removed from the network.");
          return;
        }
        if (!response.ok) throw new Error(`Monitor service returned ${response.status}.`);
        const data = (await response.json()) as MonitorResponse;
        setMonitor(data.monitor);
      } catch (loadError) {
        if (!controller.signal.aborted) {
          setError(loadError instanceof Error ? loadError.message : "Unable to load this monitor.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadMonitor();
    return () => controller.abort();
  }, [slug]);

  if (loading) {
    return <div role="status" className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-slate-300">Loading station readings…</div>;
  }

  if (error || !monitor) {
    return (
      <div role="alert" className="rounded-3xl border border-red-400/25 bg-red-500/10 p-7">
        <h1 className="font-display text-2xl font-semibold text-white">Monitor unavailable</h1>
        <p className="mt-2 text-sm text-red-100">{error || "No monitor data was returned."}</p>
        <Link href="/monitors" className="mt-5 inline-flex items-center gap-2 text-sm text-cyan-200 hover:text-white">Return to all monitors <ArrowUpRight className="h-4 w-4" /></Link>
      </div>
    );
  }

  const readings = [
    { label: "PM2.5", value: `${monitor.readings.pm25} μg/m³`, note: "Fine particles" },
    { label: "PM10", value: `${monitor.readings.pm10} μg/m³`, note: "Coarse particles" },
    { label: "Nitrogen dioxide", value: `${monitor.readings.no2} ppb`, note: "NO₂" },
    { label: "Ozone", value: `${monitor.readings.o3} ppb`, note: "O₃" },
    { label: "Carbon monoxide", value: `${monitor.readings.co} ppm`, note: "CO" },
  ];

  return (
    <div className="space-y-7">
      <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_80%_0%,rgba(34,211,238,0.15),transparent_34%),rgba(255,255,255,0.04)] p-6 sm:p-9">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-cyan-200"><MapPinned className="h-4 w-4" /> Regional air monitor</p>
            <h1 className="font-display text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">{monitor.region}</h1>
            <p className="mt-3 text-slate-400">{monitor.address}</p>
            <p className="mt-4 flex items-center gap-2 text-sm text-slate-500"><Clock3 className="h-4 w-4" /> Updated {monitor.lastUpdated} · sample network telemetry</p>
          </div>
          <div className="flex items-end gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Air quality index</p>
              <p className="mt-1 font-display text-7xl font-semibold tracking-[-0.08em]">{monitor.aqi}</p>
            </div>
            <span className={`mb-3 rounded-full border px-3 py-1.5 text-xs font-medium ${statusClasses[monitor.status]}`}>{monitor.status}</span>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {readings.map((reading, index) => (
          <div key={reading.label} className="rounded-3xl border border-white/10 bg-white/[0.045] p-5">
            <p className="text-sm text-slate-400">{reading.label}</p>
            <p className="mt-3 font-display text-2xl font-semibold text-white">{reading.value}</p>
            <p className="mt-1 text-xs text-slate-500">{reading.note}</p>
            <div className="mt-4 h-1 rounded-full bg-white/5"><div className="h-full rounded-full bg-cyan-300/70" style={{ width: `${Math.min(95, 36 + index * 12)}%` }} /></div>
          </div>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.4fr_0.8fr]">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-5 sm:p-7">
          <div className="mb-5 flex items-center justify-between">
            <div><p className="text-xs uppercase tracking-[0.2em] text-slate-500">Station history</p><h2 className="mt-2 font-display text-2xl font-semibold">AQI through today</h2></div>
            <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-200">6-hour intervals</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monitor.trend}>
                <defs><linearGradient id="monitorFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#67e8f9" stopOpacity={0.45} /><stop offset="100%" stopColor="#67e8f9" stopOpacity={0.02} /></linearGradient></defs>
                <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
                <XAxis dataKey="time" stroke="#94a3b8" tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "rgba(15,23,42,0.96)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "14px" }} />
                <Area type="monotone" dataKey="aqi" stroke="#67e8f9" strokeWidth={3} fill="url(#monitorFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-5 sm:p-7">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Local conditions</p>
          <h2 className="mt-2 font-display text-2xl font-semibold">Around this station</h2>
          <div className="mt-5 space-y-3">
            {[
              { label: "Temperature", value: `${monitor.readings.temperature}°C` },
              { label: "Humidity", value: `${monitor.readings.humidity}%` },
              { label: "Wind speed", value: `${monitor.readings.wind} km/h` },
              { label: "Coordinates", value: `${monitor.coordinates.latitude.toFixed(4)}, ${monitor.coordinates.longitude.toFixed(4)}` },
            ].map((item) => <div key={item.label} className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3"><span className="text-sm text-slate-400">{item.label}</span><span className="text-right text-sm font-medium text-white">{item.value}</span></div>)}
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm text-cyan-200"><Wind className="h-4 w-4" /> Wind is dispersing local pollutants</p>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">Air outlook</p>
          <p className="mt-3 leading-7 text-slate-300">{monitor.outlook}</p>
        </div>
        <div className="rounded-[2rem] border border-amber-300/15 bg-amber-300/[0.05] p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-200">Health guidance</p>
          <p className="mt-3 leading-7 text-slate-300">{monitor.recommendation}</p>
        </div>
      </section>
      <p className="text-xs leading-5 text-slate-500">This page currently displays sample readings for product preview and is not a substitute for official air-quality advisories. <Link href="/monitors" className="text-cyan-200 hover:text-white">Browse other stations</Link></p>
    </div>
  );
}
