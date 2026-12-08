export type DomainId =
  | "LUXURY"
  | "SAAS"
  | "REAL_ESTATE"
  | "TECH"
  | "FOOD_BEV";

export type GeometryKind =
  | "prism"
  | "torusCluster"
  | "monolith"
  | "crystal"
  | "ribbon";

export type ServiceType = "WEB_3D" | "WEB_2D" | "AD_VIDEO";

export interface DomainAestheticPreset {
  id: DomainId;
  label: string;
  shortLabel: string;
  industryTag: string;
  description: string;
  // 3D Aesthetic Parameters
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  surfaceTint: string;
  geometry: GeometryKind;
  metalness: number;
  roughness: number;
  rotationSpeed: number;
  // Commercial Website Translation
  commercialHeadline: string;
  commercialSubhead: string;
  ctaLabel: string;
  trustBadge: string;
  conversionMechanism: string;
  kpiValue: string;
  kpiLabel: string;
  adHookLine: string;
  // Recommended scope when carrying into Estimator
  recommendedServices: ServiceType[];
  recommendedComplexity: "LAUNCHPAD" | "GROWTH" | "FLAGSHIP";
  recommendedAddons: string[];
}

export const DOMAIN_AESTHETICS: Record<DomainId, DomainAestheticPreset> = {
  LUXURY: {
    id: "LUXURY",
    label: "Luxury & Fine Retail",
    shortLabel: "Luxury",
    industryTag: "Jewelry · Couture · Horology",
    description:
      "Luminous champagne-gold & rose-quartz shaders and deliberate slow-orbit motion paired with editorial checkout clarity.",
    primaryColor: "#D97706",
    secondaryColor: "#DB2777",
    accentColor: "#F59E0B",
    surfaceTint: "rgba(245, 158, 11, 0.10)",
    geometry: "crystal",
    metalness: 0.78,
    roughness: 0.16,
    rotationSpeed: 0.22,
    commercialHeadline: "Tactile 3D Craft That Justifies Premium Pricing",
    commercialSubhead:
      "Interactive 360° gem & material inspection seamlessly paired with one-tap bespoke reservation checkout.",
    ctaLabel: "Reserve Private Collection",
    trustBadge: "Certified Craft · Insured Express Delivery",
    conversionMechanism: "3D Material Configurator → Direct Cart Lock",
    kpiValue: "+44%",
    kpiLabel: "Avg. Order Value Lift",
    adHookLine: "15s Macro Light-Caustic Reveal Spot for Meta & Reels",
    recommendedServices: ["WEB_3D", "AD_VIDEO"],
    recommendedComplexity: "FLAGSHIP",
    recommendedAddons: ["configurator_3d", "ecommerce", "motion_ad_pack"],
  },
  SAAS: {
    id: "SAAS",
    label: "SaaS & AI Platforms",
    shortLabel: "SaaS & AI",
    industryTag: "B2B Software · FinTech · Cloud",
    description:
      "Electric indigo & sky-cyan kinetic topology that visualizes complex data pipelines as intuitive commercial value.",
    primaryColor: "#4F46E5",
    secondaryColor: "#06B6D4",
    accentColor: "#8B5CF6",
    surfaceTint: "rgba(79, 70, 229, 0.09)",
    geometry: "torusCluster",
    metalness: 0.55,
    roughness: 0.22,
    rotationSpeed: 0.4,
    commercialHeadline: "Turn Abstract Infrastructure Into Instant Buyer Clarity",
    commercialSubhead:
      "Interactive spatial architecture diagrams connected directly to ROI calculators and frictionless demo booking.",
    ctaLabel: "Book Live Architecture Demo",
    trustBadge: "SOC2 Ready · 99.99% Uptime SLA",
    conversionMechanism: "Interactive Node Tour → Self-Serve ROI Quote",
    kpiValue: "3.1x",
    kpiLabel: "Qualified Demo Rate",
    adHookLine: "30s Kinetic UI-to-Outcome Launch Film for LinkedIn & YouTube",
    recommendedServices: ["WEB_2D", "WEB_3D", "AD_VIDEO"],
    recommendedComplexity: "GROWTH",
    recommendedAddons: ["cms_blog", "seo_analytics", "ai_voiceover"],
  },
  REAL_ESTATE: {
    id: "REAL_ESTATE",
    label: "Real Estate & Architecture",
    shortLabel: "Real Estate",
    industryTag: "Developments · Hospitality · Interiors",
    description:
      "Sun-drenched coral & warm terracotta monoliths driving high-intent unit inquiries and private walkthroughs.",
    primaryColor: "#E11D48",
    secondaryColor: "#F97316",
    accentColor: "#FB7185",
    surfaceTint: "rgba(225, 29, 72, 0.09)",
    geometry: "monolith",
    metalness: 0.28,
    roughness: 0.36,
    rotationSpeed: 0.18,
    commercialHeadline: "Sell Unbuilt Spaces With Sun-Lit Spatial Confidence",
    commercialSubhead:
      "Real-time floorplate exploration linked straight to unit availability, payment schedules, and site-visit booking.",
    ctaLabel: "Schedule Private Walkthrough",
    trustBadge: "RERA Verified · Virtual Site Tour Ready",
    conversionMechanism: "3D Sun-Study & Floor Explorer → Slot Booking",
    kpiValue: "2.6x",
    kpiLabel: "Pre-Launch Inquiries",
    adHookLine: "45s Architectural Flythrough + Lifestyle Commercial Cut",
    recommendedServices: ["WEB_3D", "AD_VIDEO"],
    recommendedComplexity: "FLAGSHIP",
    recommendedAddons: ["configurator_3d", "multilang", "motion_ad_pack"],
  },
  TECH: {
    id: "TECH",
    label: "Consumer Hardware & EV",
    shortLabel: "Hardware",
    industryTag: "Audio · Wearables · Mobility",
    description:
      "Vivid cobalt & turquoise precision engineering aesthetics wired to exploded-view specs and pre-order funnels.",
    primaryColor: "#0891B2",
    secondaryColor: "#2563EB",
    accentColor: "#14B8A6",
    surfaceTint: "rgba(8, 145, 178, 0.09)",
    geometry: "prism",
    metalness: 0.72,
    roughness: 0.18,
    rotationSpeed: 0.34,
    commercialHeadline: "Showcase Every Millimeter Before It Hits Shelves",
    commercialSubhead:
      "Exploded 3D engineering hotspots fused with instant spec comparisons and high-velocity pre-order checkout.",
    ctaLabel: "Configure & Pre-Order",
    trustBadge: "2-Year Warranty · Worldwide Dispatch",
    conversionMechanism: "Exploded 3D Spec Hotspots → Variant Pre-Order",
    kpiValue: "+58%",
    kpiLabel: "Time-on-Page Engagement",
    adHookLine: "15s Precision Exploded-View Teaser + Bass-Synced Cut",
    recommendedServices: ["WEB_3D", "WEB_2D", "AD_VIDEO"],
    recommendedComplexity: "FLAGSHIP",
    recommendedAddons: ["configurator_3d", "ecommerce", "ai_voiceover"],
  },
  FOOD_BEV: {
    id: "FOOD_BEV",
    label: "FMCG, Dining & Beverage",
    shortLabel: "Food & Bev",
    industryTag: "Craft Drinks · D2C Snacks · Franchises",
    description:
      "Vibrant tangerine & fresh botanical green motion ribbons driving D2C bundles and retail stockist leads.",
    primaryColor: "#EA580C",
    secondaryColor: "#10B981",
    accentColor: "#F59E0B",
    surfaceTint: "rgba(234, 88, 12, 0.10)",
    geometry: "ribbon",
    metalness: 0.2,
    roughness: 0.28,
    rotationSpeed: 0.45,
    commercialHeadline: "Scroll-Stopping Flavor Motion Built for D2C Velocity",
    commercialSubhead:
      "Playful interactive packaging + blazing-fast 2D bundle builder designed for mobile social ad traffic.",
    ctaLabel: "Build Your Tasting Box",
    trustBadge: "Same-Day Dispatch · 4.9★ Verified Buyers",
    conversionMechanism: "Motion Ad Landing → 3-Click Bundle Builder",
    kpiValue: "2.9x",
    kpiLabel: "Social Ad ROAS",
    adHookLine: "15s High-Energy Pour & Crunch Ad Pack (9:16 + 1:1)",
    recommendedServices: ["WEB_2D", "AD_VIDEO"],
    recommendedComplexity: "GROWTH",
    recommendedAddons: ["ecommerce", "motion_ad_pack", "seo_analytics"],
  },
};

export const DOMAIN_LIST: DomainAestheticPreset[] = Object.values(DOMAIN_AESTHETICS);
