import type { Metadata } from "next";
import { Globe, ArrowRight, Sparkles } from "lucide-react";
import { prisma } from "@/lib/db";
import { PortfolioCard } from "@/components/commercial/PortfolioCard";
import { ButtonLink, Breadcrumbs } from "@/components/ui";

export const metadata: Metadata = {
  title: "Yuvanika Digital — Web Engineering & 3D WebGL",
  description: "Website design, e-commerce, custom web apps, UI/UX design, 3D WebGL experiences, and API integrations.",
};

const SERVICES = [
  { title: "Website Design & Development", description: "High-performance Next.js marketing and corporate platforms." },
  { title: "E-commerce Development", description: "Conversion-optimized online stores and checkout funnels." },
  { title: "Custom Web Applications", description: "Scalable SaaS platforms and secure dashboards." },
  { title: "UI/UX Design", description: "Intuitive user journeys, design systems, and responsive layouts." },
  { title: "3D & WebGL Experiences", description: "Real-time product configurators and interactive spatial stages." },
  { title: "Digital Platforms", description: "Enterprise portals and high-traffic web architectures." },
  { title: "API & Business Integrations", description: "Seamless CRM, payment, and backend service connections." },
];

export default async function DigitalDivisionPage() {
  const portfolioItems = await prisma.portfolioItem.findMany({ take: 3, orderBy: { createdAt: "desc" } });

  return (
    <div className="bg-[var(--bg-canvas)] text-[var(--text-primary)] pb-20">
      <section className="bg-slate-950 py-20 text-white border-b border-[var(--border-subtle)]">
        <div className="agency-container space-y-6">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/offerings" }, { label: "Yuvanika Digital" }]} className="text-slate-400" />
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono-code text-xs font-bold uppercase text-blue-400">
              <Globe className="h-4 w-4" /> Yuvanika Digital
            </span>
            <h1 className="font-display text-4xl font-extrabold sm:text-6xl">Digital Experiences Built to Perform.</h1>
            <p className="text-lg text-slate-300">We engineer high-performance 3D WebGL experiences, modern Next.js platforms, and e-commerce web engineering.</p>
            <div className="flex gap-4 pt-4">
              <ButtonLink href="/estimate?service=digital" variant="primary" size="lg">
                <span>Build Digital Experience</span> <ArrowRight className="h-4 w-4" />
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
            <h2 className="font-display text-3xl font-extrabold">Featured Digital Work</h2>
          </div>
          <ButtonLink href="/work" variant="secondary" size="md">View All <ArrowRight className="h-4 w-4" /></ButtonLink>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {portfolioItems.map((item) => (<PortfolioCard key={item.id} item={item} />))}
        </div>
      </section>

      <section className="agency-container py-12">
        <div className="rounded-3xl border border-[var(--border-strong)] bg-slate-950 p-8 text-white shadow-2xl text-center space-y-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 px-3.5 py-1.5 font-mono-code text-xs font-bold uppercase text-blue-300">
            <Sparkles className="h-4 w-4" /> Yuvanika Digital
          </span>
          <h2 className="font-display text-3xl font-extrabold sm:text-5xl">Let&apos;s build something remarkable.</h2>
          <ButtonLink href="/estimate?service=digital" variant="primary" size="lg" className="bg-[var(--brand-accent)] text-slate-950">
            <span>Build Your Experience</span> <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}
