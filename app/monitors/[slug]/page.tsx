import { Suspense } from "react";
import { notFound } from "next/navigation";

import { MonitorDetail } from "@/components/monitor-detail";
import { SubpageFrame } from "@/components/subpage-frame";
import { getRegionalMonitor, regionalMonitors } from "@/lib/monitor-data";

export function generateStaticParams() {
  return regionalMonitors.map((monitor) => ({ slug: monitor.slug }));
}

export default function MonitorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <SubpageFrame>
      <Suspense fallback={<div role="status" className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-slate-300">Loading station page…</div>}>
        <MonitorPageContent params={params} />
      </Suspense>
    </SubpageFrame>
  );
}

async function MonitorPageContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!getRegionalMonitor(slug)) notFound();

  return <MonitorDetail slug={slug} />;
}
