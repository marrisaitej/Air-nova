"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPinned, Radio, Search } from "lucide-react";

import type { RegionalMonitor } from "@/lib/monitor-data";

type MonitorResponse = { monitors: RegionalMonitor[] };

const statusClasses: Record<RegionalMonitor["status"], string> = {
  Good: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
  Moderate: "border-amber-400/25 bg-amber-400/10 text-amber-200",
  Unhealthy: "border-red-400/25 bg-red-400/10 text-red-200",
};

export function MonitorList() {
  const [monitors, setMonitors] = useState<RegionalMonitor[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadMonitors() {
      try {
        const response = await fetch("/api/monitors", { signal: controller.signal });
        if (!response.ok) throw new Error(`Monitor service returned ${response.status}.`);
        const data = (await response.json()) as MonitorResponse;
        setMonitors(data.monitors);
      } catch (loadError) {
        if (!controller.signal.aborted) {
          setError(loadError instanceof Error ? loadError.message : "Unable to load air monitors.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadMonitors();
    return () => controller.abort();
  }, []);

  const filteredMonitors = monitors.filter((monitor) =>
    monitor.region.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-cyan-200">
            <Radio className="h-3.5 w-3.5" /> AirNova network
          </p>
          <h1 className="font-display text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">Every block. Every breath.</h1>
          <p className="mt-3 max-w-2xl text-slate-400">Explore neighborhood air quality across Visakhapatnam. Select a station to see its full readings and outlook.</p>
        </div>
        <label className="flex min-w-64 items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-400 focus-within:border-cyan-300/40">
          <Search className="h-4 w-4" />
          <input
            aria-label="Search air monitors"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Find a neighborhood"
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Stations online", value: loading ? "—" : String(monitors.length), accent: "text-cyan-200" },
          { label: "City average AQI", value: loading || monitors.length === 0 ? "—" : String(Math.round(monitors.reduce((sum, monitor) => sum + monitor.aqi, 0) / monitors.length)), accent: "text-white" },
          { label: "Needs attention", value: loading ? "—" : String(monitors.filter((monitor) => monitor.status === "Unhealthy").length), accent: "text-orange-200" },
          { label: "Coverage", value: "4 zones", accent: "text-white" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-3xl border border-white/10 bg-white/[0.045] p-5 backdrop-blur-xl">
            <p className="text-sm text-slate-400">{stat.label}</p>
            <p className={`mt-3 font-display text-3xl font-semibold ${stat.accent}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {error ? (
        <div role="alert" className="rounded-2xl border border-red-400/25 bg-red-500/10 p-5 text-red-100">
          <p className="font-medium">Could not load monitor data</p>
          <p className="mt-1 text-sm text-red-200/80">{error}</p>
        </div>
      ) : loading ? (
        <div role="status" className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-slate-300">Loading neighborhood monitors…</div>
      ) : filteredMonitors.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-slate-300">No monitors match “{search}”. Try another neighborhood.</div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {filteredMonitors.map((monitor) => (
            <Link
              key={monitor.slug}
              href={`/monitors/${monitor.slug}`}
              className="group rounded-[2rem] border border-white/10 bg-white/[0.045] p-5 transition hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-400/10 text-cyan-200">
                    <MapPinned className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-2xl font-semibold">{monitor.region}</h2>
                    <p className="mt-1 text-sm text-slate-400">{monitor.address}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-500 transition group-hover:text-cyan-200" />
              </div>
              <div className="mt-7 flex items-end justify-between gap-4">
                <div className="flex items-end gap-3">
                  <span className="font-display text-6xl font-semibold tracking-[-0.06em]">{monitor.aqi}</span>
                  <span className="mb-2 text-sm text-slate-400">AQI</span>
                </div>
                <span className={`rounded-full border px-3 py-1.5 text-xs font-medium ${statusClasses[monitor.status]}`}>{monitor.status}</span>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-sm">
                <div><p className="text-xs text-slate-500">PM2.5</p><p className="mt-1 text-slate-200">{monitor.readings.pm25} μg/m³</p></div>
                <div><p className="text-xs text-slate-500">PM10</p><p className="mt-1 text-slate-200">{monitor.readings.pm10} μg/m³</p></div>
                <div><p className="text-xs text-slate-500">Updated</p><p className="mt-1 text-slate-200">{monitor.lastUpdated}</p></div>
              </div>
            </Link>
          ))}
        </div>
      )}
      <p className="text-xs leading-5 text-slate-500">Sample dashboard telemetry for product preview. Connect an approved sensor or data provider for verified live readings.</p>
    </div>
  );
}
