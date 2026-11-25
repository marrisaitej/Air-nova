import { Suspense } from "react";
import { notFound } from "next/navigation";

import { SectionContent } from "@/components/section-content";
import { SubpageFrame } from "@/components/subpage-frame";

const sections = ["live-map", "forecast", "analytics", "health", "alerts"] as const;

export function generateStaticParams() {
  return sections.map((section) => ({ section }));
}

export default function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  return (
    <Suspense fallback={<div role="status" className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-slate-300">Loading AirNova section…</div>}>
      <SectionPageContent params={params} />
    </Suspense>
  );
}

async function SectionPageContent({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (!sections.includes(section as (typeof sections)[number])) notFound();

  return (
    <SubpageFrame>
      <SectionContent section={section as (typeof sections)[number]} />
    </SubpageFrame>
  );
}
