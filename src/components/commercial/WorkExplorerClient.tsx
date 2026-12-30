"use client";

import { useState } from "react";
import { Box, Film, Sparkles } from "lucide-react";
import { PortfolioCard } from "@/components/commercial/PortfolioCard";
import { PortfolioPreviewRenderer } from "@/components/commercial/PortfolioPreviewRenderer";
import { DOMAIN_LIST } from "@/lib/aesthetics";

export interface FullPortfolioItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  serviceType: string;
  domain: string;
  aestheticPreset: string;
  commercialGoal: string;
  deliverables: string;
  metricsJson: string;
  sceneConfigJson: string;
  featured: boolean;
}

export function WorkExplorerClient({
  items,
  initialService = "ALL",
}: {
  items: FullPortfolioItem[];
  initialService?: string;
}) {
  const [serviceFilter, setServiceFilter] = useState<string>(initialService);
  const [domainFilter, setDomainFilter] = useState<string>("ALL");

  const web3DItems = items.filter((i) => i.serviceType === "WEB_3D");
  const adVideoItems = items.filter((i) => i.serviceType === "AD_VIDEO");

  const [selected3DId, setSelected3DId] = useState<string>(
    web3DItems[0]?.id ?? items[0]?.id ?? ""
  );
  const [selectedAdId, setSelectedAdId] = useState<string>(
    adVideoItems[0]?.id ?? items[0]?.id ?? ""
  );

  const active3D = web3DItems.find((i) => i.id === selected3DId) ?? web3DItems[0];
  const activeAd = adVideoItems.find((i) => i.id === selectedAdId) ?? adVideoItems[0];

  const filtered = items.filter((item) => {
    const matchService =
      serviceFilter === "ALL" ||
      (serviceFilter === "WEB" && (item.serviceType === "WEB_2D" || item.serviceType === "website-design")) ||
      (serviceFilter === "3D" && (item.serviceType === "WEB_3D" || item.serviceType === "3d-interactive")) ||
      (serviceFilter === "VIDEO" && (item.serviceType === "AD_VIDEO" || item.serviceType === "ai-video")) ||
      (serviceFilter === "BRANDING" && (item.serviceType === "BRANDING" || item.serviceType === "branding-design")) ||
      (serviceFilter === "AI" && (item.serviceType === "AI_AUTOMATION" || item.serviceType === "ai-automation")) ||
      item.serviceType === serviceFilter;
    const matchDomain = domainFilter === "ALL" || item.domain === domainFilter;
    return matchService && matchDomain;
  });

  return (
    <div className="space-y-12">
      {/* Dual Flagship Live Showreel: Aligned Equal-Height Panels */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold uppercase tracking-widest text-blue-600">
              <Sparkles className="h-3.5 w-3.5" />
              Dual Live Studio Showreel
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-950">
              Compare 3D Website Interactivity &amp; Targeted Cinematic Ads Side by Side
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-stretch">
          {/* Left: 3D Website Sample Stage */}
          {active3D && (
            <div className="min-w-0 flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900">
                  <Box className="h-4 w-4 text-blue-600" />
                  3D Website Sample
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {web3DItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelected3DId(item.id)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                        active3D.id === item.id
                          ? "bg-slate-950 text-white font-semibold"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {item.title.split("·")[0].trim()}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex-1">
                <PortfolioPreviewRenderer
                  title={active3D.title}
                  serviceType={active3D.serviceType}
                  domain={active3D.domain}
                  sceneConfigJson={active3D.sceneConfigJson}
                />
              </div>
            </div>
          )}

          {/* Right: Realistic Cinematic Ad Generator */}
          {activeAd && (
            <div className="min-w-0 flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900">
                  <Film className="h-4 w-4 text-orange-600" />
                  Realistic Cinematic Ad Reel
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {adVideoItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedAdId(item.id)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                        activeAd.id === item.id
                          ? "bg-orange-600 text-white font-semibold"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {item.title.split("·")[0].trim()}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex-1">
                <PortfolioPreviewRenderer
                  title={activeAd.title}
                  serviceType={activeAd.serviceType}
                  domain={activeAd.domain}
                  sceneConfigJson={activeAd.sceneConfigJson}
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Filter Controls */}
      <section className="space-y-6">
        <div className="flex flex-col gap-4 rounded-2xl border border-indigo-100 bg-white/90 p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-2 font-mono-code text-xs font-semibold uppercase tracking-wider text-slate-500">
              Filter By:
            </span>
            {[
              { id: "ALL", label: "All Work" },
              { id: "BRANDING", label: "Branding & Creative" },
              { id: "WEB", label: "Web & Digital" },
              { id: "AI", label: "AI & Technology" },
              { id: "VIDEO", label: "Video & Content" },
              { id: "3D", label: "3D Experiences" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setServiceFilter(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  serviceFilter === tab.id
                    ? "bg-amber-500 text-white font-semibold shadow-xs"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-2 font-mono-code text-xs font-semibold uppercase tracking-wider text-slate-500">
              Domain:
            </span>
            <button
              type="button"
              onClick={() => setDomainFilter("ALL")}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                domainFilter === "ALL"
                  ? "bg-indigo-600 text-white font-semibold shadow-xs"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              All
            </button>
            {DOMAIN_LIST.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDomainFilter(d.id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  domainFilter === d.id
                    ? "text-white font-semibold shadow-xs"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
                style={
                  domainFilter === d.id
                    ? { backgroundColor: d.primaryColor }
                    : undefined
                }
              >
                {d.shortLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-indigo-200 bg-white/70 p-12 text-center">
            <p className="text-slate-600">
              No sample case studies match that exact filter combination yet.
            </p>
            <button
              type="button"
              onClick={() => {
                setServiceFilter("ALL");
                setDomainFilter("ALL");
              }}
              className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <PortfolioCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
