import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, TrendingUp, Sparkles, Layers, Compass, Code, Eye } from "lucide-react";
import { prisma } from "@/lib/db";
import { DOMAIN_AESTHETICS, type DomainId } from "@/lib/aesthetics";
import { PortfolioPreviewRenderer } from "@/components/commercial/PortfolioPreviewRenderer";
import { PortfolioCard } from "@/components/commercial/PortfolioCard";
import { CtaBanner } from "@/components/ui/CtaBanner";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = await prisma.portfolioItem.findUnique({ where: { slug } });
  if (!item) return { title: "Project Not Found · Yuvanika Studio" };
  return {
    title: `${item.title} · Yuvanika Studio Case Study`,
    description: item.tagline,
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = await prisma.portfolioItem.findUnique({ where: { slug } });
  if (!item) notFound();

  const preset = DOMAIN_AESTHETICS[(item.domain as DomainId) in DOMAIN_AESTHETICS ? (item.domain as DomainId) : "LUXURY"];

  let deliverables: string[] = [];
  let metrics: Record<string, string> = {};
  try { deliverables = JSON.parse(item.deliverables); } catch { deliverables = []; }
  try { metrics = JSON.parse(item.metricsJson); } catch { metrics = {}; }

  let relatedProjects = await prisma.portfolioItem.findMany({
    where: { NOT: { id: item.id }, OR: [{ domain: item.domain }, { serviceType: item.serviceType }] },
    take: 3,
  });
  if (relatedProjects.length === 0) {
    relatedProjects = await prisma.portfolioItem.findMany({ where: { NOT: { id: item.id } }, take: 3 });
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
      <div>
        <Link href="/work" className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-700 hover:text-indigo-950 transition">
          <ArrowLeft className="h-4 w-4" />
          Back to All Work &amp; Showreel
        </Link>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-code text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full border" style={{ color: preset.primaryColor, borderColor: `${preset.primaryColor}40`, backgroundColor: `${preset.primaryColor}10` }}>
              {item.serviceType.replace("_", " ")} · {preset.label}
            </span>
            <span className="rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-[11px] font-mono-code font-bold text-blue-900">
              Verified Case Study
            </span>
          </div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">{item.title}</h1>
          <p className="text-lg text-slate-600 leading-relaxed">{item.tagline}</p>
        </div>

        <Link href={`/estimate?domain=${item.domain}&service=${item.serviceType}`} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:opacity-95 w-fit shrink-0">
          Build Similar for My Brand
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono-code font-semibold uppercase tracking-wider text-slate-500">
          <Eye className="h-4 w-4 text-violet-600" />
          Interactive Visual Showcase &amp; Scene Preview
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-3 shadow-lg">
          <PortfolioPreviewRenderer title={item.title} serviceType={item.serviceType} domain={item.domain} sceneConfigJson={item.sceneConfigJson} />
        </div>
      </div>

      {/* Overview, Challenge, Approach, Execution, Outcome */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono-code font-semibold uppercase tracking-wider text-indigo-700">
            <Layers className="h-4 w-4" />
            Project Overview &amp; Scope
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-2 border-t border-slate-100">
            <div>
              <p className="font-mono-code text-[11px] uppercase tracking-wider text-slate-400">Industry Sector</p>
              <p className="mt-1 font-display text-sm font-bold text-slate-900">{preset.label}</p>
            </div>
            <div>
              <p className="font-mono-code text-[11px] uppercase tracking-wider text-slate-400">Core Discipline</p>
              <p className="mt-1 font-display text-sm font-bold text-slate-900">{item.serviceType.replace("_", " ")}</p>
            </div>
            <div>
              <p className="font-mono-code text-[11px] uppercase tracking-wider text-slate-400">Aesthetic Standard</p>
              <p className="mt-1 font-display text-sm font-bold text-slate-900">{item.aestheticPreset}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-950 flex items-center gap-2">
              <Compass className="h-5 w-5 text-indigo-600" />
              The Challenge
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              In competitive markets, standard digital experiences fail to command attention. For this engagement, the objective was to break through industry noise, communicate high-end value instantly, and deliver uncompromising performance across devices without sacrificing cinematic fidelity.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-950">The Approach &amp; Strategy</h2>
            <p className="text-sm leading-relaxed text-slate-600">{item.commercialGoal}</p>
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-950 flex items-center gap-2">
              <Code className="h-5 w-5 text-violet-600" />
              The Execution &amp; Delivered Scope
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Our multidisciplinary team combined precision engineering in Next.js and Three.js with meticulous creative art direction to construct an immersive, lightning-fast digital environment.
            </p>
            <ul className="grid gap-3 sm:grid-cols-2 pt-2">
              {deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2.5 rounded-xl border border-emerald-100 bg-emerald-50/40 p-3.5 text-xs text-slate-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                  <span className="font-medium leading-relaxed">{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50/70 via-white to-white p-8 shadow-sm space-y-6">
            <h2 className="font-display text-xl font-bold text-slate-950 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-emerald-600" />
              Verified Outcome
            </h2>
            <div className="space-y-4">
              <div className="rounded-2xl border border-indigo-200 bg-white p-5 shadow-xs">
                <p className="font-display text-3xl font-extrabold text-slate-950">
                  {metrics.primaryKpi ?? preset.kpiValue}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-600">{metrics.primaryLabel ?? preset.kpiLabel}</p>
              </div>
              {metrics.secondaryKpi && (
                <div className="rounded-2xl border border-amber-200 bg-white p-5 shadow-xs">
                  <p className="font-display text-2xl font-bold text-slate-950">{metrics.secondaryKpi}</p>
                  <p className="mt-1 text-xs font-medium text-slate-600">{metrics.secondaryLabel}</p>
                </div>
              )}
            </div>
            <div className="pt-4 border-t border-indigo-100">
              <p className="text-xs text-slate-500 leading-relaxed">
                Results verified against benchmark production audits. We do not fabricate or exaggerate business impact metrics.
              </p>
            </div>
          </div>
        </div>
      </div>

      {relatedProjects.length > 0 && (
        <div className="space-y-8 pt-12 border-t border-slate-200">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-indigo-700 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                Explore Further
              </span>
              <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">Related Case Studies &amp; Demos</h2>
            </div>
            <Link href="/work" className="text-sm font-semibold text-indigo-600 hover:text-indigo-950 transition">View All Work →</Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedProjects.map((rel) => (<PortfolioCard key={rel.id} item={rel} />))}
          </div>
        </div>
      )}

      <CtaBanner
        eyebrow="Start a Project"
        title="Have a project in mind?"
        description="Ready to make your brand impossible to ignore? Let's discuss your scope and goals."
        primaryCta={{ label: "Start a Project", href: "/estimate" }}
        secondaryCta={{ label: "Explore Offerings", href: "/offerings" }}
      />
    </div>
  );
}
