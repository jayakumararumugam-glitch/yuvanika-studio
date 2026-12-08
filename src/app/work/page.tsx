import { prisma } from "@/lib/db";
import { WorkExplorerClient } from "@/components/commercial/WorkExplorerClient";

export const dynamic = "force-dynamic";

export default async function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;
  const items = await prisma.portfolioItem.findMany({
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.2em] text-violet-700">
          Live Interactive Showreel · 3D Websites &amp; Cinematic Ad Generation
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-slate-950 sm:text-5xl">
          Experience Our 3D Web Builds &amp; Realistic Ad Films Live.
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Orbit interactive 3D product configurators with exploded parts, or watch
          real-time 3D camera-choreographed commercial ad spots across every domain.
        </p>
      </div>

      <WorkExplorerClient
        items={items}
        initialService={params.service ?? "ALL"}
      />
    </div>
  );
}
