import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { verifyAdminPasscode } from "@/lib/auth";
import { CreatePortfolioSchema } from "@/lib/validation";
import { DOMAIN_AESTHETICS, type DomainId } from "@/lib/aesthetics";

function slugify(input: string): string {
  return (
    input
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") +
    "-" +
    Math.floor(100 + Math.random() * 900)
  );
}

export async function POST(request: Request) {
  if (!verifyAdminPasscode(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = CreatePortfolioSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const preset = DOMAIN_AESTHETICS[d.domain as DomainId];

    const item = await prisma.portfolioItem.create({
      data: {
        slug: slugify(d.title),
        title: d.title,
        tagline: d.tagline,
        serviceType: d.serviceType,
        domain: d.domain,
        aestheticPreset: d.aestheticPreset,
        commercialGoal: d.commercialGoal,
        deliverables: JSON.stringify(d.deliverables),
        metricsJson: JSON.stringify({
          primaryKpi: d.kpiValue,
          primaryLabel: d.kpiLabel,
        }),
        sceneConfigJson: JSON.stringify({
          shape: preset.geometry,
          primaryColor: preset.primaryColor,
          secondaryColor: preset.secondaryColor,
          accentColor: preset.accentColor,
        }),
        featured: d.featured,
      },
    });

    return NextResponse.json({ item }, { status: 201 });
  } catch (error) {
    console.error("Failed to create portfolio item:", error);
    return NextResponse.json(
      { error: "Unable to create portfolio item" },
      { status: 500 }
    );
  }
}
