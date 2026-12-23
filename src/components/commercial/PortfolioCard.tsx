import Link from "next/link";
import { ArrowUpRight, Box, Layout, Video, Palette, Cpu, TrendingUp } from "lucide-react";
import { DOMAIN_AESTHETICS, type DomainId } from "@/lib/aesthetics";
import { ButtonLink } from "@/components/ui/Button";

export interface PortfolioCardData {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  serviceType: string;
  domain: string;
  aestheticPreset: string;
  commercialGoal: string;
  metricsJson: string;
}

function getServiceBadge(serviceType: string) {
  switch (serviceType) {
    case "WEB_3D":
      return {
        label: "3D Experience",
        icon: Box,
        classes: "border-blue-200 bg-blue-50 text-blue-800",
      };
    case "WEB_2D":
      return {
        label: "Website",
        icon: Layout,
        classes: "border-indigo-200 bg-indigo-50 text-indigo-800",
      };
    case "AD_VIDEO":
      return {
        label: "Video Production",
        icon: Video,
        classes: "border-orange-200 bg-orange-50 text-orange-800",
      };
    case "BRANDING":
      return {
        label: "Branding",
        icon: Palette,
        classes: "border-fuchsia-200 bg-fuchsia-50 text-fuchsia-800",
      };
    case "AI_AUTOMATION":
      return {
        label: "AI Solutions",
        icon: Cpu,
        classes: "border-emerald-200 bg-emerald-50 text-emerald-800",
      };
    default:
      return {
        label: "Website",
        icon: Layout,
        classes: "border-slate-200 bg-slate-50 text-slate-800",
      };
  }
}

export function PortfolioCard({ item }: { item: PortfolioCardData }) {
  const badge = getServiceBadge(item.serviceType);
  const Icon = badge.icon;
  const preset =
    DOMAIN_AESTHETICS[
      (item.domain as DomainId) in DOMAIN_AESTHETICS
        ? (item.domain as DomainId)
        : "LUXURY"
    ];

  let metrics: {
    primaryKpi?: string;
    primaryLabel?: string;
    secondaryKpi?: string;
    secondaryLabel?: string;
  } = {};
  try {
    metrics = JSON.parse(item.metricsJson);
  } catch {
    metrics = {};
  }

  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-mono-code font-semibold uppercase tracking-wider ${badge.classes}`}
          >
            <Icon className="h-3 w-3" />
            {badge.label}
          </span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-mono-code font-medium text-slate-600">
            Studio Concept Showcase
          </span>
        </div>

        <h3 className="font-display text-xl font-bold text-slate-950 group-hover:text-blue-700 transition-colors">
          {item.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {item.tagline}
        </p>

        <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50 p-3">
          <p className="font-mono-code text-[10px] font-semibold uppercase tracking-widest text-slate-500">
            Commercial Outcome
          </p>
          <p className="mt-1 text-xs text-slate-700 line-clamp-2">
            {item.commercialGoal}
          </p>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="font-display text-lg font-bold text-slate-950 flex items-center gap-1.5">
              <TrendingUp className="h-4 w-4 text-emerald-600" />
              {metrics.primaryKpi ?? preset.kpiValue}
            </p>
            <p className="text-[11px] text-slate-500">
              {metrics.primaryLabel ?? preset.kpiLabel}
            </p>
          </div>
          {metrics.secondaryKpi && (
            <div className="text-right">
              <p className="font-display text-base font-semibold text-slate-800">
                {metrics.secondaryKpi}
              </p>
              <p className="text-[11px] text-slate-500">
                {metrics.secondaryLabel}
              </p>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-2">
          <ButtonLink
            href={`/work/${item.slug}`}
            variant="dark"
            size="sm"
            className="rounded-xl"
          >
            <span>View Project</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </ButtonLink>
          <Link
            href={`/estimate?domain=${item.domain}&service=${item.serviceType}`}
            className="text-xs font-semibold text-blue-700 hover:text-blue-900"
          >
            Clone Scope →
          </Link>
        </div>
      </div>
    </article>
  );
}

