import { EstimatorWizard } from "@/components/commercial/EstimatorWizard";

export default async function EstimatePage({
  searchParams,
}: {
  searchParams: Promise<{ domain?: string; service?: string; tier?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.2em] text-violet-700">
          Scope Builder &amp; Custom Proposal Request
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-slate-950 sm:text-5xl">
          Configure Your Starter Tier &amp; Book a Discovery Session
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Select your industry aesthetic, starter package tier, and deliverables.
          Our studio reviews every brief and sends a tailored commercial proposal
          aligned to your exact 3D &amp; AI ad scope.
        </p>
      </div>

      <EstimatorWizard
        initialDomain={params.domain}
        initialService={params.service}
        initialTier={params.tier}
      />
    </div>
  );
}
