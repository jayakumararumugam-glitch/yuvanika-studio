import type { Metadata } from "next";
import { ArrowRight, Calendar, Globe2, Lock, Sparkles } from "lucide-react";
import {
  Breadcrumbs,
  ButtonLink,
  CtaBanner,
  FaqAccordion,
  SectionHeading,
  type FaqItem,
} from "@/components/ui";
import { ContactFormClient } from "@/components/commercial/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact — Yuvanika Studio",
  description:
    "Connect with Yuvanika Studio to scope your website, 3D interactive experience, AI video production, branding, or AI automation project.",
};

const CONTACT_FAQS: FaqItem[] = [
  {
    question: "What types of projects do you undertake?",
    answer: "We undertake high-performance web platforms, 3D WebGL experiences, AI commercial video production, brand identity systems, and custom AI automation workflows.",
  },
  {
    question: "Can clients engage individual divisions?",
    answer: "Yes. Clients can engage Yuvanika Creative, Yuvanika Digital, or Yuvanika Intelligence independently or as an integrated multidisciplinary team.",
  },
  {
    question: "Do you work with businesses outside Bengaluru?",
    answer: "Yes. While our headquarters are in Bengaluru, India, we partner with founders and enterprises across India and internationally (US, UK, UAE, Singapore).",
  },
  {
    question: "How does the project process work?",
    answer: "Every project follows our four-stage process: Discover, Strategise, Create, and Deliver, with real-time milestone tracking through our Client Portal.",
  },
  {
    question: "How can someone request an estimate?",
    answer: "You can use our interactive Scope Builder to configure project tiers and deliverables instantly, or submit your brief through our contact form.",
  },
];

export default function ContactPage() {
  return (
    <div className="agency-container agency-section space-y-14">
      <div className="space-y-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
        <SectionHeading
          as="h1"
          eyebrow="Contact Yuvanika Studio"
          title="Good Things Start With a Conversation."
          description="Have a project, an idea or a business challenge? Tell us what you're thinking. Let's explore how we can bring it to life."
        />
      </div>
      {/* Interactive Contact & Project Brief Form with WhatsApp Option */}
      <div id="brief-form">
        <ContactFormClient />
      </div>


      <div className="grid gap-6 md:grid-cols-3">
        <div className="sleek-card rounded-2xl p-6 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
              <Sparkles className="h-5 w-5" />
            </span>
            <h2 className="font-display text-xl font-bold text-slate-950">
              Scope Builder &amp; Proposal
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Select services, starter tiers, and deliverables to receive a
              tailored proposal and reference code.
            </p>
          </div>
          <ButtonLink href="/estimate" variant="primary" size="md" className="w-full">
            <span>Open Scope Builder</span>
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>

        <div className="sleek-card rounded-2xl p-6 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-900 border border-slate-200">
              <Calendar className="h-5 w-5" />
            </span>
            <h2 className="font-display text-xl font-bold text-slate-950">
              Book a Discovery Session
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Schedule a discovery call aligned to IST, GMT, EST, or PST while
              submitting your project brief.
            </p>
          </div>
          <ButtonLink href="/estimate" variant="dark" size="md" className="w-full">
            <span>Schedule Discovery Call</span>
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>

        <div className="sleek-card rounded-2xl p-6 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 border border-slate-200">
              <Lock className="h-5 w-5" />
            </span>
            <h2 className="font-display text-xl font-bold text-slate-950">
              Existing Client Support
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Already in production with Yuvanika Studio? Review milestones and
              post feedback in the Client Portal.
            </p>
          </div>
          <ButtonLink href="/portal" variant="secondary" size="md" className="w-full">
            <span>Open Client Portal</span>
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </div>

      <div id="connect" className="sleek-card rounded-2xl p-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Globe2 className="h-5 w-5 text-blue-600 shrink-0" />
          <p className="text-sm text-slate-700">
            Serving clients across <strong className="text-slate-950">India</strong> and{" "}
            <strong className="text-slate-950">international markets</strong> via{" "}
            <span className="font-mono-code text-slate-900">yuvanika.com</span>.
          </p>
        </div>
        <ButtonLink href="/work" variant="ghost" size="sm">
          Explore Our Work →
        </ButtonLink>
      </div>

      <section className="space-y-6">
        <SectionHeading
          eyebrow="FAQ"
          title="Before You Reach Out"
        />
        <FaqAccordion items={CONTACT_FAQS} />
      </section>

      <CtaBanner
        eyebrow="Start a Project"
        title="Ready to Build With Yuvanika Studio?"
        description="Configure your scope in under two minutes and lock your discovery call slot."
        primaryCta={{ label: "Launch Scope Builder", href: "/estimate" }}
        secondaryCta={{ label: "Explore Services", href: "/offerings" }}
      />
    </div>
  );
}
