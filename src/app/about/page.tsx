import type { Metadata } from "next";
import { Box, Cpu, Globe, Palette, Video } from "lucide-react";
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
    href: "/offerings?service=website-design",
    icon: <Globe className="h-5 w-5 text-blue-600" />,
  },
  {
    badge: "02 · Spatial Web",
    title: "3D & Interactive Experiences",
    description:
      "Real-time WebGL stages, product configurators, and interactive storytelling built with adaptive performance.",
    href: "/offerings?service=3d-interactive",
    icon: <Box className="h-5 w-5 text-blue-600" />,
  },
  {
    badge: "03 · Creative Film",
    title: "AI Video & Creative Production",
    description:
      "Photoreal product reveal films and multi-aspect ad suites designed for launch campaigns and social channels.",
    href: "/offerings?service=ai-video",
    icon: <Video className="h-5 w-5 text-blue-600" />,
  },
  {
    badge: "04 · Identity",
    title: "Branding & Digital Design",
    description:
      "Cohesive visual systems, typography, and digital design languages tailored for modern product teams.",
    href: "/offerings?service=branding-design",
    icon: <Palette className="h-5 w-5 text-blue-600" />,
  },
  {
    badge: "05 · Intelligence",
    title: "AI Solutions & Automation",
    description:
      "Practical AI workflows, intelligent assistants, and automated operations connected to your digital stack.",
    href: "/offerings?service=ai-automation",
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

      <section className="space-y-6">
        <SectionHeading
          eyebrow="Common Questions"
          title="How We Collaborate"
        />
        <FaqAccordion items={STUDIO_FAQS} />
      </section>

      <CtaBanner
        eyebrow="Ready to Collaborate?"
        title="Scope Your Next Website, 3D Experience, Ad Film, or AI Workflow"
        description="Configure your starter deliverables in the Scope Builder or reach out to schedule a discovery call with our team."
        primaryCta={{ label: "Start a Project", href: "/estimate" }}
        secondaryCta={{ label: "Contact Us", href: "/contact" }}
      />
    </div>
  );
}
