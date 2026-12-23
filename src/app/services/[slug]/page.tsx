import { notFound } from "next/navigation";
import {
  Globe,
  Box,
  Video,
  Palette,
  Cpu,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  HelpCircle,
  Layers,
} from "lucide-react";
import { SERVICES_DATA } from "@/data/servicesData";
import { prisma } from "@/lib/db";
import { PortfolioCard } from "@/components/commercial/PortfolioCard";
import { ButtonLink } from "@/components/ui/Button";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(SERVICES_DATA).map((slug) => ({ slug }));
}

function getServiceIcon(iconName: string) {
  switch (iconName) {
    case "Globe": return Globe;
    case "Box": return Box;
    case "Video": return Video;
    case "Palette": return Palette;
    case "Cpu": return Cpu;
    default: return Globe;
  }
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = SERVICES_DATA[slug];
  if (!service) notFound();

  const Icon = getServiceIcon(service.iconName);

  let portfolioItems = await prisma.portfolioItem.findMany({
    where: { serviceType: service.serviceTypeFilter },
    take: 3,
    orderBy: { createdAt: "desc" },
  });
  if (portfolioItems.length === 0) {
    portfolioItems = await prisma.portfolioItem.findMany({ take: 3, orderBy: { createdAt: "desc" } });
  }

  return (
    <div className="bg-white pb-20">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 font-mono-code text-xs font-bold uppercase tracking-wider text-blue-400">
              <Icon className="h-4 w-4" />
              {service.eyebrow}
            </span>
            <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
              {service.title}
            </h1>
            <p className="mt-4 text-lg text-slate-300">{service.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href={`/estimate?service=${slug}`} variant="primary" size="lg">
                <span>Configure Scope &amp; Pricing</span>
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/offerings" variant="secondary" size="lg" className="border-slate-700 bg-slate-800 text-white hover:bg-slate-700">
                View All Tiers
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Introduction */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-blue-700">Overview</span>
            <h2 className="font-display text-3xl font-bold text-slate-950">Precision Engineering &amp; Design</h2>
            <p className="text-base text-slate-700">{service.description}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-3">
            <h3 className="font-display text-lg font-bold text-slate-950">Key Highlights</h3>
            <ul className="space-y-2 text-xs text-slate-700">
              <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" /> Tailored execution</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" /> Transparent milestones</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" /> Full IP ownership</li>
            </ul>
          </div>
        </div>
      </section>
      {/* 3. Capabilities */}
      <section className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-blue-700">Capabilities</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-950">Core Capabilities &amp; Specialisations</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {service.capabilities.map((cap) => (
              <div key={cap.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <Layers className="h-5 w-5 text-blue-700 mb-3" />
                <h3 className="font-display text-xl font-bold text-slate-950">{cap.title}</h3>
                <p className="mt-2 text-xs text-slate-600">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Benefits */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-blue-700">Why Choose Us</span>
          <h2 className="mt-2 font-display text-3xl font-bold text-slate-950">Measurable Business Benefits</h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {service.benefits.map((ben, i) => (
            <div key={ben.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <span className="font-mono-code text-xs font-bold text-blue-600">0{i + 1}</span>
              <h3 className="mt-2 font-display text-xl font-bold text-slate-950">{ben.title}</h3>
              <p className="mt-2 text-xs text-slate-600">{ben.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Deliverables */}
      <section className="border-t border-slate-200 bg-slate-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
          <div>
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-blue-400">Tangible Outputs</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white">What You Receive Upon Completion</h2>
            <p className="mt-3 text-sm text-slate-300">Clean, fully tested handover packages for immediate deployment.</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 sm:p-8 space-y-3">
            <p className="font-mono-code text-xs font-bold uppercase tracking-widest text-emerald-400">Deliverables Checklist</p>
            <ul className="space-y-2.5 text-xs text-slate-200">
              {service.deliverables.map((del) => (
                <li key={del} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{del}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. Process */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-blue-700">Workflow</span>
          <h2 className="mt-2 font-display text-3xl font-bold text-slate-950">Our Studio Process</h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          {service.processSteps.map((step) => (
            <div key={step.step} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <span className="font-mono-code text-xs font-bold text-blue-600">Phase {step.step}</span>
              <h3 className="mt-2 font-display text-lg font-bold text-slate-950">{step.title}</h3>
              <p className="mt-2 text-xs text-slate-600">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Pricing Packages */}
      <section className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-blue-700">Indicative Investment</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-950">Transparent Starting Packages &amp; Rates</h2>
            <p className="mt-3 text-sm text-slate-600">Indicative starting baselines in INR for core tiers. Confirmed in formal proposal after brief review.</p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-50 border border-blue-200 px-4 py-2 text-xs font-semibold text-blue-900">
              <ShieldCheck className="h-4 w-4 text-blue-600" />
              <span>International Projects – Custom Quotation available upon request.</span>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
            {service.pricingTiers.map((tier) => (
              <div key={tier.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="rounded-full bg-slate-950 text-white px-3 py-1 font-mono-code text-[10px] font-bold uppercase">{tier.badge}</span>
                    <span className="text-xs text-slate-500 font-mono-code">{tier.costType}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-950">{tier.name}</h3>
                  <div className="mt-3 font-mono-code text-3xl font-bold text-blue-700">{tier.priceInr}</div>
                  <p className="mt-3 text-xs text-slate-600">{tier.description}</p>
                  {tier.recurringNote && (
                    <p className="mt-3 text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-2.5">
                      <strong>Recurring:</strong> {tier.recurringNote}
                    </p>
                  )}
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <ButtonLink href={`/estimate?service=${slug}`} variant="primary" size="md" className="w-full">
                    <span>Select {tier.name}</span>
                    <ArrowRight className="h-4 w-4" />
                  </ButtonLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Portfolio Examples */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 gap-4">
          <div>
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-blue-700">Case Studies</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-950">Relevant Portfolio Examples</h2>
          </div>
          <ButtonLink href="/work" variant="secondary" size="md">View All Work <ArrowRight className="h-4 w-4" /></ButtonLink>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {portfolioItems.map((item) => (<PortfolioCard key={item.id} item={item} />))}
        </div>
      </section>

      {/* 9. FAQs */}
      <section className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-blue-700">FAQ</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-950">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {service.faqs.map((faq, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <h3 className="font-display text-lg font-bold text-slate-950 flex items-start gap-2.5">
                  <HelpCircle className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                  <span>{faq.question}</span>
                </h3>
                <p className="mt-2.5 text-xs text-slate-600 pl-7">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Start a Project CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-900 via-slate-950 to-indigo-950 p-8 sm:p-12 text-white shadow-xl text-center space-y-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 px-3.5 py-1.5 font-mono-code text-xs font-bold uppercase tracking-widest text-blue-300">
            <Sparkles className="h-4 w-4" /> Ready to Get Started?
          </span>
          <h2 className="font-display text-3xl font-bold sm:text-5xl">Let&apos;s Build Your Next Project Together</h2>
          <p className="max-w-2xl mx-auto text-sm text-slate-300">Configure your exact service requirements and starter tier in our interactive Scope Builder.</p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <ButtonLink href={`/estimate?service=${slug}`} variant="primary" size="lg" className="bg-white text-slate-950 hover:bg-blue-50">
              <span>Launch Scope Builder</span> <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" size="lg" className="border-slate-700 bg-slate-900 text-white hover:bg-slate-800">
              Contact Studio Team
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}


