import type { Metadata } from "next";
import { Breadcrumbs, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy Policy — Yuvanika Studio",
  description:
    "How Yuvanika Studio collects, uses, and protects project brief and discovery booking information.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="agency-container agency-section max-w-4xl space-y-8">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />
      <SectionHeading
        as="h1"
        eyebrow="Legal"
        title="Privacy Policy"
        description="This policy explains how Yuvanika Studio (yuvanika.com) handles inquiry details submitted through our Scope Builder, discovery booking requests, and Client Portal."
      />

      <div className="sleek-card rounded-2xl p-6 sm:p-8 space-y-6 text-sm leading-relaxed text-slate-600">
        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-950">
            1. Information We Collect
          </h2>
          <p>
            When you submit a project scope brief or book a discovery session,
            we collect the contact and project details you provide—such as your
            name, work email, company name, selected services, timeline
            preferences, and project notes.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-950">
            2. How We Use Information
          </h2>
          <p>
            Submitted information is used solely to review your scope request,
            prepare commercial proposals, schedule discovery conversations, and
            manage active project milestones and revision notes in the Client
            Portal.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-950">
            3. Data Protection &amp; Retention
          </h2>
          <p>
            We do not sell or rent client contact information to third parties.
            To request updates or deletion of your inquiry data, please reach
            out through our Contact page.
          </p>
        </section>
      </div>
    </div>
  );
}
