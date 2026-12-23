import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { prisma } from "@/lib/db";
import { verifyAdminPasscode } from "@/lib/auth";
import { DOMAIN_AESTHETICS, type DomainId } from "@/lib/aesthetics";

const ALLOWED_EXTS = new Set([".mp4", ".webm", ".mov"]);
const MAX_UPLOAD_BYTES = 80 * 1024 * 1024; // 80 MB local upload cap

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
    const formData = await request.formData();
    const title = String(formData.get("title") ?? "").trim();
    const tagline = String(formData.get("tagline") ?? "").trim();
    const domainRaw = String(formData.get("domain") ?? "TECH").trim();
    const commercialGoal = String(formData.get("commercialGoal") ?? "").trim();
    const duration = String(formData.get("duration") ?? "0:30").trim() || "0:30";
    const hook = String(formData.get("hook") ?? tagline).trim();
    const kpiValue = String(formData.get("kpiValue") ?? "3.2x").trim() || "3.2x";
    const kpiLabel = String(formData.get("kpiLabel") ?? "Ad ROAS").trim() || "Ad ROAS";
    const externalVideoUrl = String(formData.get("externalVideoUrl") ?? "").trim();
    const file = formData.get("file");

    if (title.length < 3 || tagline.length < 5 || commercialGoal.length < 5) {
      return NextResponse.json(
        { error: "Title, tagline, and commercial goal are required." },
        { status: 400 }
      );
    }

    const domain: DomainId =
      domainRaw in DOMAIN_AESTHETICS ? (domainRaw as DomainId) : "TECH";
    const preset = DOMAIN_AESTHETICS[domain];

    let resolvedVideoUrl = "";

    if (file instanceof File && file.size > 0) {
      if (file.size > MAX_UPLOAD_BYTES) {
        return NextResponse.json(
          { error: "Video file must be under 80 MB." },
          { status: 400 }
        );
      }

      const ext = path.extname(file.name).toLowerCase();
      if (!ALLOWED_EXTS.has(ext)) {
        return NextResponse.json(
          { error: "Only .mp4, .webm, or .mov video files are supported." },
          { status: 400 }
        );
      }

      const uploadDir = path.join(process.cwd(), "uploads", "ads");
      fs.mkdirSync(uploadDir, { recursive: true });

      const cleanBase = path
        .basename(file.name, ext)
        .toLowerCase()
        .replace(/[^a-z0-9_-]+/g, "-");
      const savedName = `${Date.now()}-${cleanBase}${ext}`;
      const targetPath = path.join(uploadDir, savedName);

      const bytes = Buffer.from(await file.arrayBuffer());
      fs.writeFileSync(targetPath, bytes);
      resolvedVideoUrl = `/api/media/${savedName}`;
    } else if (externalVideoUrl) {
      if (
        !externalVideoUrl.startsWith("https://") &&
        !externalVideoUrl.startsWith("http://") &&
        !externalVideoUrl.startsWith("/")
      ) {
        return NextResponse.json(
          { error: "Video URL must start with https://, http://, or /." },
          { status: 400 }
        );
      }
      resolvedVideoUrl = externalVideoUrl;
    } else {
      return NextResponse.json(
        { error: "Please upload a video file (.mp4/.webm/.mov) or paste a video URL." },
        { status: 400 }
      );
    }

    const item = await prisma.portfolioItem.create({
      data: {
        slug: slugify(title),
        title,
        tagline,
        serviceType: "AD_VIDEO",
        domain,
        aestheticPreset: domain,
        commercialGoal,
        deliverables: JSON.stringify([
          "Real Studio / Client Ad Master Video",
          `Multi-aspect playback (${duration})`,
          "Connected commercial landing funnel",
        ]),
        metricsJson: JSON.stringify({
          primaryKpi: kpiValue,
          primaryLabel: kpiLabel,
        }),
        sceneConfigJson: JSON.stringify({
          shape: preset.geometry,
          primaryColor: preset.primaryColor,
          secondaryColor: preset.secondaryColor,
          accentColor: preset.accentColor,
          videoUrl: resolvedVideoUrl,
          videoReel: {
            duration,
            hook,
            beats: [
              `00-05s: ${hook}`,
              "05-18s: Real product commercial showcase",
              "18-30s: Direct conversion CTA lockup",
            ],
          },
        }),
        featured: true,
      },
    });

    return NextResponse.json({ item, videoUrl: resolvedVideoUrl }, { status: 201 });
  } catch (error) {
    console.error("Failed to upload ad video:", error);
    return NextResponse.json(
      { error: "Unable to save Ad video right now." },
      { status: 500 }
    );
  }
}
