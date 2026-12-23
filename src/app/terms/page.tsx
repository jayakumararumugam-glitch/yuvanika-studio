import type { Metadata } from "next";
import { Breadcrumbs, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Terms & Conditions — Yuvanika Studio",
  description:
    "General terms governing the use of yuvanika.com, project scope estimates, and client engagements.",
};

export default function TermsPage() {
  return (
    <div className="agency-container agency-section max-w-4xl space-y-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
      />
      <SectionHeading
        as="h1"
        eyebrow="Legal"
        title="Terms & Conditions"
        description="These terms apply to visitors and prospective clients using the Yuvanika Studio website (yuvanika.com)."
      />

      <div className="sleek-card rounded-2xl p-6 sm:p-8 space-y-6 text-sm leading-relaxed text-slate-600">
        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-950">
            1. Indicative Estimates &amp; Proposals
          </h2>
          <p>
            Starting prices, timelines, and package boundaries displayed on this
            website are indicative baselines. Final project pricing, delivery
            schedules, and milestones are confirmed in a formal written proposal
            after brief review.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-950">
            2. Intellectual Property
          </h2>
          <p>
            All interactive demos, showreel footage, brand assets, and software
            components presented on yuvanika.com remain the property of Yuvanika
            Studio unless explicitly transferred under a signed client agreement.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-950">
            3. Client Portal Usage
          </h2>
          <p>
            Client Portal access codes are intended solely for authorized
            project stakeholders to review deliverables, approve milestones, and
            submit project revision feedback.
          </p>
        </section>
      </div>
    </div>
  );
}
