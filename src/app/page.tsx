import Link from "next/link";
import {
  ArrowRight,
  Box,
  CheckCircle2,
  Compass,
  Cpu,
  Film,
  Globe,
  Globe2,
  Layers,
  Palette,
  Sliders,
  Sparkles,
  Target,
  Video,
  Workflow,
} from "lucide-react";
import { prisma } from "@/lib/db";
import {
  SERVICE_CATALOG,
  formatCurrency,
  formatINR,
} from "@/lib/pricing/calculator";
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

const CAPABILITIES_OVERVIEW = [
  {
    number: "01",
    title: "Website Design & Development",
    summary: "Conversion-focused marketing sites, Next.js web apps & editorial platforms.",
    icon: Globe,
  },
  {
    number: "02",
    title: "3D & Interactive Experiences",
    summary: "Real-time WebGL product configurators & spatial showcases with mobile fallbacks.",
    icon: Box,
  },
  {
    number: "03",
    title: "AI Video & Creative Production",
    summary: "Photoreal reveal films & multi-aspect commercial campaign cutdowns.",
    icon: Video,
  },
  {
    number: "04",
    title: "Branding & Digital Design",
    summary: "Cohesive visual identities, typography systems & UI component languages.",
    icon: Palette,
  },
  {
    number: "05",
    title: "AI Solutions & Automation",
    summary: "Practical AI workflows, intelligent assistants & automated operations.",
    icon: Cpu,
  },
];

const SERVICE_CARDS = [
  {
    id: "website-design",
    number: "01",
    title: "Website Design & Development",
    description:
      "Fast, responsive websites and web applications engineered for clarity, search visibility, and measurable conversion.",
    highlights: [
      "Custom UI/UX architecture & responsive Next.js builds",
      "SEO-ready semantic markup & Core Web Vitals tuning",
      "CMS, analytics & lead-capture workflow integrations",
    ],
    href: "/offerings?service=website-design",
    accentBg: "bg-blue-50 border-blue-100",
    accentText: "text-blue-700",
    badge: "Web Engineering",
    icon: Globe,
    visualType: "web" as const,
  },
  {
    id: "3d-interactive",
    number: "02",
    title: "3D & Interactive Experiences",
    description:
      "Interactive WebGL product stages, exploded engineering views, and custom configurators that bring products to life in the browser.",
    highlights: [
      "Real-time Three.js / React Three Fiber product scenes",
      "Material, finish & hotspot inspection tied to CTAs",
      "Adaptive DPR scaling with clean 2D mobile fallbacks",
    ],
    href: "/offerings?service=3d-interactive",
    accentBg: "bg-indigo-50 border-indigo-100",
    accentText: "text-indigo-700",
    badge: "Spatial & WebGL",
    icon: Box,
    visualType: "3d" as const,
  },
  {
    id: "ai-video",
    number: "03",
    title: "AI Video & Creative Production",
    description:
      "Studio-directed AI and 3D commercial films built for product launches, paid social campaigns, and brand storytelling.",
    highlights: [
      "Photoreal product reveals & narrative ad spots",
      "Multi-aspect deliverables (16:9, 9:16, 1:1) ready for ads",
      "Sound design, kinetic typography & hook variations",
    ],
    href: "/offerings?service=ai-video",
    accentBg: "bg-orange-50 border-orange-100",
    accentText: "text-orange-700",
    badge: "Cinema & Motion",
    icon: Film,
    visualType: "video" as const,
  },
  {
    id: "branding-design",
    number: "04",
    title: "Branding & Digital Design",
    description:
      "Distinctive visual identity systems and digital design languages that unify your website, product UI, and campaign assets.",
    highlights: [
      "Brand identity systems, color palettes & type hierarchy",
      "Reusable Figma & code-ready UI component libraries",
      "Art direction guidelines across web and motion media",
    ],
    href: "/offerings?service=branding-design",
    accentBg: "bg-slate-100 border-slate-200",
    accentText: "text-slate-800",
    badge: "Brand Systems",
    icon: Palette,
    visualType: "brand" as const,
  },
  {
    id: "ai-automation",
    number: "05",
    title: "AI Solutions & Automation",
    description:
      "Custom AI-powered assistants, internal workflow automation, and smart customer touchpoints tailored to your business processes.",
    highlights: [
      "Workflow automation across CRM, forms & operations",
      "Custom AI assistants grounded in your business data",
      "API integrations with clean security & guardrails",
    ],
    href: "/offerings?service=ai-automation",
    accentBg: "bg-emerald-50 border-emerald-100",
    accentText: "text-emerald-700",
    badge: "Applied AI",
    icon: Cpu,
    visualType: "ai" as const,
  },
];

const WHY_YUVANIKA = [
  {
    icon: Sparkles,
    title: "Creative & Technical Expertise",
    description:
      "Visual direction, 3D craft, modern web engineering, and applied AI delivered by one cohesive team.",
  },
  {
    icon: Layers,
    title: "Integrated Digital Capabilities",
    description:
      "Your brand identity, website, 3D assets, commercial films, and AI workflows share one consistent architecture.",
  },
  {
    icon: Target,
    title: "Business-Focused Solutions",
    description:
      "Every deliverable is structured around buyer clarity, engagement, and measurable commercial utility.",
  },
  {
    icon: Sliders,
    title: "Flexible Engagement Models",
    description:
      "Start with a focused launch tier, bundle multiple disciplines, or scope a tailored multi-phase build.",
  },
  {
    icon: Globe2,
    title: "India & International Delivery",
    description:
      "Serving ambitious teams across India and global markets with IST, GMT, EST, and PST collaboration windows.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    description:
      "Align on business objectives, audience expectations, existing assets, and technical requirements.",
  },
  {
    step: "02",
    title: "Strategise",
    description:
      "Define information architecture, creative direction, milestone scope, and technical stack boundaries.",
  },
  {
    step: "03",
    title: "Create",
    description:
      "Design and engineer web interfaces, 3D stages, AI video cuts, brand assets, and automation pipelines.",
  },
  {
    step: "04",
    title: "Refine",
    description:
      "Review staging builds through our Client Portal with structured feedback, QA, and performance tuning.",
  },
  {
    step: "05",
    title: "Deliver",
    description:
      "Deploy cleanly to production with handover documentation, final masters, and post-launch readiness.",
  },
];

const HOME_FAQS: FaqItem[] = [
  {
    question: "What services does Yuvanika Studio provide?",
    answer:
      "We offer five core capabilities: Website Design & Development, 3D & Interactive Experiences, AI Video & Creative Production, Branding & Digital Design, and AI Solutions & Automation—available individually or as integrated bundles.",
  },
  {
    question: "Do you work with clients outside India?",
    answer:
      "Yes. Yuvanika Studio serves businesses across India as well as international clients, with discovery scheduling across IST, GMT, EST, and PST and transparent USD and INR scoping.",
  },
  {
    question: "How does your Scope Builder and pricing process work?",
    answer:
      "Our Scope Builder lets you choose your services, starter tier, and timeline preferences to receive a structured delivery roadmap. After brief review, we share a custom commercial proposal tailored to your exact scope.",
  },
  {
    question: "How do clients review work and approve milestones?",
    answer:
      "Active engagements include access to our Client Portal, where stakeholders track progress, approve completed milestones, and submit structured revision notes in one place.",
  },
];

function ServiceCardVisual({
  type,
}: {
  type: "web" | "3d" | "video" | "brand" | "ai";
}) {
  if (type === "web") {
    return (
      <div
        aria-hidden="true"
        className="mb-5 rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-slate-50 p-3.5"
      >
        <div className="flex items-center gap-1.5 mb-2.5">
          <span className="h-2 w-2 rounded-full bg-slate-300" />
          <span className="h-2 w-2 rounded-full bg-slate-300" />
          <span className="h-2 w-2 rounded-full bg-blue-400" />
          <span className="ml-2 h-2 w-20 rounded-full bg-slate-200" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="col-span-2 rounded-lg bg-white border border-slate-200/80 p-2.5 space-y-1.5">
            <div className="h-2 w-16 rounded bg-blue-600/80" />
            <div className="h-2 w-full rounded bg-slate-200" />
            <div className="h-2 w-4/5 rounded bg-slate-100" />
          </div>
          <div className="rounded-lg bg-slate-950 p-2.5 flex flex-col justify-between">
            <div className="h-2 w-8 rounded bg-blue-400" />
            <div className="h-4 w-full rounded bg-white/15" />
          </div>
        </div>
      </div>
    );
  }

  if (type === "3d") {
    return (
      <div
        aria-hidden="true"
        className="mb-5 rounded-xl border border-indigo-100 bg-slate-950 p-3.5 text-white"
      >
        <div className="flex items-center justify-between text-[10px] font-mono-code text-slate-400 mb-2">
          <span>WEBGL · INTERACTIVE STAGE</span>
          <span className="text-blue-400">360°</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-white/15 bg-white/5">
            <Box className="h-7 w-7 text-blue-400" />
          </div>
          <div className="flex-1 space-y-1.5">
            <div className="flex items-center justify-between text-[10px] font-mono-code text-slate-300">
              <span>Orbit</span>
              <span>Hotspots</span>
              <span>PBR</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-3/4 rounded-full bg-blue-500" />
            </div>
            <div className="h-1.5 w-2/3 rounded-full bg-white/15" />
          </div>
        </div>
      </div>
    );
  }

  if (type === "video") {
    return (
      <div
        aria-hidden="true"
        className="mb-5 rounded-xl border border-orange-100 bg-gradient-to-br from-slate-950 to-slate-900 p-3.5 text-white"
      >
        <div className="flex items-center justify-between text-[10px] font-mono-code text-slate-400 mb-2">
          <span>16:9 · 9:16 · 1:1</span>
          <span className="text-orange-400">REC · 4K</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-16 items-center justify-center rounded-lg border border-white/15 bg-white/5">
            <Film className="h-5 w-5 text-orange-400" />
          </div>
          <div className="flex-1 space-y-2">
            <div className="flex gap-1">
              <div className="h-3 flex-1 rounded bg-orange-500/80" />
              <div className="h-3 flex-1 rounded bg-blue-500/70" />
              <div className="h-3 w-8 rounded bg-white/20" />
            </div>
            <div className="h-1.5 w-4/5 rounded bg-white/15" />
          </div>
        </div>
      </div>
    );
  }

  if (type === "brand") {
    return (
      <div
        aria-hidden="true"
        className="mb-5 rounded-xl border border-slate-200 bg-slate-50 p-3.5"
      >
        <div className="flex items-center justify-between mb-2.5">
          <span className="font-display text-sm font-bold text-slate-950">
            Aa Bb Cc
          </span>
          <div className="flex items-center gap-1.5">
            <span className="h-4 w-4 rounded-full bg-slate-950" />
            <span className="h-4 w-4 rounded-full bg-blue-600" />
            <span className="h-4 w-4 rounded-full bg-slate-300" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-md border border-slate-200 bg-white px-2 py-1.5 text-[10px] font-mono-code text-slate-600">
            Identity
          </div>
          <div className="rounded-md border border-slate-200 bg-white px-2 py-1.5 text-[10px] font-mono-code text-slate-600">
            UI Kit
          </div>
          <div className="rounded-md border border-slate-200 bg-white px-2 py-1.5 text-[10px] font-mono-code text-slate-600">
            System
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="mb-5 rounded-xl border border-emerald-100 bg-gradient-to-br from-emerald-50/70 via-white to-slate-50 p-3.5"
    >
      <div className="flex items-center justify-between text-[10px] font-mono-code text-emerald-800 mb-2.5">
        <span>WORKFLOW PIPELINE</span>
        <span>AUTO</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="rounded-lg border border-emerald-200 bg-white px-2.5 py-1.5 text-[10px] font-mono-code font-semibold text-slate-800">
          Trigger
        </span>
        <span className="h-px flex-1 bg-emerald-300" />
        <span className="rounded-lg bg-slate-950 px-2.5 py-1.5 text-[10px] font-mono-code font-semibold text-white">
          AI Agent
        </span>
        <span className="h-px flex-1 bg-emerald-300" />
        <span className="rounded-lg border border-emerald-200 bg-emerald-600 px-2.5 py-1.5 text-[10px] font-mono-code font-semibold text-white">
          Action
        </span>
      </div>
    </div>
  );
}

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

  const indicativePricing = [
    {
      name: "Website Design & Development",
      catalog: SERVICE_CATALOG.WEB_2D,
      href: "/offerings?service=website-design",
      scopeSummary: "Responsive pages, UI architecture, SEO setup & launch QA",
    },
    {
      name: "3D & Interactive Experiences",
      catalog: SERVICE_CATALOG.WEB_3D,
      href: "/offerings?service=3d-interactive",
      scopeSummary: "Custom WebGL hero, interactive controls & mobile 2D fallback",
    },
    {
      name: "AI Video & Creative Production",
      catalog: SERVICE_CATALOG.AD_VIDEO,
      href: "/offerings?service=ai-video",
      scopeSummary: "Photoreal reveal spot, multi-aspect cuts & kinetic captions",
    },
  ];

  return (
    <div>
      {/* Section 1 – Hero */}
      <StudioShowreelSection />

      {/* Section 2 – Capabilities */}
      <section className="border-b border-slate-200 bg-[#F8FAFC]">
        <div className="agency-container agency-section space-y-10">
          <SectionHeading
            eyebrow="Capabilities"
            title="A Creative, Digital & Technology Agency Built for Modern Brands"
            description="Serving businesses across India and international markets, Yuvanika Studio brings design, web engineering, interactive 3D, AI video production, and intelligent automation together under one roof."
            action={
              <ButtonLink href="/about" variant="secondary" size="md">
                About Yuvanika Studio
              </ButtonLink>
            }
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CAPABILITIES_OVERVIEW.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.number}
                  className="sleek-card rounded-2xl p-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code text-xs font-bold text-blue-600">
                      {cap.number}
                    </span>
                    <Icon className="h-4 w-4 text-slate-700" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-950">
                      {cap.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {cap.summary}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3 – Services (5 Visually Distinctive Cards) */}
      <section id="services" className="bg-white border-b border-slate-200">
        <div className="agency-container agency-section space-y-10">
          <SectionHeading
            eyebrow="Our Services"
            title="Five Specialized Disciplines. One Integrated Partner."
            description="Choose a focused service track or combine capabilities into a unified digital launch."
            action={
              <Link
                href="/offerings"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-900"
              >
                <span>Compare All Tiers &amp; Boundaries</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_CARDS.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.id}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                >
                  <div>
                    <ServiceCardVisual type={service.visualType} />

                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono-code text-[11px] font-semibold uppercase tracking-wider ${service.accentBg} ${service.accentText}`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        {service.badge}
                      </span>
                      <span className="font-mono-code text-xs font-semibold text-slate-400">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-slate-950 group-hover:text-blue-700 transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <ButtonLink
                      href={service.href}
                      variant="dark"
                      size="sm"
                      className="w-full rounded-xl"
                    >
                      <span>View Details</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4 – Featured Work (Actual Portfolio Items Only) */}
      <section className="bg-[#F8FAFC] border-b border-slate-200">
        <div className="agency-container agency-section space-y-10">
          <SectionHeading
            eyebrow="Featured Work"
            title="Selected Portfolio & Interactive Demos"
            description="Explore live interactive builds and commercial productions directly from our studio catalog."
            action={
              <ButtonLink href="/work" variant="secondary" size="md">
                <span>View All Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            }
          />

          {featuredItems.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:items-stretch">
              {featuredItems.map((item) => (
                <PortfolioCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="sleek-card rounded-2xl p-8 text-center">
              <p className="text-sm text-slate-600">
                Explore our interactive 3D, 2D web, and video showcases on the
                Our Work page.
              </p>
              <div className="mt-4">
                <ButtonLink href="/work" variant="primary" size="md">
                  Open Work &amp; Showreel
                </ButtonLink>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Section 5 – Why Yuvanika */}
      <section className="bg-white border-b border-slate-200">
        <div className="agency-container agency-section space-y-10">
          <SectionHeading
            eyebrow="Why Yuvanika"
            title="Built for Clarity, Craft, and Reliable Execution"
            description="What sets our studio apart for growing brands in India and worldwide."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {WHY_YUVANIKA.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="sleek-card rounded-2xl p-5 flex flex-col gap-3"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-base font-bold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6 – Our Process */}
      <section className="bg-[#F8FAFC] border-b border-slate-200">
        <div className="agency-container agency-section space-y-10">
          <SectionHeading
            eyebrow="Our Process"
            title="Discover → Strategise → Create → Refine → Deliver"
            description="A transparent five-stage delivery rhythm from initial discovery to production launch."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((phase, idx) => (
              <div
                key={phase.step}
                className="relative sleek-card rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-950 font-mono-code text-xs font-bold text-white">
                    {phase.step}
                  </span>
                  {idx < PROCESS_STEPS.length - 1 ? (
                    <ArrowRight
                      className="hidden lg:block h-4 w-4 text-slate-400"
                      aria-hidden="true"
                    />
                  ) : (
                    <Compass
                      className="h-4 w-4 text-blue-600"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-950">
                    {phase.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {phase.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7 – Pricing Preview */}
      <section className="bg-white border-b border-slate-200">
        <div className="agency-container agency-section space-y-10">
          <SectionHeading
            eyebrow="Pricing Preview"
            title="Indicative Starting Investment by Discipline"
            description="Transparent starting baselines in INR and USD for core launch tiers—tailored after reviewing your exact project brief."
            action={
              <Link
                href="/offerings"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-900"
              >
                <span>View Detailed Service Pricing &amp; Tiers</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="grid gap-6 md:grid-cols-3">
            {indicativePricing.map((item) => (
              <div
                key={item.name}
                className="sleek-card rounded-2xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                    Starting From · ~{item.catalog.baseWeeks} Weeks
                  </span>
                  <h3 className="font-display text-xl font-bold text-slate-950">
                    {item.name}
                  </h3>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                    <p className="font-display text-2xl font-bold text-slate-950">
                      {formatINR(item.catalog.baseMin)}{" "}
                      <span className="text-sm font-medium text-slate-500">
                        / {formatCurrency(item.catalog.baseMin)}
                      </span>
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500">
                      Indicative entry tier baseline
                    </p>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600">
                    {item.scopeSummary}
                  </p>
                </div>

                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900"
                >
                  <span>Inspect Tier Scope</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <Workflow
                className="mt-0.5 h-5 w-5 text-blue-600 shrink-0"
                aria-hidden="true"
              />
              <p className="text-xs sm:text-sm text-slate-700">
                <strong className="text-slate-950">
                  Branding &amp; Digital Design
                </strong>{" "}
                and{" "}
                <strong className="text-slate-950">
                  AI Solutions &amp; Automation
                </strong>{" "}
                are scoped per brand architecture and integration complexity.
              </p>
            </div>
            <ButtonLink
              href="/estimate"
              variant="secondary"
              size="sm"
              className="shrink-0"
            >
              Configure Your Scope →
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Section 8 – FAQs */}
      <section className="bg-[#F8FAFC] border-b border-slate-200">
        <div className="agency-container agency-section space-y-8">
          <SectionHeading
            eyebrow="FAQs"
            title="Questions Clients Often Ask"
            description="Clear answers on collaboration, scoping, timelines, and project tracking."
          />
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>

      {/* Section 9 – Final CTA */}
      <section className="bg-white">
        <div className="agency-container agency-section">
          <CtaBanner
            eyebrow="Start With Yuvanika Studio"
            title="Have a Project in Mind?"
            description="Let's turn your ideas into meaningful digital experiences."
            primaryCta={{ label: "Start Your Project", href: "/estimate" }}
            secondaryCta={{ label: "Explore Our Services", href: "/offerings" }}
          />
        </div>
      </section>
    </div>
  );
}
