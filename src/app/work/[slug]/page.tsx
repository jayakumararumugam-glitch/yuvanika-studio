import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, TrendingUp } from "lucide-react";
import { prisma } from "@/lib/db";
import { DOMAIN_AESTHETICS, type DomainId } from "@/lib/aesthetics";
import { PortfolioPreviewRenderer } from "@/components/commercial/PortfolioPreviewRenderer";

export const dynamic = "force-dynamic";

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = await prisma.portfolioItem.findUnique({
    where: { slug },
  });

  if (!item) {
    notFound();
  }

  const preset =
    DOMAIN_AESTHETICS[
      (item.domain as DomainId) in DOMAIN_AESTHETICS
        ? (item.domain as DomainId)
        : "LUXURY"
    ];

  let deliverables: string[] = [];
  let metrics: Record<string, string> = {};
  try {
    deliverables = JSON.parse(item.deliverables);
  } catch {
    deliverables = [];
  }
  try {
    metrics = JSON.parse(item.metricsJson);
  } catch {
    metrics = {};
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/work"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-700 hover:text-indigo-950 mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Work & Demos
      </Link>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-8">
        <div className="max-w-2xl space-y-2">
          <div className="flex items-center gap-2">
            <span
              className="font-mono-code text-xs font-semibold uppercase tracking-widest"
              style={{ color: preset.primaryColor }}
            >
              {item.serviceType.replace("_", " ")} · {preset.label}
            </span>
            <span className="rounded-full bg-blue-50 border border-blue-200 px-2.5 py-0.5 text-[10px] font-mono-code font-bold text-blue-900">
              Studio Concept Showcase
            </span>
          </div>
          <h1 className="font-display text-3xl font-bold text-slate-950 sm:text-4xl">
            {item.title}
          </h1>
          <p className="text-base text-slate-600">{item.tagline}</p>
        </div>

        <Link
          href={`/estimate?domain=${item.domain}&service=${item.serviceType}`}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-95 w-fit"
        >
          Build Similar for My Brand
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Live Interactive Demo */}
      <div className="mb-10">
        <PortfolioPreviewRenderer
          title={item.title}
          serviceType={item.serviceType}
          domain={item.domain}
          sceneConfigJson={item.sceneConfigJson}
        />
      </div>

      {/* Commercial Outcomes & Deliverables */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="col-span-1 min-w-0 md:col-span-2 rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm space-y-5">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-950">
              Aesthetic-to-Commercial Objective
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {item.commercialGoal}
            </p>
          </div>

          <div>
            <h3 className="font-mono-code text-xs font-semibold uppercase tracking-widest text-indigo-600 mb-3">
              Delivered Scope
            </h3>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {deliverables.map((d) => (
                <li
                  key={d}
                  className="flex items-start gap-2 rounded-xl border border-emerald-100 bg-emerald-50/50 p-3 text-xs text-slate-800"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-950 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-emerald-600" />
            Commercial Impact
          </h2>
          <div className="space-y-3">
            {metrics.primaryKpi && (
              <div className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-4">
                <p className="font-display text-2xl font-bold text-slate-950">
                  {metrics.primaryKpi}
                </p>
                <p className="text-xs text-slate-600">{metrics.primaryLabel}</p>
              </div>
            )}
            {metrics.secondaryKpi && (
              <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-4">
                <p className="font-display text-xl font-bold text-slate-900">
                  {metrics.secondaryKpi}
                </p>
                <p className="text-xs text-slate-600">{metrics.secondaryLabel}</p>
              </div>
            )}
            {metrics.tertiaryKpi && (
              <div className="rounded-xl border border-cyan-100 bg-cyan-50/50 p-4">
                <p className="font-display text-xl font-bold text-slate-900">
                  {metrics.tertiaryKpi}
                </p>
                <p className="text-xs text-slate-600">{metrics.tertiaryLabel}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
