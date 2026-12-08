import type { ServiceType } from "@/lib/aesthetics";

export type OfferingTrackId = "WEB_3D" | "AD_VIDEO" | "BUNDLE";

export interface StarterTier {
  id: string;
  tierCode: "LAUNCHPAD" | "GROWTH" | "FLAGSHIP";
  name: string;
  badge: string;
  idealFor: string;
  cadence: string;
  accentFrom: string;
  accentTo: string;
  includedScope: string[];
  scopeBoundaries: string[];
}

export interface OfferingTrack {
  id: OfferingTrackId;
  label: string;
  shortLabel: string;
  headline: string;
  subtitle: string;
  ornament: "web3d" | "cinemaAd" | "bundle";
  colorA: string;
  colorB: string;
  services: ServiceType[];
  tiers: StarterTier[];
}

export const OFFERING_TRACKS: Record<OfferingTrackId, OfferingTrack> = {
  WEB_3D: {
    id: "WEB_3D",
    label: "3D Website Development",
    shortLabel: "3D Websites",
    headline: "Interactive WebGL Worlds Engineered for Buyer Confidence",
    subtitle:
      "Choose a starter 3D website tier with transparent deliverable limits and clean handoff boundaries—pricing is tailored in your custom proposal.",
    ornament: "web3d",
    colorA: "#6D28D9",
    colorB: "#06B6D4",
    services: ["WEB_3D"],
    tiers: [
      {
        id: "web3d-starter",
        tierCode: "LAUNCHPAD",
        name: "3D Spark Starter",
        badge: "Entry 3D Presence",
        idealFor: "Single flagship product launches, hero brand reveals & startups",
        cadence: "3–4 Weeks",
        accentFrom: "#7C3AED",
        accentTo: "#2563EB",
        includedScope: [
          "1 bespoke interactive 3D hero scene (React Three Fiber / WebGL)",
          "3 preset camera angles + smooth pointer parallax",
          "Adaptive mobile 2D performance fallback & lazy canvas loading",
          "1 structured visual lookdev & lighting revision round",
        ],
        scopeBoundaries: [
          "Single-page or 3-section commercial landing layout only",
          "Excludes custom backend e-commerce cart or ERP integrations",
          "Up to 1 hero 3D model (client CAD cleanup or procedural geometry)",
        ],
      },
      {
        id: "web3d-growth",
        tierCode: "GROWTH",
        name: "3D Commercial Studio",
        badge: "Most Popular",
        idealFor: "D2C brands, SaaS platforms & real estate showrooms",
        cadence: "5–6 Weeks",
        accentFrom: "#4F46E5",
        accentTo: "#06B6D4",
        includedScope: [
          "Up to 3 interactive 3D scenes + PBR material/finish configurator",
          "Exploded-part view & interactive hotspots wired to conversion CTAs",
          "Domain Aesthetic Theme System + CMS-ready case study pages",
          "2 full revision cycles via live Client Milestone Portal",
        ],
        scopeBoundaries: [
          "Maximum 3 distinct 3D product/architectural assemblies",
          "Excludes custom multi-vendor marketplace or native mobile app builds",
          "Third-party CRM/payment keys provided by client team",
        ],
      },
      {
        id: "web3d-flagship",
        tierCode: "FLAGSHIP",
        name: "Flagship Spatial World",
        badge: "Enterprise Scale",
        idealFor: "Luxury houses, automotive launches & multi-region flagships",
        cadence: "8–10 Weeks",
        accentFrom: "#DB2777",
        accentTo: "#F59E0B",
        includedScope: [
          "Unlimited scroll-choreographed 3D scenes & custom GLSL shaders",
          "Real-time variant pricing & checkout / booking API integration",
          "Sub-second edge performance tuning + multi-language readiness",
          "Dedicated parallel sprint squad & priority revision SLA",
        ],
        scopeBoundaries: [
          "Ongoing monthly 3D SKU additions scoped as separate retainer",
          "Excludes physical photography or on-site LiDAR scanning travel",
          "Legacy on-premise server hosting migrations excluded",
        ],
      },
    ],
  },
  AD_VIDEO: {
    id: "AD_VIDEO",
    label: "AI & Cinematic Ad Generation",
    shortLabel: "AI Cinema Ads",
    headline: "Photoreal 3D & AI Commercial Films Built for Paid Acquisition",
    subtitle:
      "Every tier specifies exact shot counts, aspect ratios, and revision boundaries so your marketing team launches campaigns predictably.",
    ornament: "cinemaAd",
    colorA: "#EA580C",
    colorB: "#DB2777",
    services: ["AD_VIDEO"],
    tiers: [
      {
        id: "ad-starter",
        tierCode: "LAUNCHPAD",
        name: "AI Cinema Spark",
        badge: "Single Launch Spot",
        idealFor: "Testing a hero product ad on Meta, Reels, Shorts or LinkedIn",
        cadence: "1–2 Weeks",
        accentFrom: "#F97316",
        accentTo: "#E11D48",
        includedScope: [
          "1x 15-second photoreal 3D + AI cinematic product reveal spot",
          "Delivered in 2 aspect ratios (16:9 widescreen + 9:16 vertical)",
          "Kinetic hook typography, color grading & dynamic captions",
          "1 cohesive edit & pacing revision pass",
        ],
        scopeBoundaries: [
          "Single hero product SKU per spot",
          "Excludes custom live-action talent shoots or studio vocal dubbing",
          "Paid ad account media buying & bid management not included",
        ],
      },
      {
        id: "ad-growth",
        tierCode: "GROWTH",
        name: "Performance Ad Suite",
        badge: "Growth Favorite",
        idealFor: "Scaling D2C & B2B funnels requiring A/B creative hooks",
        cadence: "2–3 Weeks",
        accentFrom: "#EA580C",
        accentTo: "#F59E0B",
        includedScope: [
          "3x commercial cuts (15s Thumbstop, 30s Hero Film, 1:1 Feed Cut)",
          "3 alternate opening 3-second AI/3D hooks for split testing",
          "Studio sound design, AI voiceover & multi-platform safe-zone QA",
          "2 structured edit & color-grade revision cycles",
        ],
        scopeBoundaries: [
          "Up to 2 product SKUs featured across the campaign suite",
          "Excludes licensed celebrity likeness or broadcast TV clearance",
          "Raw Blender/Houdini working project files remain studio IP unless licensed",
        ],
      },
      {
        id: "ad-flagship",
        tierCode: "FLAGSHIP",
        name: "Omnichannel Brand Cinema",
        badge: "Full Campaign",
        idealFor: "Global product keynotes, retail launches & multi-market ads",
        cadence: "4–5 Weeks",
        accentFrom: "#7C3AED",
        accentTo: "#F97316",
        includedScope: [
          "60s Flagship 4K Brand Film + 6x localized social cutdowns",
          "Custom exploded-view 3D simulations (fluid, glass, macro caustics)",
          "Multi-language AI voiceover + synced subtitle tracks",
          "Dedicated creative director & priority turnaround milestones",
        ],
        scopeBoundaries: [
          "Broadcast television trafficking & legal union residuals excluded",
          "Maximum 3 localized language tracks per flagship package",
          "Physical packaging print design handled separately",
        ],
      },
    ],
  },
  BUNDLE: {
    id: "BUNDLE",
    label: "Unified 3D Web + AI Ad Bundle",
    shortLabel: "3D + Ads Bundle",
    headline: "One Shared 3D Pipeline Powering Both Your Website and Ad Reels",
    subtitle:
      "When your 3D Website and AI Cinematic Ads share the exact same 3D assets, shaders, and lighting, ad clickers land on a seamless brand world.",
    ornament: "bundle",
    colorA: "#4F46E5",
    colorB: "#10B981",
    services: ["WEB_3D", "AD_VIDEO"],
    tiers: [
      {
        id: "bundle-starter",
        tierCode: "LAUNCHPAD",
        name: "Launchpad Dual Pack",
        badge: "Synchronized Launch",
        idealFor: "New product drops needing both a 3D site & reveal ad fast",
        cadence: "4 Weeks",
        accentFrom: "#0891B2",
        accentTo: "#6366F1",
        includedScope: [
          "3D Spark Starter Website + 1x 15s AI Cinema Reveal Spot",
          "100% shared 3D model, lighting palette & visual hook continuity",
          "2 aspect ratios (16:9 + 9:16) + interactive WebGL hero",
          "1 unified milestone review across web & video",
        ],
        scopeBoundaries: [
          "1 hero product model shared across both deliverables",
          "Excludes multi-page CMS or full e-commerce checkout",
        ],
      },
      {
        id: "bundle-growth",
        tierCode: "GROWTH",
        name: "Growth Conversion Engine",
        badge: "Best Value Scope",
        idealFor: "Brands connecting paid video traffic straight to a 3D configurator",
        cadence: "6–7 Weeks",
        accentFrom: "#7C3AED",
        accentTo: "#10B981",
        includedScope: [
          "3D Commercial Studio Website + 3x Performance Ad Cuts",
          "Hotspot-to-CTA landing funnel tuned for post-ad conversion",
          "3 A/B intro hooks + sound design + Client Portal access",
          "2 full revision cycles for both web & video cuts",
        ],
        scopeBoundaries: [
          "Up to 3 3D scenes & 2 SKUs in video campaign",
          "Excludes ongoing ad-spend management or custom ERP sync",
        ],
      },
      {
        id: "bundle-flagship",
        tierCode: "FLAGSHIP",
        name: "Flagship Total World",
        badge: "Complete Ecosystem",
        idealFor: "Category leaders launching globally across web, mobile & video",
        cadence: "9–11 Weeks",
        accentFrom: "#DB2777",
        accentTo: "#4F46E5",
        includedScope: [
          "Flagship Spatial 3D World + 60s 4K Brand Film + 6 Social Variants",
          "Custom GLSL shaders, checkout/CRM integration & multi-language VO",
          "Dedicated 3D Web & Cinema Director squad",
          "Priority sprint milestones + post-launch QA handoff",
        ],
        scopeBoundaries: [
          "Post-launch seasonal ad refreshes scoped as optional retainer",
          "Excludes broadcast TV media placement & on-site film shoots",
        ],
      },
    ],
  },
};
