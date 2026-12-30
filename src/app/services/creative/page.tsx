import type { Metadata } from "next";
import { Palette, ArrowRight, Sparkles } from "lucide-react";
import { prisma } from "@/lib/db";
import { PortfolioCard } from "@/components/commercial/PortfolioCard";
import { ButtonLink, Breadcrumbs } from "@/components/ui";

export const metadata: Metadata = {
  title: "Yuvanika Creative — Brand Strategy & Identity",
  description: "Brand strategy, visual identity, guidelines, campaigns, and commercial video production.",
};

const SERVICES = [
  { title: "Brand Strategy", description: "Defining unique market positioning." },
  { title: "Visual Identity", description: "Distinctive logomarks and design systems." },
  { title: "Brand Guidelines", description: "Comprehensive brand books for consistency." },
  { title: "Creative Campaigns", description: "Cohesive multi-touchpoint ad campaigns." },
  { title: "Social Media Creative", description: "High-converting templates and motion assets." },
  { title: "Commercial Video", description: "Photoreal commercial ad films and reveals." },
];

export default async function CreativeDivisionPage() {
  const portfolioItems = await prisma.portfolioItem.findMany({ take: 3, orderBy: { createdAt: "desc" } });

  return (
    <div className="bg-[var(--bg-canvas)] text-[var(--text-primary)] pb-20">
      <section className="bg-slate-950 py-20 text-white border-b border-[var(--border-subtle)]">
        <div className="agency-container space-y-6">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/offerings" }, { label: "Yuvanika Creative" }]} className="text-slate-400" />
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-lime-500/30 bg-lime-500/10 px-3 py-1 font-mono-code text-xs font-bold uppercase text-[var(--brand-accent)]">
              <Palette className="h-4 w-4" /> Yuvanika Creative
            </span>
            <h1 className="font-display text-4xl font-extrabold sm:text-6xl">Make Your Brand Unforgettable.</h1>
            <p className="text-lg text-slate-300">We help ambitious brands establish distinctive identity systems, creative strategies, and cinematic content.</p>
            <div className="flex gap-4 pt-4">
              <ButtonLink href="/estimate?service=creative" variant="primary" size="lg">
                <span>Start Project</span> <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/work" variant="secondary" size="lg" className="border-slate-700 bg-slate-900 text-white">Explore Work</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="agency-container agency-section">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="font-mono-code text-xs font-bold uppercase text-[var(--brand-accent)]">Core Services</span>
          <h2 className="font-display text-3xl font-extrabold">What We Offer</h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <div key={s.title} className="sleek-card p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] space-y-3">
              <span className="font-mono-code text-xs font-bold text-[var(--brand-accent)]">0{i + 1}</span>
              <h3 className="font-display text-xl font-bold">{s.title}</h3>
              <p className="text-xs text-[var(--text-secondary)]">{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="agency-container agency-section">
        <div className="flex justify-between items-end mb-10">
          <div>
            <span className="font-mono-code text-xs font-bold uppercase text-[var(--brand-accent)]">Portfolio</span>
            <h2 className="font-display text-3xl font-extrabold">Featured Work</h2>
          </div>
          <ButtonLink href="/work" variant="secondary" size="md">View All <ArrowRight className="h-4 w-4" /></ButtonLink>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {portfolioItems.map((item) => (<PortfolioCard key={item.id} item={item} />))}
        </div>
      </section>

      <section className="agency-container py-12">
        <div className="rounded-3xl border border-[var(--border-strong)] bg-slate-950 p-8 text-white shadow-2xl text-center space-y-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-lime-500/20 px-3.5 py-1.5 font-mono-code text-xs font-bold uppercase text-[var(--brand-accent)]">
            <Sparkles className="h-4 w-4" /> Yuvanika Creative
          </span>
          <h2 className="font-display text-3xl font-extrabold sm:text-5xl">Ready to make your brand unforgettable?</h2>
          <ButtonLink href="/estimate?service=creative" variant="primary" size="lg" className="bg-[var(--brand-accent)] text-slate-950">
            <span>Start Project</span> <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}
