"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Globe2, Volume2, VolumeX } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

const CAPABILITY_TAGS = [
  "Web Engineering",
  "3D & WebGL",
  "AI Video",
  "Branding",
  "AI Automation",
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
    <section className="relative overflow-hidden border-b border-slate-200 bg-white">
      <div className="agency-container py-10 sm:py-14 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Agency Positioning, H1, Supporting Copy & CTAs */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5">
              <Globe2 className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
              <span className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-700">
                Yuvanika Studio · India &amp; International
              </span>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
              Creative Minds. Digital Experiences.{" "}
              <span className="text-blue-600">Intelligent Solutions.</span>
            </h1>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-600">
              We design, create and build digital experiences that help
              businesses stand out, connect with audiences and grow.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <ButtonLink href="/estimate" variant="primary" size="lg">
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/offerings" variant="secondary" size="lg">
                Explore Our Services
              </ButtonLink>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {CAPABILITY_TAGS.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono-code text-[11px] font-medium text-slate-600"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Floating Dark-Framed Showreel Video Card */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto w-full max-w-2xl">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[28px] bg-gradient-to-tr from-blue-500/15 via-slate-400/10 to-indigo-500/15 blur-2xl"
              />

              <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl shadow-slate-950/20">
                <div className="relative aspect-video w-full bg-slate-950">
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

                  <button
                    type="button"
                    onClick={toggleSound}
                    aria-pressed={!isMuted}
                    aria-label={isMuted ? "Turn sound on" : "Turn sound off"}
                    className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-slate-950/90"
                  >
                    {isMuted ? (
                      <>
                        <VolumeX className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
                        <span>Sound Off</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                        <span>Sound On</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
              <p className="mt-2.5 text-right font-mono-code text-[11px] text-slate-500">
                Yuvanika Studio Showreel · 16:9 Commercial Reel
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
