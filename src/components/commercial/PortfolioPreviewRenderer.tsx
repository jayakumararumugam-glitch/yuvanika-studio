"use client";

import { Sample3DConfigurator } from "@/components/three/Sample3DConfigurator";
import { Sample2DWebPreview } from "@/components/commercial/Sample2DWebPreview";
import { SampleAdVideoPlayer } from "@/components/commercial/SampleAdVideoPlayer";
import { DOMAIN_AESTHETICS, type DomainId } from "@/lib/aesthetics";

interface PortfolioPreviewRendererProps {
  title: string;
  serviceType: string;
  domain: string;
  sceneConfigJson: string;
}

export function PortfolioPreviewRenderer({
  title,
  serviceType,
  domain,
  sceneConfigJson,
}: PortfolioPreviewRendererProps) {
  let config: Record<string, unknown> = {};
  try {
    config = JSON.parse(sceneConfigJson);
  } catch {
    config = {};
  }

  const preset =
    DOMAIN_AESTHETICS[(domain as DomainId) in DOMAIN_AESTHETICS ? (domain as DomainId) : "LUXURY"];

  const primaryColor = preset.primaryColor;
  const secondaryColor = preset.secondaryColor;

  if (serviceType === "WEB_3D") {
    const shape = typeof config.shape === "string" ? config.shape : preset.geometry;
    const hotspots = Array.isArray(config.hotspots)
      ? (config.hotspots as { label: string; detail: string }[])
      : undefined;

    return (
      <Sample3DConfigurator
        title={title}
        shape={shape}
        primaryColor={primaryColor}
        secondaryColor={secondaryColor}
        hotspots={hotspots}
      />
    );
  }

  if (serviceType === "WEB_2D") {
    const uiPreview = (config.uiPreview as Record<string, string>) || {};
    return (
      <Sample2DWebPreview
        title={title}
        primaryColor={primaryColor}
        secondaryColor={secondaryColor}
        headline={uiPreview.headline ?? preset.commercialHeadline}
        statA={uiPreview.statA ?? `${preset.kpiValue} ${preset.kpiLabel}`}
        statB={uiPreview.statB ?? "Sub-1s Load"}
        cta={uiPreview.cta ?? preset.ctaLabel}
        domainLabel={preset.shortLabel}
      />
    );
  }

  const videoReel = (config.videoReel as {
    duration?: string;
    hook?: string;
    beats?: string[];
  }) || {};

  const videoUrl =
    typeof config.videoUrl === "string" && config.videoUrl.trim().length > 0
      ? config.videoUrl
      : undefined;

  return (
    <SampleAdVideoPlayer
      title={title}
      domain={domain}
      primaryColor={primaryColor}
      secondaryColor={secondaryColor}
      duration={videoReel.duration ?? "0:30"}
      hook={videoReel.hook ?? preset.adHookLine}
      videoUrl={videoUrl}
      beats={
        Array.isArray(videoReel.beats) && videoReel.beats.length > 0
          ? videoReel.beats
          : [
              "00-05s: Pattern-interrupt 3D brand hook",
              "05-15s: Product craft & proof demonstration",
              "15-30s: Commercial offer + high-contrast CTA",
            ]
      }
    />
  );
}
