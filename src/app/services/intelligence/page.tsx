import type { Metadata } from "next";
import { Cpu, ArrowRight, Sparkles } from "lucide-react";
import { prisma } from "@/lib/db";
import { PortfolioCard } from "@/components/commercial/PortfolioCard";
import { ButtonLink, Breadcrumbs } from "@/components/ui";

export const metadata: Metadata = {
  title: "Yuvanika Intelligence — AI Automation & Smart Workflows",
  description: "Applied artificial intelligence, AI video production, workflow automation, chat agents, and custom AI solutions.",
};

const SERVICES = [
  { title: "AI-Powered Video Production", description: "Photoreal commercial ad films and multi-aspect video suites." },
  { title: "AI Workflow Automation", description: "Streamlining operations and accelerating repetitive tasks." },
  { title: "AI Chatbots & Conversational Agents", description: "Smart RAG-powered support and lead qualification bots." },
  { title: "Business Process Automation", description: "End-to-end operational automation connected to your stack." },
  { title: "AI Integrations", description: "Embedding intelligence directly into your existing web and CRM apps." },
  { title: "Intelligent Content Workflows", description: "Automated multi-channel content generation and publishing." },
  { title: "Custom AI Solutions", description: "Tailored machine learning models and intelligent tools." },
];

export default async function IntelligenceDivisionPage() {
  const portfolioItems = await prisma.portfolioItem.findMany({ take: 3, orderBy: { createdAt: "desc" } });

  return (
    <div className="bg-[var(--bg-canvas)] text-[var(--text-primary)] pb-20">
      <section className="bg-slate-950 py-20 text-white border-b border-[var(--border-subtle)]">
        <div className="agency-container space-y-6">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/offerings" }, { label: "Yuvanika Intelligence" }]} className="text-slate-400" />
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono-code text-xs font-bold uppercase text-violet-400">
              <Cpu className="h-4 w-4" /> Yuvanika Intelligence
            </span>
            <h1 className="font-display text-4xl font-extrabold sm:text-6xl">Make Technology Work Smarter.</h1>
            <p className="text-lg text-slate-300">We apply pragmatic artificial intelligence and intelligent automation to streamline operations, enhance customer engagement, and accelerate output.</p>
            <div className="flex gap-4 pt-4">
              <ButtonLink href="/estimate?service=intelligence" variant="primary" size="lg">
                <span>Explore AI Solutions</span> <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary" size="lg" className="border-slate-700 bg-slate-900 text-white">Discuss Idea</ButtonLink>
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
          <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/20 px-3.5 py-1.5 font-mono-code text-xs font-bold uppercase text-violet-300">
            <Sparkles className="h-4 w-4" /> Yuvanika Intelligence
          </span>
          <h2 className="font-display text-3xl font-extrabold sm:text-5xl">Ready to put intelligence to work?</h2>
          <ButtonLink href="/estimate?service=intelligence" variant="primary" size="lg" className="bg-[var(--brand-accent)] text-slate-950">
            <span>Explore AI Solutions</span> <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}
