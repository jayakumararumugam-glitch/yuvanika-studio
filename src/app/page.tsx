import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  Layers,
  Gauge,
  Target,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { prisma } from "@/lib/db";
import { AestheticCommercialHero } from "@/components/commercial/AestheticCommercialHero";
import { StudioShowreelSection } from "@/components/commercial/StudioShowreelSection";
import { PortfolioCard } from "@/components/commercial/PortfolioCard";
import { PortfolioPreviewRenderer } from "@/components/commercial/PortfolioPreviewRenderer";
import { Mini3DOrnament } from "@/components/three/Mini3DOrnament";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const featuredItems = await prisma.portfolioItem.findMany({
    where: { featured: true },
    orderBy: { createdAt: "desc" },
    take: 3,
  });

  const allSamples = await prisma.portfolioItem.findMany({
    orderBy: { createdAt: "desc" },
    take: 6,
  });

  const sample3D = allSamples.find((i) => i.serviceType === "WEB_3D");
  const sampleVideo = allSamples.find((i) => i.serviceType === "AD_VIDEO");

  return (
    <div>
      {/* Studio Showreel Section */}
      <StudioShowreelSection />

      {/* 1. Full-Bleed Sleek 3D Hero + Live Aesthetic-to-Commercial Bridge */}
      <AestheticCommercialHero />

      {/* 2. Two Flagship Offerings with 3D Visual Elements & Starter Tier Links (No Public Prices) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div className="max-w-2xl">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.2em] text-violet-700">
              Core Studio Offerings
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-950 sm:text-4xl">
              Two Specialties. Engineered as Live Commercial Proof.
            </h2>
          </div>
          <Link
            href="/offerings"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-violet-900 w-fit"
          >
            Compare Starter Package Tiers &amp; Boundaries
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Flagship 1: 3D Website Development */}
          <div className="sleek-card rounded-3xl p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="rounded-full bg-violet-100 border border-violet-200 px-3 py-1 font-mono-code text-[11px] font-bold uppercase tracking-wider text-violet-800">
                    3D Website Development
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold text-slate-950">
                    Interactive WebGL Worlds
                  </h3>
                </div>
                <Mini3DOrnament
                  variant="web3d"
                  colorA="#6D28D9"
                  colorB="#06B6D4"
                />
              </div>

              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Interactive 3D product configurators, exploded engineering views,
                and spatial brand showcases with adaptive 2D fallbacks.
              </p>

              <ul className="mt-4 space-y-2 text-xs text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-violet-600 shrink-0" />
                  <span>Starter Tiers: 3D Spark · Commercial Studio · Flagship World</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-violet-600 shrink-0" />
                  <span>Explicit scene limits, model counts &amp; integration boundaries</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/offerings"
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:opacity-95"
              >
                View 3D Starter Tiers <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/work?service=WEB_3D"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                Try 3D Demos
              </Link>
            </div>
          </div>

          {/* Flagship 2: Realistic Cinematic AI Ad Generation */}
          <div className="sleek-card rounded-3xl p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="rounded-full bg-orange-100 border border-orange-200 px-3 py-1 font-mono-code text-[11px] font-bold uppercase tracking-wider text-orange-800">
                    AI Cinema Ad Generation
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold text-slate-950">
                    Photoreal Commercial Ad Films
                  </h3>
                </div>
                <Mini3DOrnament
                  variant="cinemaAd"
                  colorA="#EA580C"
                  colorB="#DB2777"
                />
              </div>

              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                3D + AI photoreal reveal films, anamorphic macro commercial spots,
                and multi-aspect (16:9, 9:16, 1:1) paid social campaign packs.
              </p>

              <ul className="mt-4 space-y-2 text-xs text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-orange-600 shrink-0" />
                  <span>Starter Tiers: AI Cinema Spark · Performance Suite · Brand Cinema</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-orange-600 shrink-0" />
                  <span>Clear cutdown counts, SKU limits &amp; revision boundaries</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/offerings"
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-rose-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:opacity-95"
              >
                View Ad Starter Tiers <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/work?service=AD_VIDEO"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                Watch Cinema Reels
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Live Interactive Showreel: 3D Website + Cinematic Ad Film Side-by-Side */}
      <section className="border-y border-slate-200/70 bg-white/60 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.2em] text-fuchsia-700 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                Live Interactive Samples
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-slate-950 sm:text-4xl">
                Test Our 3D Web &amp; Cinematic Ad Engines Live
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-xs hover:bg-slate-50 w-fit"
            >
              Open Full Showreel &amp; Demos
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {sample3D && (
              <div className="min-w-0">
                <PortfolioPreviewRenderer
                  title={sample3D.title}
                  serviceType={sample3D.serviceType}
                  domain={sample3D.domain}
                  sceneConfigJson={sample3D.sceneConfigJson}
                />
              </div>
            )}
            {sampleVideo && (
              <div className="min-w-0">
                <PortfolioPreviewRenderer
                  title={sampleVideo.title}
                  serviceType={sampleVideo.serviceType}
                  domain={sampleVideo.domain}
                  sceneConfigJson={sampleVideo.sceneConfigJson}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Featured Multi-Domain Case Studies */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div>
            <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.2em] text-fuchsia-700">
              Proven Across Industries
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-950">
              Featured Commercial Deployments
            </h2>
          </div>
          <Link
            href="/work"
            className="text-sm font-semibold text-violet-700 hover:text-violet-900"
          >
            View All Samples →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featuredItems.map((item) => (
            <PortfolioCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* 5. Aesthetic-to-Commercial Architecture Principles */}
      <section className="border-t border-slate-200/70 bg-white/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
              Why Yuvanika Studio Converts
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-950">
              How Business Aesthetics Connect to Commercial Reality
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Layers,
                color: "text-violet-600 bg-violet-100",
                title: "Ad-to-3D Site Continuity",
                desc: "Your cinematic ad film shares the exact 3D lighting, materials & hook of your website hero.",
              },
              {
                icon: Gauge,
                color: "text-cyan-600 bg-cyan-100",
                title: "Sub-Second Commercial Speed",
                desc: "Adaptive WebGL DPR scaling + instant 2D fallback keeps mobile shoppers engaged.",
              },
              {
                icon: Target,
                color: "text-rose-600 bg-rose-100",
                title: "Hotspot-to-Proposal Flow",
                desc: "3D interactions connect directly to package selection and discovery booking.",
              },
              {
                icon: ShieldCheck,
                color: "text-emerald-600 bg-emerald-100",
                title: "Clear Scope & Portal Tracking",
                desc: "Transparent tier boundaries and live milestone approvals from kickoff to launch.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="sleek-card rounded-2xl p-5"
                >
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${item.color}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 font-display text-base font-bold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Bottom Sleek Action Banner */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-orange-500 p-8 text-white shadow-xl shadow-fuchsia-500/20 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                Ready to pick a Starter Tier for your 3D Website &amp; AI Ad Campaign?
              </h3>
              <p className="mt-1.5 text-sm text-white/90">
                Review clear scope boundaries on our Offerings page or send your custom brief.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/offerings"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950 shadow-md hover:bg-amber-50"
              >
                Explore Package Tiers
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/estimate"
                className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/15 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xs hover:bg-white/25"
              >
                Request Custom Proposal
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
