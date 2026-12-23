import type { Metadata } from "next";
import { Box, Cpu, Globe, Palette, ShieldCheck, Video } from "lucide-react";
import {
  Breadcrumbs,
  CtaBanner,
  FaqAccordion,
  SectionHeading,
  ServiceCard,
  type FaqItem,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "About Us — Yuvanika Studio",
  description:
    "Yuvanika Studio is a Creative, Digital and Technology agency serving clients in India and internationally across web engineering, 3D, AI video, branding, and AI automation.",
};

const PILLARS = [
  {
    badge: "01 · Engineering",
    title: "Website Design & Development",
    description:
      "Fast, responsive web platforms engineered with clean UX, accessibility, and conversion clarity.",
    href: "/services/website-design",
    icon: <Globe className="h-5 w-5 text-blue-600" />,
  },
  {
    badge: "02 · Spatial Web",
    title: "3D & Interactive Experiences",
    description:
      "Real-time WebGL stages, product configurators, and interactive storytelling built with adaptive performance.",
    href: "/services/3d-interactive",
    icon: <Box className="h-5 w-5 text-blue-600" />,
  },
  {
    badge: "03 · Creative Film",
    title: "AI Video & Creative Production",
    description:
      "Photoreal product reveal films and multi-aspect ad suites designed for launch campaigns and social channels.",
    href: "/services/ai-video",
    icon: <Video className="h-5 w-5 text-blue-600" />,
  },
  {
    badge: "04 · Identity",
    title: "Branding & Digital Design",
    description:
      "Cohesive visual systems, typography, and digital design languages tailored for modern product teams.",
    href: "/services/branding-design",
    icon: <Palette className="h-5 w-5 text-blue-600" />,
  },
  {
    badge: "05 · Intelligence",
    title: "AI Solutions & Automation",
    description:
      "Practical AI workflows, intelligent assistants, and automated operations connected to your digital stack.",
    href: "/services/ai-automation",
    icon: <Cpu className="h-5 w-5 text-blue-600" />,
  },
];

const STUDIO_FAQS: FaqItem[] = [
  {
    question: "Where does Yuvanika Studio work with clients?",
    answer:
      "We partner with founders, marketing teams, and enterprises across India and internationally—supporting IST, GMT, EST, and PST collaboration windows.",
  },
  {
    question: "How are engagements scoped and priced?",
    answer:
      "Every engagement begins with structured starter tiers and transparent deliverable boundaries in our Scope Builder, followed by a tailored commercial proposal aligned to your goals.",
  },
  {
    question: "How do clients track milestones during delivery?",
    answer:
      "Active client projects include access to our Client Portal to review deliverables, approve production milestones, and submit structured revision notes.",
  },
];
const INDUSTRIES = [
  { name: "Luxury & Fine Retail", tag: "Jewelry · Couture · Horology", desc: "Champagne-gold shaders, 360° gem inspection, and bespoke reservation funnels." },
  { name: "SaaS & AI Platforms", tag: "B2B Software · FinTech · Cloud", desc: "Kinetic telemetry topology, interactive ROI calculators, and demo booking flows." },
  { name: "Real Estate & Architecture", tag: "Towers · Penthouses · Developments", desc: "Interactive 3D massing, sun-angle study sliders, and floorplate matrices." },
  { name: "Tech & Hardware", tag: "Audio · Robotics · Devices", desc: "Exploded-view 3D motion ad campaigns and sub-second global edge performance." },
  { name: "Food & Beverage", tag: "D2C Brands · Functional Beverages", desc: "High-energy liquid motion ads synchronized with color-matched tasting box builders." },
];

const WHY_CHOOSE = [
  {
    title: "Unified End-to-End Execution",
    description: "Brand identity, 3D spatial web, video production, engineering, and AI automation delivered under one cohesive studio workflow.",
  },
  {
    title: "Transparent Pricing & Scope Builder",
    description: "No hidden retainers or vague estimates. Configure exact starter tiers, bundle discounts, and milestones instantly.",
  },
  {
    title: "Multi-Region Collaboration",
    description: "Serving clients across India and internationally with synchronized communication windows spanning IST, GMT, EST, and PST.",
  },
  {
    title: "Client Production Portal",
    description: "Real-time project tracking, milestone approvals, and direct revision note submission through our secure portal.",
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

      {/* Capabilities */}
      <section className="space-y-8">
        <SectionHeading
          eyebrow="Five Core Disciplines"
          title="Built for End-to-End Digital Execution"
          description="Instead of splitting strategy, 3D visuals, web engineering, and AI workflows across disconnected vendors, our team delivers one cohesive system."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((pillar) => (
            <ServiceCard
              key={pillar.title}
              badge={pillar.badge}
              title={pillar.title}
              description={pillar.description}
              icon={pillar.icon}
              href={pillar.href}
              ctaLabel="View Scope & Tiers"
            />
          ))}
        </div>
      </section>

      {/* Delivery Approach */}
      <section className="rounded-3xl border border-slate-200 bg-slate-900 p-8 sm:p-12 text-white space-y-8">
        <div className="max-w-2xl">
          <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-blue-400">Our Delivery Approach</span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white">Structured, Transparent &amp; Client-Centric</h2>
          <p className="mt-3 text-sm text-slate-300">Every project follows a predictable lifecycle from scope estimation to live portal handover.</p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 space-y-3">
            <span className="font-mono-code text-xs font-bold text-blue-400">Step 01</span>
            <h3 className="font-display text-lg font-bold text-white">Interactive Scope Builder</h3>
            <p className="text-xs text-slate-400">Configure your exact tier, add-ons, and bundle discounts instantly with transparent INR baselines.</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 space-y-3">
            <span className="font-mono-code text-xs font-bold text-blue-400">Step 02</span>
            <h3 className="font-display text-lg font-bold text-white">Rigorous Execution</h3>
            <p className="text-xs text-slate-400">Agile sprints combining design, 3D WebGL optimization, video rendering, and clean code architecture.</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 space-y-3">
            <span className="font-mono-code text-xs font-bold text-blue-400">Step 03</span>
            <h3 className="font-display text-lg font-bold text-white">Client Portal &amp; Handover</h3>
            <p className="text-xs text-slate-400">Review milestones, approve deliverables, and submit revision notes in real time through our dedicated portal.</p>
          </div>
        </div>
      </section>
      {/* Industries Served */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-blue-700">Sectors &amp; Domains</span>
          <h2 className="mt-2 font-display text-3xl font-bold text-slate-950">Industries We Serve</h2>
          <p className="mt-2 text-sm text-slate-600">Tailored aesthetic presets and commercial workflows calibrated for high-impact sectors.</p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind) => (
            <div key={ind.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-2">
              <span className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-blue-600">{ind.tag}</span>
              <h3 className="font-display text-xl font-bold text-slate-950">{ind.name}</h3>
              <p className="text-xs text-slate-600">{ind.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Yuvanika */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-blue-700">Differentiators</span>
          <h2 className="mt-2 font-display text-3xl font-bold text-slate-950">Why Choose Yuvanika Studio</h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {WHY_CHOOSE.map((item) => (
            <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex items-start gap-4">
              <ShieldCheck className="h-6 w-6 text-blue-600 shrink-0 mt-1" />
              <div>
                <h3 className="font-display text-lg font-bold text-slate-950">{item.title}</h3>
                <p className="mt-1 text-xs text-slate-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}


