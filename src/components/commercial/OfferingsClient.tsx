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

interface OfferingsClientProps {
  initialTrack?: OfferingTrackId;
}

export function OfferingsClient({ initialTrack = "WEB_3D" }: OfferingsClientProps) {
  const [activeTrack, setActiveTrack] = useState<OfferingTrackId>(initialTrack);
  const track = OFFERING_TRACKS[activeTrack];

  return (
    <div className="space-y-8">
      {/* Aligned Equal-Height Track Selector */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:items-stretch">
        {TRACK_ORDER.map((id) => {
          const item = OFFERING_TRACKS[id];
          const selected = id === activeTrack;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTrack(id)}
              className={`flex h-full items-center gap-4 rounded-2xl border p-4 text-left transition-all ${
                selected
                  ? "border-slate-950 bg-white shadow-md"
                  : "border-slate-200 bg-white/80 hover:border-slate-300 hover:bg-white"
              }`}
            >
              <Mini3DOrnament
                variant={item.ornament}
                colorA={item.colorA}
                colorB={item.colorB}
              />
              <div className="min-w-0 flex-1">
                <span
                  className="font-mono-code text-[10px] font-bold uppercase tracking-widest"
                  style={{ color: item.colorA }}
                >
                  {selected ? "Active Track" : "Select Track"}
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
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold uppercase tracking-widest text-blue-600">
            <Sparkles className="h-3.5 w-3.5" />
            {track.label} · Starter Package Tiers
          </span>
          <h3 className="mt-1.5 font-display text-2xl font-bold text-slate-950 sm:text-3xl">
            {track.headline}
          </h3>
          <p className="mt-2 text-sm text-slate-600">{track.subtitle}</p>
        </div>
        <div className="shrink-0 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-800 max-w-xs">
          <p className="font-semibold text-slate-950">Tailored Proposal Process</p>
          <p className="mt-0.5 text-slate-600">
            Pick a starter tier &amp; review boundaries—receive custom pricing after brief review.
          </p>
        </div>
      </div>

      {/* Equal-Height 3 Starter Package Tiers with Explicit Scope Boundaries */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
        {track.tiers.map((tier) => (
          <article
            key={tier.id}
            className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-slate-300 hover:shadow-md"
          >
            <div className="flex flex-1 flex-col gap-5">
              {/* Top Ribbon */}
              <div className="flex items-center justify-between gap-2">
                <span
                  className="rounded-full px-3 py-1 font-mono-code text-[11px] font-bold uppercase tracking-wider text-white"
                  style={{ backgroundColor: tier.accentFrom }}
                >
                  {tier.badge}
                </span>
                <span className="inline-flex items-center gap-1 font-mono-code text-xs font-semibold text-slate-600">
                  <Clock className="h-3.5 w-3.5 text-slate-500" />
                  {tier.cadence}
                </span>
              </div>

              <div className="min-h-[68px]">
                <h4 className="font-display text-2xl font-bold text-slate-950">
                  {tier.name}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  <strong className="text-slate-900">Ideal for:</strong>{" "}
                  {tier.idealFor}
                </p>
              </div>

              {/* Included Scope */}
              <div className="flex-1 rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-4 space-y-2.5">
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
              <div className="rounded-xl border border-rose-200/80 bg-rose-50/40 p-4 space-y-2.5">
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
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-xs font-bold text-white transition hover:bg-blue-600"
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
