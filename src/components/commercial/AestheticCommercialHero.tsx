"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Layers,
  Cpu,
  Sparkles,
  Camera,
  Sun,
} from "lucide-react";
import {
  DOMAIN_AESTHETICS,
  DOMAIN_LIST,
  type DomainId,
} from "@/lib/aesthetics";
import {
  StudioHeroCanvas,
  type HeroCameraPreset,
  type HeroLightingMood,
} from "@/components/three/StudioHeroCanvas";

export function AestheticCommercialHero() {
  const [activeDomain, setActiveDomain] = useState<DomainId>("SAAS");
  const [wireframeMode, setWireframeMode] = useState(false);
  const [lowPower2D, setLowPower2D] = useState(false);
  const [cameraPreset, setCameraPreset] = useState<HeroCameraPreset>("hero");
  const [lightingMood, setLightingMood] = useState<HeroLightingMood>("studio");

  const preset = DOMAIN_AESTHETICS[activeDomain];

  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {/* Aligned Top Bar */}
        <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 w-fit">
            <Sparkles className="h-3.5 w-3.5 text-blue-600" />
            <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-slate-700">
              Live Studio Sample · Switch Industry DNA
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Select industry domain aesthetic"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200 bg-slate-50 p-1.5"
          >
            {DOMAIN_LIST.map((domain) => {
              const selected = domain.id === activeDomain;
              return (
                <button
                  key={domain.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveDomain(domain.id)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    selected
                      ? "text-white shadow-sm"
                      : "text-slate-600 hover:bg-white hover:text-slate-950"
                  }`}
                  style={
                    selected ? { backgroundColor: domain.primaryColor } : undefined
                  }
                >
                  {domain.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Strictly Aligned Equal-Height 12-Column Bento Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left 5 Columns: Crisp Aligned Editorial Panel */}
          <div className="col-span-1 min-w-0 lg:col-span-5 flex flex-col justify-between rounded-3xl border border-slate-200 bg-slate-50/70 p-7 sm:p-8">
            <div className="space-y-5">
              <p
                className="font-mono-code text-xs font-bold uppercase tracking-[0.18em]"
                style={{ color: preset.primaryColor }}
              >
                {preset.industryTag}
              </p>

              <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-slate-950 sm:text-4xl xl:text-5xl">
                3D Websites &amp;{" "}
                <span
                  className="bg-clip-text text-transparent transition-all duration-500"
                  style={{
                    backgroundImage: `linear-gradient(120deg, ${preset.primaryColor}, ${preset.secondaryColor})`,
                  }}
                >
                  Cinematic Ads
                </span>{" "}
                That Convert.
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                This platform is a live interactive sample of Yuvanika Studio:
                custom WebGL websites and product-targeted 3D commercial films
                engineered for measurable buyer trust.
              </p>
            </div>

            <div className="mt-8 space-y-5">
              {/* Aligned Commercial KPI Strip */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 flex items-center justify-between gap-4 shadow-2xs">
                <div className="min-w-0">
                  <p className="font-mono-code text-[10px] font-bold uppercase tracking-widest text-slate-500">
                    {preset.shortLabel} Commercial Impact
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-900">
                    {preset.commercialHeadline}
                  </p>
                </div>
                <div
                  className="shrink-0 rounded-xl px-3.5 py-2 text-center text-white"
                  style={{ backgroundColor: preset.primaryColor }}
                >
                  <p className="font-display text-lg font-bold leading-none">
                    {preset.kpiValue}
                  </p>
                  <p className="mt-0.5 text-[10px] opacity-90">{preset.shortLabel}</p>
                </div>
              </div>

              {/* Action Row */}
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/offerings"
                  className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-95"
                  style={{ backgroundColor: preset.primaryColor }}
                >
                  Explore Starter Tiers
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
                >
                  Open Ad &amp; 3D Showreel
                </Link>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Equal-Height Interactive 3D Stage Panel */}
          <div className="col-span-1 min-w-0 lg:col-span-7 flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            {/* Stage Toolbar */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                <span className="inline-flex items-center gap-1 font-mono-code font-semibold text-slate-700 mr-1">
                  <Camera className="h-3.5 w-3.5 text-blue-600" />
                  Cam:
                </span>
                {(["hero", "macro", "low"] as HeroCameraPreset[]).map((cam) => (
                  <button
                    key={cam}
                    type="button"
                    onClick={() => setCameraPreset(cam)}
                    className={`rounded-lg px-2.5 py-1 font-mono-code uppercase transition ${
                      cameraPreset === cam
                        ? "bg-slate-950 text-white font-semibold"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {cam}
                  </button>
                ))}

                <span className="mx-1 hidden sm:inline h-3.5 w-px bg-slate-200" />

                <span className="inline-flex items-center gap-1 font-mono-code font-semibold text-slate-700 mr-1">
                  <Sun className="h-3.5 w-3.5 text-amber-500" />
                  Light:
                </span>
                {(["studio", "sunset", "neon"] as HeroLightingMood[]).map((mood) => (
                  <button
                    key={mood}
                    type="button"
                    onClick={() => setLightingMood(mood)}
                    className={`rounded-lg px-2.5 py-1 font-mono-code uppercase transition ${
                      lightingMood === mood
                        ? "bg-blue-600 text-white font-semibold"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {mood}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setWireframeMode((v) => !v)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    wireframeMode
                      ? "bg-slate-950 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  {wireframeMode ? "Wireframe" : "Render"}
                </button>
                <button
                  type="button"
                  onClick={() => setLowPower2D((v) => !v)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    lowPower2D
                      ? "bg-amber-500 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  <Cpu className="h-3.5 w-3.5" />
                  {lowPower2D ? "2D" : "3D"}
                </button>
              </div>
            </div>

            {/* 3D Canvas Container */}
            <div className="relative flex-1 min-h-[360px] lg:min-h-[440px] w-full overflow-hidden rounded-2xl border border-slate-200/80">
              <StudioHeroCanvas
                preset={preset}
                wireframeMode={wireframeMode}
                lowPower2D={lowPower2D}
                cameraPreset={cameraPreset}
                lightingMood={lightingMood}
              />

              <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px]">
                <span className="rounded-lg bg-white/90 border border-slate-200 px-2.5 py-1 font-mono-code font-medium text-slate-700 shadow-2xs backdrop-blur-xs">
                  {preset.label} · {preset.geometry}
                </span>
                <span className="rounded-lg bg-white/90 border border-slate-200 px-2.5 py-1 font-mono-code font-medium text-slate-700 shadow-2xs backdrop-blur-xs">
                  Drag to Orbit 3D
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
