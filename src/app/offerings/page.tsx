import type { Metadata } from "next";
import { ArrowRight, Palette, Globe, Cpu, Sparkles, CheckCircle2 } from "lucide-react";
import { ButtonLink, Breadcrumbs, CtaBanner } from "@/components/ui";
import { OfferingsClient } from "@/components/commercial/OfferingsClient";
import type { OfferingTrackId } from "@/lib/offerings";

export const metadata: Metadata = { title: "Offerings & Services · Yuvanika Studio" };

const DIVISIONS = [
  { badge: "Yuvanika Creative", title: "Make Your Brand Unforgettable.", desc: "Distinctive visual languages and ad suites.", services: ["Brand strategy", "Visual identity", "Graphic design", "Commercial video"], href: "/services/creative", icon: <Palette className="h-6 w-6 text-blue-600" /> },
  { badge: "Yuvanika Digital", title: "Digital Experiences Built to Perform.", desc: "Lightning-fast digital flagships and 3D WebGL.", services: ["Website development", "E-commerce", "Custom web apps", "Interactive 3D"], href: "/services/digital", icon: <Globe className="h-6 w-6 text-emerald-600" /> },
  { badge: "Yuvanika Intelligence", title: "Make Technology Work Smarter.", desc: "Practical AI integration and automation.", services: ["AI video creation", "AI automation", "Intelligent chatbots", "AI integrations"], href: "/services/intelligence", icon: <Cpu className="h-6 w-6 text-violet-600" /> },
];

export default async function OfferingsPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const params = await searchParams;
  let initialTrack: OfferingTrackId = "WEB_3D";
  if (params.service === "ai-video") initialTrack = "AD_VIDEO";
  else if (["bundle", "branding-design", "ai-automation"].includes(params.service ?? "")) initialTrack = "BUNDLE";

  return (
    <div className="agency-container agency-section space-y-20">
      <div className="space-y-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Offerings" }]} />
        <div className="max-w-4xl space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono-code text-xs font-bold uppercase text-blue-600">
            <Sparkles className="h-4 w-4" /> Three Disciplines. One Vision.
          </span>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-6xl">
            We Make Brands Impossible to Ignore.
          </h1>
          <p className="text-lg text-[var(--text-secondary)]">
            Creative thinking, digital experiences and intelligent technology — brought together to build brands that stand out.
          </p>
          <div className="flex gap-4">
            <ButtonLink href="/estimate" variant="primary" size="lg"><span>Start a Project</span><ArrowRight className="h-4 w-4" /></ButtonLink>
            <ButtonLink href="#divisions" variant="secondary" size="lg">Explore Capabilities</ButtonLink>
          </div>
        </div>
      </div>

      <section id="divisions" className="space-y-12">
        <div className="max-w-2xl space-y-2">
          <span className="font-mono-code text-xs font-bold uppercase text-blue-600">Core Divisions</span>
          <h2 className="font-display text-3xl font-extrabold text-[var(--text-primary)]">Three Disciplines Under One Roof</h2>
        </div>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {DIVISIONS.map((div) => (
            <div key={div.badge} className="sleek-card rounded-3xl p-8 flex flex-col justify-between gap-6 border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 border border-blue-100">{div.icon}</span>
                  <span className="font-mono-code text-xs font-bold uppercase text-blue-600">{div.badge}</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">{div.title}</h3>
                <p className="text-sm text-[var(--text-secondary)]">{div.desc}</p>
                <ul className="space-y-1.5 pt-2">
                  {div.services.map((svc) => (
                    <li key={svc} className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                      <span>{svc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <ButtonLink href={div.href} variant="dark" size="sm" className="w-full">
                <span>Explore</span><ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-slate-900 p-8 text-white space-y-6">
        <h2 className="font-display text-3xl font-extrabold">One Studio. Connected Capabilities.</h2>
        <p className="text-sm text-slate-300">Creative establishes brand, Digital engineers experiences, and Intelligence automates growth.</p>
      </section>

      <section className="space-y-8">
        <h2 className="font-display text-3xl font-extrabold text-[var(--text-primary)]">Starter Package Tiers &amp; Scope</h2>
        <OfferingsClient initialTrack={initialTrack} />
      </section>

      <CtaBanner
        eyebrow="Have Something Ambitious in Mind?"
        title="Let's bring the right capabilities together."
        description="Configure your project scope in seconds."
        primaryCta={{ label: "Start a Project", href: "/estimate" }}
        secondaryCta={{ label: "Talk to Us", href: "/contact" }}
      />
    </div>
  );
}

