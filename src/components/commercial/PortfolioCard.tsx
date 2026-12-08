import Link from "next/link";
import { ArrowUpRight, Box, Layout, Video, TrendingUp } from "lucide-react";
import { DOMAIN_AESTHETICS, type DomainId } from "@/lib/aesthetics";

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
        label: "3D Website",
        icon: Box,
        classes: "border-violet-200 bg-violet-100 text-violet-800",
      };
    case "WEB_2D":
      return {
        label: "2D Commercial",
        icon: Layout,
        classes: "border-cyan-200 bg-cyan-100 text-cyan-800",
      };
    default:
      return {
        label: "Ad Video",
        icon: Video,
        classes: "border-orange-200 bg-orange-100 text-orange-800",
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
    <article className="group flex flex-col justify-between rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-500/10">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-mono-code font-semibold uppercase tracking-wider ${badge.classes}`}
          >
            <Icon className="h-3 w-3" />
            {badge.label}
          </span>
          <span
            className="font-mono-code text-[11px] font-semibold"
            style={{ color: preset.primaryColor }}
          >
            {preset.shortLabel}
          </span>
        </div>

        <h3 className="mt-4 font-display text-xl font-bold text-slate-950 group-hover:text-violet-700 transition-colors">
          {item.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {item.tagline}
        </p>

        <div
          className="mt-4 rounded-xl border p-3"
          style={{
            borderColor: `${preset.primaryColor}30`,
            backgroundColor: preset.surfaceTint,
          }}
        >
          <p className="font-mono-code text-[10px] font-semibold uppercase tracking-widest text-slate-700">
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
          <Link
            href={`/work/${item.slug}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-900 transition hover:bg-indigo-600 hover:text-white"
          >
            Inspect Live Demo
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href={`/estimate?domain=${item.domain}&service=${item.serviceType}`}
            className="text-xs font-semibold text-fuchsia-700 hover:text-fuchsia-600"
          >
            Clone Scope →
          </Link>
        </div>
      </div>
    </article>
  );
}
