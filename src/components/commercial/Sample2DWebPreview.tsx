"use client";

import { useState } from "react";
import { Monitor, Smartphone, Eye, CheckCircle2, ArrowRight } from "lucide-react";

interface Sample2DWebPreviewProps {
  title: string;
  primaryColor: string;
  secondaryColor: string;
  headline: string;
  statA: string;
  statB: string;
  cta: string;
  domainLabel: string;
}

export function Sample2DWebPreview({
  title,
  primaryColor,
  secondaryColor,
  headline,
  statA,
  statB,
  cta,
  domainLabel,
}: Sample2DWebPreviewProps) {
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [showAnatomy, setShowAnatomy] = useState(true);

  return (
    <div className="rounded-2xl border border-cyan-200/80 bg-white shadow-lg shadow-cyan-500/5 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-100 bg-gradient-to-r from-cyan-50/70 via-white to-indigo-50/70 px-4 py-3">
        <div>
          <span className="font-mono-code text-[10px] uppercase tracking-widest text-cyan-700 font-semibold">
            Interactive 2D Commercial UI · {domainLabel}
          </span>
          <h4 className="text-sm font-semibold text-slate-900">{title}</h4>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowAnatomy((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
              showAnatomy
                ? "bg-cyan-100 text-cyan-900 border border-cyan-300 font-semibold"
                : "bg-slate-100 text-slate-700 border border-transparent"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            Conversion Anatomy
          </button>
          <button
            type="button"
            onClick={() => setViewport("desktop")}
            aria-label="Desktop preview"
            className={`rounded-lg p-1.5 transition ${
              viewport === "desktop"
                ? "bg-indigo-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Monitor className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setViewport("mobile")}
            aria-label="Mobile preview"
            className={`rounded-lg p-1.5 transition ${
              viewport === "mobile"
                ? "bg-indigo-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Simulated Commercial Website Frame */}
      <div className="flex justify-center bg-gradient-to-br from-sky-50 via-indigo-50/60 to-rose-50/50 p-4 sm:p-6">
        <div
          className={`relative rounded-xl border border-indigo-200/80 bg-white p-5 shadow-md transition-all duration-300 ${
            viewport === "mobile" ? "w-72" : "w-full"
          }`}
        >
          {/* Browser Bar */}
          <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
            <span className="font-mono-code text-[10px] text-slate-400">
              https://client-commercial-preview.app
            </span>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span
                className="rounded-full px-2.5 py-0.5 text-[10px] font-mono-code font-semibold uppercase tracking-wider"
                style={{
                  backgroundColor: `${primaryColor}1A`,
                  color: primaryColor,
                  border: `1px solid ${primaryColor}55`,
                }}
              >
                {domainLabel} Flagship
              </span>
              {showAnatomy && (
                <span className="rounded bg-emerald-100 px-2 py-0.5 font-mono-code text-[10px] font-semibold text-emerald-800">
                  1. Trust Anchor
                </span>
              )}
            </div>

            <div className="relative">
              <h5
                className={`font-display font-bold text-slate-950 leading-tight ${
                  viewport === "mobile" ? "text-lg" : "text-xl sm:text-2xl"
                }`}
              >
                {headline}
              </h5>
              {showAnatomy && (
                <p className="mt-1 font-mono-code text-[10px] font-semibold text-cyan-700">
                  2. Value-First Above-the-Fold Hook (&lt; 8 words)
                </p>
              )}
            </div>

            <div
              className={`grid gap-2.5 ${
                viewport === "mobile" ? "grid-cols-1" : "grid-cols-2"
              }`}
            >
              <div className="rounded-lg border border-indigo-100 bg-indigo-50/50 p-3">
                <p className="font-display text-base font-bold text-slate-950">{statA}</p>
                <p className="text-[11px] text-slate-600">Quantified Proof</p>
              </div>
              <div className="rounded-lg border border-cyan-100 bg-cyan-50/50 p-3">
                <p className="font-display text-base font-bold text-slate-950">{statB}</p>
                <p className="text-[11px] text-slate-600">Frictionless Entry</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span
                className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white shadow-sm"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                }}
              >
                {cta}
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              {showAnatomy && (
                <span className="inline-flex items-center gap-1 font-mono-code text-[10px] font-semibold text-amber-700">
                  <CheckCircle2 className="h-3 w-3" />
                  3. High-Contrast Primary CTA
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
