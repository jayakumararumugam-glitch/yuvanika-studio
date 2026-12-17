"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Play, Sparkles, Volume2, VolumeX } from "lucide-react";

const CAPABILITIES = [
  "Real-Time 3D Web",
  "Photoreal AI Cinema",
  "16:9 · 9:16 · 1:1 Cutdowns",
];

export function StudioShowreelSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const toggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    const video = videoRef.current;
    if (video) {
      video.muted = nextMuted;
      if (video.paused) {
        video.play().catch(() => {});
      }
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-slate-50/90 via-white to-white">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-9 lg:px-8 lg:py-11">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Copy, CTA & Capability Pills */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/80 px-3 py-1">
              <Sparkles className="h-3.5 w-3.5 text-orange-600" />
              <span className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.2em] text-orange-700">
                SHOWREEL · 2026
              </span>
            </div>

            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-[2.6rem] lg:leading-[1.08]">
              Websites that move.{" "}
              <span className="bg-gradient-to-r from-violet-700 via-fuchsia-600 to-orange-500 bg-clip-text text-transparent">
                Ads that stop the scroll.
              </span>
            </h2>

            <p className="max-w-lg text-sm sm:text-base leading-relaxed text-slate-600">
              Interactive 3D web worlds and photoreal AI commercial films—built
              to turn attention into revenue.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-slate-950/15 transition hover:bg-slate-800"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Explore Full Showreel
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/estimate"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                Request Proposal
              </Link>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {CAPABILITIES.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-200/90 bg-slate-50/90 px-3 py-1 font-mono-code text-[11px] font-medium text-slate-600"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Floating Dark-Framed Video Card with Ambient Glow */}
          <div className="lg:col-span-7">
            <div className="relative mx-auto w-full max-w-2xl">
              {/* Faint Ambient Gradient Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[28px] bg-gradient-to-tr from-violet-500/20 via-fuchsia-500/15 to-orange-400/20 blur-2xl"
              />

              {/* Floating Dark-Framed Video Card with Hairline Border */}
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-slate-950 shadow-2xl shadow-slate-950/25 ring-1 ring-slate-900/10">
                <div className="relative aspect-video w-full max-h-[240px] sm:max-h-[320px] lg:max-h-[360px] bg-slate-950">
                  <video
                    ref={videoRef}
                    autoPlay
                    muted={isMuted}
                    loop
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-contain"
                  >
                    <source src="/videos/yuvanika-ad.mp4" type="video/mp4" />
                  </video>

                  {/* Frosted-Glass Sound On / Off Toggle */}
                  <button
                    type="button"
                    onClick={toggleSound}
                    aria-pressed={!isMuted}
                    aria-label={isMuted ? "Turn sound on" : "Turn sound off"}
                    className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md transition hover:bg-slate-950/80 active:scale-95"
                  >
                    {isMuted ? (
                      <>
                        <VolumeX className="h-3.5 w-3.5 text-orange-300" />
                        <span>Sound Off</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5 text-emerald-300" />
                        <span>Sound On</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
