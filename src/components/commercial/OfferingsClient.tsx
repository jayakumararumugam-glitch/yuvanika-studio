"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Ban, ArrowRight, Sparkles, Clock } from "lucide-react";
import {
  OFFERING_TRACKS,
  type OfferingTrackId,
} from "@/lib/offerings";
import { Mini3DOrnament } from "@/components/three/Mini3DOrnament";

const TRACK_ORDER: OfferingTrackId[] = ["WEB_3D", "AD_VIDEO", "BUNDLE"];

export function OfferingsClient() {
  const [activeTrack, setActiveTrack] = useState<OfferingTrackId>("WEB_3D");
  const track = OFFERING_TRACKS[activeTrack];

  return (
    <div className="space-y-10">
      {/* Track Selector with 3D Visual Ornaments */}
      <div className="grid gap-4 md:grid-cols-3">
        {TRACK_ORDER.map((id) => {
          const item = OFFERING_TRACKS[id];
          const selected = id === activeTrack;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTrack(id)}
              className={`flex items-center gap-4 rounded-3xl border p-4 text-left transition-all ${
                selected
                  ? "border-violet-400 bg-white shadow-xl shadow-violet-500/15 scale-[1.01]"
                  : "border-slate-200/80 bg-white/75 hover:bg-white hover:border-indigo-200"
              }`}
            >
              <Mini3DOrnament
                variant={item.ornament}
                colorA={item.colorA}
                colorB={item.colorB}
              />
              <div className="min-w-0">
                <span
                  className="font-mono-code text-[10px] font-bold uppercase tracking-widest"
                  style={{ color: item.colorA }}
                >
                  {selected ? "Selected Track" : "Explore Track"}
                </span>
                <h2 className="mt-0.5 font-display text-lg font-bold text-slate-950">
                  {item.shortLabel}
                </h2>
                <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                  {item.label}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Track Header */}
      <div className="sleek-card rounded-3xl p-6 sm:p-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold uppercase tracking-widest text-violet-700">
            <Sparkles className="h-3.5 w-3.5" />
            {track.label} · Starter Package Tiers
          </span>
          <h3 className="mt-1.5 font-display text-2xl font-bold text-slate-950 sm:text-3xl">
            {track.headline}
          </h3>
          <p className="mt-2 text-sm text-slate-600">{track.subtitle}</p>
        </div>
        <div className="shrink-0 rounded-2xl border border-indigo-100 bg-indigo-50/70 px-4 py-3 text-xs text-indigo-950">
          <p className="font-semibold">Custom Proposal Model</p>
          <p className="mt-0.5 text-indigo-700">
            Pick a starter tier &amp; scope—receive tailored pricing after brief review.
          </p>
        </div>
      </div>

      {/* 3 Starter Package Tiers with Explicit Scope Boundaries (Zero Actual Prices) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {track.tiers.map((tier) => (
          <article
            key={tier.id}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 shadow-md transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            <div className="space-y-5">
              {/* Top Ribbon */}
              <div className="flex items-center justify-between gap-2">
                <span
                  className="rounded-full px-3 py-1 font-mono-code text-[11px] font-bold uppercase tracking-wider text-white shadow-xs"
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${tier.accentFrom}, ${tier.accentTo})`,
                  }}
                >
                  {tier.badge}
                </span>
                <span className="inline-flex items-center gap-1 font-mono-code text-xs font-semibold text-slate-600">
                  <Clock className="h-3.5 w-3.5 text-indigo-500" />
                  {tier.cadence}
                </span>
              </div>

              <div>
                <h4 className="font-display text-2xl font-bold text-slate-950">
                  {tier.name}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  <strong className="text-slate-900">Ideal for:</strong>{" "}
                  {tier.idealFor}
                </p>
              </div>

              {/* Included Scope */}
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50/40 p-4 space-y-2.5">
                <p className="font-mono-code text-[10px] font-bold uppercase tracking-widest text-emerald-800">
                  Included in Starter Tier
                </p>
                <ul className="space-y-2">
                  {tier.includedScope.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-slate-800"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Clear Scope Boundaries */}
              <div className="rounded-2xl border border-rose-100 bg-rose-50/40 p-4 space-y-2.5">
                <p className="font-mono-code text-[10px] font-bold uppercase tracking-widest text-rose-800">
                  Clear Scope Boundaries
                </p>
                <ul className="space-y-2">
                  {tier.scopeBoundaries.map((boundary) => (
                    <li
                      key={boundary}
                      className="flex items-start gap-2 text-xs text-slate-700"
                    >
                      <Ban className="h-3.5 w-3.5 shrink-0 text-rose-500 mt-0.5" />
                      <span>{boundary}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100">
              <Link
                href={`/estimate?service=${track.services[0]}&tier=${tier.tierCode}`}
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-xs font-bold text-white shadow-md transition hover:opacity-95"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${tier.accentFrom}, ${tier.accentTo})`,
                }}
              >
                Select {tier.name} &amp; Request Proposal
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
