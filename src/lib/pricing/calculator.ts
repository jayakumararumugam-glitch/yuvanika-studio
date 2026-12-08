import type { DomainId, ServiceType } from "@/lib/aesthetics";

export type ComplexityTier = "LAUNCHPAD" | "GROWTH" | "FLAGSHIP";
export type TimelineTier = "STANDARD" | "RUSH";

export interface AddonOption {
  id: string;
  label: string;
  description: string;
  minPrice: number;
  maxPrice: number;
  weeksAdded: number;
  applicableTo: ServiceType[];
}

export const SERVICE_CATALOG: Record<
  ServiceType,
  {
    id: ServiceType;
    label: string;
    shortLabel: string;
    description: string;
    baseMin: number;
    baseMax: number;
    baseWeeks: number;
  }
> = {
  WEB_3D: {
    id: "WEB_3D",
    label: "3D Website Development",
    shortLabel: "3D Web",
    description:
      "Custom WebGL / Three.js hero experiences, interactive product configurators, camera choreography, and mobile fallbacks.",
    baseMin: 4200,
    baseMax: 6800,
    baseWeeks: 4,
  },
  WEB_2D: {
    id: "WEB_2D",
    label: "2D Commercial Companion Site",
    shortLabel: "2D Web",
    description:
      "High-converting editorial, SaaS, or e-commerce landing pages engineered for speed, SEO, and buyer clarity.",
    baseMin: 2200,
    baseMax: 3600,
    baseWeeks: 3,
  },
  AD_VIDEO: {
    id: "AD_VIDEO",
    label: "Realistic Cinematic Ad Generation",
    shortLabel: "Cinematic Ads",
    description:
      "Photoreal 3D product reveal films, anamorphic macro commercial spots, and multi-aspect social performance ad cuts.",
    baseMin: 1600,
    baseMax: 2900,
    baseWeeks: 2,
  },
};

export const COMPLEXITY_MULTIPLIERS: Record<
  ComplexityTier,
  {
    id: ComplexityTier;
    label: string;
    subtitle: string;
    priceFactor: number;
    weekDelta: number;
  }
> = {
  LAUNCHPAD: {
    id: "LAUNCHPAD",
    label: "Launchpad",
    subtitle: "Focused flagship page or single hero spot for rapid launch",
    priceFactor: 1.0,
    weekDelta: 0,
  },
  GROWTH: {
    id: "GROWTH",
    label: "Growth Commercial",
    subtitle: "Multi-page funnel, custom interactive states & conversion tracking",
    priceFactor: 1.45,
    weekDelta: 2,
  },
  FLAGSHIP: {
    id: "FLAGSHIP",
    label: "Flagship Enterprise",
    subtitle: "Bespoke multi-scene WebGL, full commercial platform & campaign suite",
    priceFactor: 2.05,
    weekDelta: 4,
  },
};

export const ADDON_CATALOG: AddonOption[] = [
  {
    id: "configurator_3d",
    label: "3D Product / Space Configurator",
    description: "Real-time material swapping, hotspots & variant pricing sync",
    minPrice: 1800,
    maxPrice: 2800,
    weeksAdded: 2,
    applicableTo: ["WEB_3D"],
  },
  {
    id: "ecommerce",
    label: "E-Commerce & Checkout Flow",
    description: "Cart drawer, variant inventory & payment gateway integration",
    minPrice: 1200,
    maxPrice: 2000,
    weeksAdded: 1,
    applicableTo: ["WEB_3D", "WEB_2D"],
  },
  {
    id: "cms_blog",
    label: "Headless CMS & Case Study Hub",
    description: "Editable landing pages, blog & dynamic portfolio manager",
    minPrice: 800,
    maxPrice: 1400,
    weeksAdded: 1,
    applicableTo: ["WEB_3D", "WEB_2D"],
  },
  {
    id: "motion_ad_pack",
    label: "Multi-Format Social Ad Pack (9:16, 1:1, 16:9)",
    description: "Platform-native hooks & A/B intro variants for Meta, TikTok & YouTube",
    minPrice: 950,
    maxPrice: 1500,
    weeksAdded: 1,
    applicableTo: ["AD_VIDEO"],
  },
  {
    id: "ai_voiceover",
    label: "Studio Voiceover, SFX & Dynamic Captions",
    description: "Bespoke sound design, multi-accent VO & animated kinetic captions",
    minPrice: 600,
    maxPrice: 1100,
    weeksAdded: 1,
    applicableTo: ["AD_VIDEO"],
  },
  {
    id: "seo_analytics",
    label: "Conversion Telemetry & Technical SEO",
    description: "Event funnel tracking, schema markup & Core Web Vitals tuning",
    minPrice: 650,
    maxPrice: 1050,
    weeksAdded: 0,
    applicableTo: ["WEB_3D", "WEB_2D"],
  },
  {
    id: "multilang",
    label: "Multi-Language Localization",
    description: "Localized copy routing and region-aware commercial formatting",
    minPrice: 900,
    maxPrice: 1500,
    weeksAdded: 1,
    applicableTo: ["WEB_3D", "WEB_2D", "AD_VIDEO"],
  },
];

export interface EstimateInput {
  domain: DomainId;
  services: ServiceType[];
  complexity: ComplexityTier;
  addons: string[];
  timeline: TimelineTier;
}

export interface PaymentMilestone {
  stage: string;
  percentage: number;
  amountMin: number;
  amountMax: number;
  deliverable: string;
}

export interface EstimateBreakdown {
  servicesSubtotalMin: number;
  servicesSubtotalMax: number;
  addonsMin: number;
  addonsMax: number;
  bundleDiscountRate: number;
  bundleDiscountMin: number;
  bundleDiscountMax: number;
  rushMultiplier: number;
  rushPremiumMin: number;
  rushPremiumMax: number;
  totalMin: number;
  totalMax: number;
  estimatedWeeks: number;
  milestones: PaymentMilestone[];
}

export function calculateEstimate(input: EstimateInput): EstimateBreakdown {
  const uniqueServices = Array.from(new Set(input.services));
  if (uniqueServices.length === 0) {
    throw new Error("At least one service must be selected.");
  }

  const complexity = COMPLEXITY_MULTIPLIERS[input.complexity];

  let rawServiceMin = 0;
  let rawServiceMax = 0;
  let maxServiceWeeks = 0;

  for (const s of uniqueServices) {
    const item = SERVICE_CATALOG[s];
    rawServiceMin += Math.round(item.baseMin * complexity.priceFactor);
    rawServiceMax += Math.round(item.baseMax * complexity.priceFactor);
    maxServiceWeeks = Math.max(maxServiceWeeks, item.baseWeeks);
  }

  // Parallel production efficiency: additional services add 1 week each rather than pure serial sum
  const parallelOverlapWeeks = Math.max(0, uniqueServices.length - 1);

  // Add-ons
  let addonsMin = 0;
  let addonsMax = 0;
  let addonWeeks = 0;

  const uniqueAddons = Array.from(new Set(input.addons));
  for (const addonId of uniqueAddons) {
    const addon = ADDON_CATALOG.find((a) => a.id === addonId);
    if (addon) {
      addonsMin += addon.minPrice;
      addonsMax += addon.maxPrice;
      addonWeeks += addon.weeksAdded;
    }
  }

  // Multi-service bundle discount: 10% for 2 services, 15% for all 3 services
  const bundleDiscountRate =
    uniqueServices.length >= 3 ? 0.15 : uniqueServices.length === 2 ? 0.1 : 0;

  const preDiscountMin = rawServiceMin + addonsMin;
  const preDiscountMax = rawServiceMax + addonsMax;

  const bundleDiscountMin = Math.round(preDiscountMin * bundleDiscountRate);
  const bundleDiscountMax = Math.round(preDiscountMax * bundleDiscountRate);

  const afterDiscountMin = preDiscountMin - bundleDiscountMin;
  const afterDiscountMax = preDiscountMax - bundleDiscountMax;

  // Timeline: Rush adds 25% premium and compresses timeline by ~30% (minimum 2 weeks)
  const rushMultiplier = input.timeline === "RUSH" ? 1.25 : 1.0;
  const rushPremiumMin =
    input.timeline === "RUSH" ? Math.round(afterDiscountMin * 0.25) : 0;
  const rushPremiumMax =
    input.timeline === "RUSH" ? Math.round(afterDiscountMax * 0.25) : 0;

  const totalMin = afterDiscountMin + rushPremiumMin;
  const totalMax = afterDiscountMax + rushPremiumMax;

  const rawWeeks =
    maxServiceWeeks + parallelOverlapWeeks + complexity.weekDelta + Math.ceil(addonWeeks * 0.6);
  const estimatedWeeks =
    input.timeline === "RUSH" ? Math.max(2, Math.ceil(rawWeeks * 0.7)) : rawWeeks;

  const milestones: PaymentMilestone[] = [
    {
      stage: "01 · Brand & Commercial Architecture",
      percentage: 40,
      amountMin: Math.round(totalMin * 0.4),
      amountMax: Math.round(totalMax * 0.4),
      deliverable: "Aesthetic-to-commercial wireframe, 3D art direction & storyboard lock",
    },
    {
      stage: "02 · Interactive Prototype & Motion Cut",
      percentage: 35,
      amountMin: Math.round(totalMin * 0.35),
      amountMax: Math.round(totalMax * 0.35),
      deliverable: "Staging WebGL/2D build + draft Ad Video cuts with live revision portal",
    },
    {
      stage: "03 · Performance Polish & Launch",
      percentage: 25,
      amountMin: totalMin - Math.round(totalMin * 0.4) - Math.round(totalMin * 0.35),
      amountMax: totalMax - Math.round(totalMax * 0.4) - Math.round(totalMax * 0.35),
      deliverable: "Production deployment, CWV optimization & final ad masters",
    },
  ];

  return {
    servicesSubtotalMin: rawServiceMin,
    servicesSubtotalMax: rawServiceMax,
    addonsMin,
    addonsMax,
    bundleDiscountRate,
    bundleDiscountMin,
    bundleDiscountMax,
    rushMultiplier,
    rushPremiumMin,
    rushPremiumMax,
    totalMin,
    totalMax,
    estimatedWeeks,
    milestones,
  };
}

export const USD_TO_INR_RATE = 85;

export function toInr(usdAmount: number): number {
  return Math.round(usdAmount * USD_TO_INR_RATE);
}

export function formatCurrency(amountUsd: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amountUsd);
}

export function formatINR(amountUsd: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(toInr(amountUsd));
}

export function formatDualCurrency(amountUsd: number): string {
  return `${formatCurrency(amountUsd)} (${formatINR(amountUsd)})`;
}

export function formatDualRange(
  minUsd: number,
  maxUsd: number
): { usd: string; inr: string } {
  return {
    usd: `${formatCurrency(minUsd)} – ${formatCurrency(maxUsd)}`,
    inr: `${formatINR(minUsd)} – ${formatINR(maxUsd)}`,
  };
}
