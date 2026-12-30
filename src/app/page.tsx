import Link from "next/link";
import {
  ArrowRight,
  Box,
  CheckCircle2,
  Compass,
  Cpu,
  Film,
  Globe,
  Layers,
  Palette,
  Sparkles,
  Target,
  Video,
  Workflow,
} from "lucide-react";
import { prisma } from "@/lib/db";
import { StudioShowreelSection } from "@/components/commercial/StudioShowreelSection";
import { PortfolioCard } from "@/components/commercial/PortfolioCard";
import {
  ButtonLink,
  CtaBanner,
  FaqAccordion,
  SectionHeading,
  type FaqItem,
} from "@/components/ui";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Yuvanika Studio — We Make Brands Impossible to Ignore",
  description:
    "We bring creativity, digital experiences and intelligent technology together to help ambitious businesses stand out, connect with audiences and grow.",
  openGraph: {
    title: "Yuvanika Studio — We Make Brands Impossible to Ignore",
    description:
      "Creative, Digital and Technology agency specializing in 3D WebGL web platforms, AI ad film production, brand identity systems, and intelligent workflow automation.",
    type: "website",
  },
};

const BUSINESS_DIVISIONS_HOMEPAGE = [
  {
    id: "creative",
    division: "Yuvanika Creative",
    badge: "Creative Studio",
    tagline: "Branding, visual identity, creative campaigns, content & video production.",
    description:
      "We design authoritative brand systems and cinematic commercial content that establish immediate distinction and forge deep emotional connections with target audiences.",
    highlights: [
      "Brand identity systems & design languages",
      "Photoreal 3D & AI commercial ad production",
      "Campaign strategy & kinetic visual storytelling",
    ],
    href: "/offerings?service=branding-design",
    accentBg: "bg-fuchsia-50 border-fuchsia-100 text-fuchsia-700",
    icon: Palette,
  },
  {
    id: "digital",
    division: "Yuvanika Digital",
    badge: "Digital Engineering",
    tagline: "High-performance 3D WebGL experiences, Next.js web platforms & e-commerce.",
    description:
      "We engineer lightning-fast digital flagship platforms and immersive 3D WebGL product stages designed for exceptional performance, engagement, and conversion.",
    highlights: [
      "Next.js web platforms & conversion architecture",
      "Interactive 3D WebGL product configurators",
      "Core Web Vitals tuning & responsive design",
    ],
    href: "/offerings?service=3d-interactive",
    accentBg: "bg-blue-50 border-blue-100 text-blue-700",
    icon: Globe,
  },
  {
    id: "intelligence",
    division: "Yuvanika Intelligence",
    badge: "Applied AI & Automation",
    tagline: "Custom AI workflows, voice/chat agents & intelligent operational automation.",
    description:
      "We build and deploy pragmatic artificial intelligence systems, custom AI assistants, and automated workflows that streamline operations and accelerate growth.",
    highlights: [
      "Custom AI assistants & conversational agents",
      "Intelligent operational workflow automation",
      "Secure API integrations & business intelligence",
    ],
    href: "/offerings?service=ai-automation",
    accentBg: "bg-emerald-50 border-emerald-100 text-emerald-700",
    icon: Cpu,
  },
];

const WHY_YUVANIKA = [
  {
    icon: Sparkles,
    title: "Creative Thinking & Technical Execution",
    description: "A rare hybrid of world-class design craft and rigorous engineering expertise under one roof.",
  },
  {
    icon: Layers,
    title: "Strategy-Led Approach",
    description: "Every pixel and workflow is grounded in brand clarity, positioning, and measurable business impact.",
  },
  {
    icon: Target,
    title: "Modern Technology & AI Capabilities",
    description: "Leveraging cutting-edge Next.js architecture, Three.js spatial stages, and applied AI systems.",
  },
  {
    icon: Workflow,
    title: "Meaningful Business Outcomes",
    description: "Focused on turning attention into customer engagement, loyalty, and undeniable commercial growth.",
  },
];

const PROCESS_STEPS = [
  { step: "01", title: "Discover", description: "Understand the business, audience, objectives, and existing digital assets." },
  { step: "02", title: "Strategise", description: "Define the creative direction, technical approach, and milestone scope." },
  { step: "03", title: "Create", description: "Design, build, and bring the brand experience to life with precision craft." },
  { step: "04", title: "Deliver", description: "Launch, refine, and support the outcome with thorough handovers and portal review." },
];

const HOME_FAQS = [
  { question: "What makes Yuvanika Studio different?", answer: "We combine three specialized divisions—Creative, Digital, and Intelligence—for end-to-end execution." },
  { question: "Do you work with international clients?", answer: "Yes, serving global markets across IST, GMT, EST, and PST." },
  { question: "How do we get started?", answer: "Use our Scope Builder to configure your exact services and tiers instantly." },
  { question: "How do active clients track progress?", answer: "Clients receive dedicated access to our Client Portal for milestones and revisions." },
];

export default async function HomePage() {
  let featuredItems = await prisma.portfolioItem.findMany({
    where: { featured: true },
    orderBy: { createdAt: "desc" },
    take: 3,
  });

  if (featuredItems.length === 0) {
    featuredItems = await prisma.portfolioItem.findMany({
      orderBy: { createdAt: "desc" },
      take: 3,
    });
  }

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-16 sm:py-20 lg:py-24">
        <div className="agency-container space-y-12">
          <div className="mx-auto max-w-4xl text-center space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-1.5 shadow-xs">
              <Sparkles className="h-4 w-4 text-[var(--brand-accent)]" />
              <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-primary)]">
                Yuvanika Studio · Creative · Digital · Intelligence
              </span>
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-7xl leading-[1.08]">
              Make Your Brand <span className="text-[var(--brand-accent)] underline decoration-[var(--brand-accent)]/40 underline-offset-8">Impossible to Ignore</span>.
            </h1>

            <p className="mx-auto max-w-2xl text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              We bring creativity, digital experiences and intelligent technology together to help ambitious businesses stand out, connect with audiences and grow.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <ButtonLink href="/estimate" variant="primary" size="lg" className="w-full sm:w-auto">
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/offerings" variant="secondary" size="lg" className="w-full sm:w-auto">
                <span>Explore Our Services</span>
              </ButtonLink>
            </div>
          </div>

          {/* Premium Visual / Showreel Area */}
          <div className="mt-8">
            <StudioShowreelSection />
          </div>
        </div>
      </section>

      {/* 2. Brand Positioning Section */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] py-16 sm:py-20">
        <div className="agency-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[var(--brand-accent)]">
                Studio Positioning
              </span>
              <h2 className="font-display text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl lg:text-5xl leading-tight">
                Creativity with Purpose. Technology with Intelligence.
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                Modern brands cannot rely on surface aesthetics alone, nor can they succeed with purely technical execution. Yuvanika Studio bridges the gap between emotive design craft and high-performance engineering.
              </p>
            </div>
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sleek-card rounded-2xl p-6 space-y-3">
                <span className="font-mono-code text-xs font-bold text-[var(--brand-accent)]">01 / Craft</span>
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">Cinematic &amp; Visual Distinction</h3>
                <p className="text-xs text-[var(--text-secondary)]">Ad films, 3D worlds, and design systems that capture immediate attention.</p>
              </div>
              <div className="sleek-card rounded-2xl p-6 space-y-3">
                <span className="font-mono-code text-xs font-bold text-[var(--brand-accent)]">02 / System</span>
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">Scalable Engineering</h3>
                <p className="text-xs text-[var(--text-secondary)]">Lightning-fast Next.js platforms and robust AI workflows built for growth.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three Business Divisions */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-16 sm:py-20">
        <div className="agency-container space-y-12">
          <SectionHeading
            eyebrow="Our Divisions"
            title="Three Specialized Divisions. One Unified Studio."
            description="Explore our core practices tailored to elevate every dimension of your brand."
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {BUSINESS_DIVISIONS_HOMEPAGE.map((div) => {
              const Icon = div.icon;
              return (
                <article
                  key={div.id}
                  className="sleek-card group rounded-3xl p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-3 py-1 font-mono-code text-xs font-semibold text-[var(--text-primary)] bg-[var(--bg-subtle)]">
                        <Icon className="h-4 w-4 text-[var(--brand-accent)]" aria-hidden="true" />
                        {div.badge}
                      </span>
                      <span className="font-mono-code text-xs text-[var(--text-muted)]">Division</span>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] group-hover:text-[var(--brand-accent)] transition-colors">
                        {div.division}
                      </h3>
                      <p className="mt-2 text-xs font-mono-code font-medium text-[var(--brand-accent)]">
                        {div.tagline}
                      </p>
                      <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                        {div.description}
                      </p>
                    </div>

                    <ul className="space-y-2.5 pt-4 border-t border-[var(--border-subtle)] text-xs text-[var(--text-primary)]">
                      {div.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-[var(--brand-accent)] shrink-0" aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4 border-t border-[var(--border-subtle)]">
                    <ButtonLink href={div.href} variant="dark" size="sm" className="w-full">
                      <span>Explore Division Tiers</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Featured Work */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] py-16 sm:py-20">
        <div className="agency-container space-y-10">
          <SectionHeading
            eyebrow="Selected Work"
            title="Featured Projects &amp; Interactive Demos"
            description="Explore live WebGL experiences, brand revamps, and commercial films from our portfolio."
            action={
              <ButtonLink href="/work" variant="secondary" size="md">
                <span>View All Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            }
          />

          {featuredItems.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {featuredItems.map((item) => (
                <PortfolioCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="sleek-card rounded-2xl p-8 text-center">
              <p className="text-sm text-[var(--text-secondary)]">
                Explore our interactive 3D, web engineering, and ad video showcases on our work page.
              </p>
              <div className="mt-4">
                <ButtonLink href="/work" variant="primary" size="md">
                  Browse Portfolio
                </ButtonLink>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. Why Yuvanika Studio */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-16 sm:py-20">
        <div className="agency-container space-y-12">
          <SectionHeading
            eyebrow="Why Yuvanika Studio"
            title="Built for Clarity, Craft, and Results"
            description="What sets our studio apart for ambitious brands across India and global markets."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_YUVANIKA.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="sleek-card rounded-2xl p-6 space-y-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--brand-accent)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Our Process */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] py-16 sm:py-20">
        <div className="agency-container space-y-12">
          <SectionHeading
            eyebrow="Our Process"
            title="Discover → Strategise → Create → Deliver"
            description="A transparent four-stage delivery rhythm from initial brief to production launch."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step, idx) => (
              <div key={step.step} className="sleek-card relative rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--text-primary)] font-mono-code text-xs font-bold text-[var(--bg-canvas)]">
                    {step.step}
                  </span>
                  {idx < PROCESS_STEPS.length - 1 && (
                    <ArrowRight className="hidden lg:block h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-16 sm:py-20">
        <div className="agency-container space-y-10">
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently Asked Questions"
            description="Clear answers about our studio engagements, capabilities, and client collaboration."
          />
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>

      {/* 7. Final Conversion Section */}
      <section className="bg-[var(--bg-subtle)] py-16 sm:py-24">
        <div className="agency-container">
          <CtaBanner
            eyebrow="Let's Collaborate"
            title="Have an idea worth making impossible to ignore?"
            description="Let's turn your next big idea into something people remember."
            primaryCta={{ label: "Start a Project", href: "/estimate" }}
            secondaryCta={{ label: "Explore Our Services", href: "/offerings" }}
          />
        </div>
      </section>
    </div>
  );
}
