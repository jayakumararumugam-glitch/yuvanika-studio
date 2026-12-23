import { OfferingsClient } from "@/components/commercial/OfferingsClient";
import type { OfferingTrackId } from "@/lib/offerings";

export default async function OfferingsPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;
  const service = params.service;

  let initialTrack: OfferingTrackId = "WEB_3D";
  if (service === "ai-video") {
    initialTrack = "AD_VIDEO";
  } else if (service === "bundle" || service === "branding-design" || service === "ai-automation") {
    initialTrack = "BUNDLE";
  } else if (service === "website-design" || service === "3d-interactive") {
    initialTrack = "WEB_3D";
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.2em] text-violet-700">
          Service Offerings · Starter Package Tiers &amp; Scope Boundaries
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-slate-950 sm:text-5xl">
          Structured 3D Web &amp; AI Cinema Ad Packages With Clear Boundaries
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Every brand has unique 3D asset complexity and campaign velocity. Start
          by choosing a structured tier and reviewing exact scope boundaries—then
          submit your brief for a tailored proposal.
        </p>
      </div>

      <OfferingsClient initialTrack={initialTrack} />
    </div>
  );
}

