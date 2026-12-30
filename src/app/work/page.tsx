import { prisma } from "@/lib/db";
import { WorkExplorerClient } from "@/components/commercial/WorkExplorerClient";
import { CtaBanner } from "@/components/ui/CtaBanner";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Work That Makes an Impression · Yuvanika Studio",
  description: "Explore the ideas, creativity and technology behind the 3D websites, brand systems, and cinematic ad productions we build.",
  openGraph: {
    title: "Work That Makes an Impression · Yuvanika Studio",
    description: "Explore the ideas, creativity and technology behind the experiences we build.",
    url: "https://yuvanika.com/work",
  },
};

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
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
      {/* Hero Section */}
      <div className="max-w-3xl space-y-4">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50/60 px-3 py-1 text-xs font-mono-code font-semibold uppercase tracking-wider text-indigo-800">
          Studio Portfolio &amp; Showreel
        </span>
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-6xl">
          Work That Makes an Impression.
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          Explore the ideas, creativity and technology behind the experiences we build. From 3D WebGL platforms to cinematic brand campaigns, discover how we make brands impossible to ignore.
        </p>
      </div>

      {/* Interactive Explorer & Gallery */}
      <WorkExplorerClient
        items={items}
        initialService={params.service ?? "ALL"}
      />

      {/* Final CTA */}
      <CtaBanner
        eyebrow="Start a Project"
        title="Have a project in mind?"
        description="Let's discuss how we can bring your vision to life with world-class design and engineering."
        primaryCta={{ label: "Start a Project", href: "/estimate" }}
        secondaryCta={{ label: "Explore Offerings", href: "/offerings" }}
      />
    </div>
  );
}

