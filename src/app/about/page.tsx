import type { Metadata } from "next";
import { ArrowRight, Globe, Cpu, Palette, ShieldCheck } from "lucide-react";
import {
  Breadcrumbs,
  ButtonLink,
  CtaBanner,
  FaqAccordion,
  SectionHeading,
  type FaqItem,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "About Us — Yuvanika Studio",
  description:
    "We bring creative thinking, digital craftsmanship and intelligent technology together to help businesses build stronger brands and better experiences.",
  openGraph: {
    title: "About Us — Yuvanika Studio",
    description:
      "Different Thinking. Meaningful Experiences. Uniting Yuvanika Creative, Yuvanika Digital, and Yuvanika Intelligence under one studio.",
    type: "website",
  },
};

const DIVISIONS = [
  {
    badge: "Division 01",
    title: "Yuvanika Creative",
    subtitle: "Cinematic motion design, AI ad production, brand identity systems, and visual storytelling.",
    description: "We craft distinctive brand visual languages, photoreal product reveal films, and multi-aspect ad suites designed to make brands impossible to ignore.",
    href: "/services/creative",
    icon: <Palette className="h-6 w-6 text-blue-600" />,
    capabilities: ["Brand Identity Systems", "Cinematic Motion Design", "AI Commercial Production", "Visual Storytelling"],
  },
  {
    badge: "Division 02",
    title: "Yuvanika Digital",
    subtitle: "High-performance 3D WebGL experiences, Next.js web platforms, and e-commerce engineering.",
    description: "We engineer lightning-fast digital flagships and interactive 3D WebGL product configurators that balance breathtaking aesthetics with sub-second performance.",
    href: "/services/digital",
    icon: <Globe className="h-6 w-6 text-blue-600" />,
    capabilities: ["3D WebGL Experiences", "Next.js Web Platforms", "E-Commerce Engineering", "Spatial Product Stages"],
  },
  {
    badge: "Division 03",
    title: "Yuvanika Intelligence",
    subtitle: "Custom AI workflows, voice/chat agents, and intelligent operational automation.",
    description: "We integrate practical artificial intelligence into your digital stack—deploying RAG knowledge assistants, automated CRM routing, and custom LLM pipelines.",
    href: "/services/intelligence",
    icon: <Cpu className="h-6 w-6 text-blue-600" />,
    capabilities: ["Custom AI Workflows", "Voice & Chat Agents", "Intelligent Automation", "RAG Knowledge Systems"],
  },
];

const PHILOSOPHY_POINTS = [
  {
    number: "01",
    title: "Ideas should solve meaningful problems.",
    description: "Great design and technology must serve a clear commercial purpose and address genuine user friction.",
  },
  {
    number: "02",
    title: "Design should have purpose.",
    description: "Aesthetic decisions are rooted in brand positioning, readability, and emotional resonance rather than superficial trends.",
  },
  {
    number: "03",
    title: "Technology should make experiences better.",
    description: "WebGL, Next.js, and AI are deployed to enhance interactivity, speed, and usability without compromising accessibility.",
  },
  {
    number: "04",
    title: "Innovation should be practical.",
    description: "We focus on production-ready AI and 3D implementations that deliver measurable outcomes for businesses today.",
  },
  {
    number: "05",
    title: "Execution matters as much as ideas.",
    description: "Breathtaking concepts require rigorous engineering, pixel-perfect UI implementation, and flawless delivery.",
  },
];

const WORK_STEPS = [
  {
    step: "01",
    title: "Discover",
    description: "Understand the business, audience and objectives through structured intake and discovery sessions.",
  },
  {
    step: "02",
    title: "Strategise",
    description: "Define the strategic direction, technical architecture, and aesthetic solution tailored to your goals.",
  },
  {
    step: "03",
    title: "Create",
    description: "Design, build, and bring the idea to life through iterative sprints and rigorous quality checks.",
  },
  {
    step: "04",
    title: "Deliver",
    description: "Launch, refine, and support the outcome with ongoing milestone reviews and client portal collaboration.",
  },
];

const DIFFERENTIATORS = [
  {
    title: "Creative & Technical Capabilities Under One Studio",
    description: "No friction between brand designers, 3D artists, and web engineers. Everything is orchestrated in-house.",
  },
  {
    title: "Strategy-Led Thinking",
    description: "Every engagement begins with clear commercial objectives and precise scope alignment.",
  },
  {
    title: "Modern Digital Technologies",
    description: "Built on Next.js 16, React 19, Three.js, and TypeScript for absolute reliability and performance.",
  },
  {
    title: "Practical AI & Automation Capabilities",
    description: "Real-world AI integrations that automate workflows and elevate customer engagement.",
  },
  {
    title: "Focus on Useful Business Outcomes",
    description: "Delivering digital products and brand assets that drive conversions, engagement, and growth.",
  },
];

const ABOUT_FAQS: FaqItem[] = [
  {
    question: "Where is Yuvanika Studio located?",
    answer: "Our studio headquarters are in Bengaluru, India, partnering with clients across India and international markets including the US, UK, UAE, and Singapore.",
  },
  {
    question: "Can clients engage individual studio divisions?",
    answer: "Yes. While our strength lies in multidisciplinary execution, clients can engage Yuvanika Creative, Yuvanika Digital, or Yuvanika Intelligence independently based on immediate project needs.",
  },
  {
    question: "How are projects estimated and initiated?",
    answer: "You can explore transparent pricing through our Scope Builder or submit a direct brief on our contact page to receive a detailed proposal within 24 hours.",
  },
];


export default function AboutPage() {
  return (
    <div className="agency-container agency-section space-y-16">
      <div className="space-y-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />
        <SectionHeading
          as="h1"
          eyebrow="About Yuvanika Studio"
          title="Creative Craft, Digital Engineering & Applied AI Under One Roof"
          description="Yuvanika Studio is a full-service Creative, Digital and Technology agency serving customers in India and internationally—uniting brand design, modern web platforms, interactive 3D, AI video production, and intelligent automation."
        />
      </div>

      {/* Vision & Mission */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs space-y-4">
          <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-blue-700">Our Vision</span>
          <h2 className="font-display text-2xl font-bold text-slate-950">Bridging Aesthetic Artistry &amp; High-Performance Engineering</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            To establish a new standard for digital experiences where world-class 3D visuals and brand design are seamlessly paired with lightning-fast web architecture and applied AI workflows—delivering undeniable commercial clarity.
          </p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs space-y-4">
          <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-blue-700">Our Mission</span>
          <h2 className="font-display text-2xl font-bold text-slate-950">Uncompromising Execution &amp; Transparent Partnerships</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            To empower modern businesses with transparent pricing, structured deliverable milestones, and end-to-end execution that eliminates vendor friction and accelerates time-to-market.
          </p>
        </div>
      </section>

      {/* Capabilities / Divisions */}
      <section className="space-y-10">
        <div className="max-w-2xl">
          <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-blue-600">
            Specialized Disciplines
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            Our Three Business Divisions
          </h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            How our three specialized disciplines complement each other to form complete digital ecosystems.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {DIVISIONS.map((div) => (
            <div
              key={div.title}
              className="sleek-card rounded-3xl p-8 flex flex-col justify-between gap-8 border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-all hover:border-blue-500/50"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 border border-blue-100 dark:border-blue-900">
                    {div.icon}
                  </span>
                  <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-blue-600">
                    {div.badge}
                  </span>
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                    {div.title}
                  </h3>
                  <p className="text-xs font-semibold text-blue-600">{div.subtitle}</p>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {div.description}
                  </p>
                </div>
                <div className="pt-2 space-y-1.5 border-t border-[var(--border-subtle)]">
                  <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Key Deliverables
                  </p>
                  <ul className="space-y-1">
                    {div.capabilities.map((cap) => (
                      <li key={cap} className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border-subtle)]">
                <ButtonLink href={div.href} variant="dark" size="sm" className="w-full">
                  <span>Explore {div.title}</span>
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="space-y-10">
        <div className="max-w-2xl">
          <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-blue-600">
            Guiding Principles
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            Our Philosophy
          </h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Core beliefs that guide every line of code, pixel of design, and architectural decision we make.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PHILOSOPHY_POINTS.map((point) => (
            <div
              key={point.number}
              className="sleek-card rounded-2xl p-6 space-y-4 border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
            >
              <span className="font-mono-code text-sm font-bold text-blue-600">{point.number}</span>
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                {point.title}
              </h3>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How We Work */}
      <section className="rounded-3xl border border-[var(--border-subtle)] bg-slate-900 p-8 sm:p-12 text-white space-y-10">
        <div className="max-w-2xl">
          <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-blue-400">
            Studio Process
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            How We Work
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            A structured, transparent four-stage process designed for predictability and excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {WORK_STEPS.map((w) => (
            <div key={w.step} className="rounded-2xl border border-slate-800 bg-slate-950 p-6 space-y-3">
              <span className="font-mono-code text-xs font-bold text-blue-400">Stage {w.step}</span>
              <h3 className="font-display text-xl font-bold text-white">{w.title}</h3>
              <p className="text-xs leading-relaxed text-slate-400">{w.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Yuvanika Studio */}
      <section className="space-y-10">
        <div className="max-w-2xl">
          <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-blue-600">
            Differentiators
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            Why Yuvanika Studio
          </h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Genuine advantages that set our studio apart in creative technology.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {DIFFERENTIATORS.map((item) => (
            <div
              key={item.title}
              className="sleek-card rounded-2xl p-6 border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex items-start gap-4"
            >
              <ShieldCheck className="h-6 w-6 text-blue-600 shrink-0 mt-1" />
              <div className="space-y-1">
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Studio FAQs */}
      <section className="space-y-6">
        <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">Frequently Asked Questions</h2>
        <FaqAccordion items={ABOUT_FAQS} />
      </section>

      {/* Final CTA */}
      <CtaBanner
        eyebrow="Start a Project"
        title="Let's create something that matters."
        description="Configure your project scope or speak directly with our team to explore your next launch."
        primaryCta={{ label: "Start a Project", href: "/estimate" }}
        secondaryCta={{ label: "Contact Us", href: "/contact" }}
      />
    </div>
  );
}


