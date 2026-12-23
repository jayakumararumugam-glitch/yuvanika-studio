import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaLibSQL } from "@prisma/adapter-libsql";

const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;

if (!url) {
  throw new Error("Missing TURSO_DATABASE_URL environment variable.");
}

const adapter = new PrismaLibSQL({ url, authToken });
const prisma = new PrismaClient({ adapter });

//const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Yuvanika Studio database...");

  const portfolioItems = [
    {
      slug: "aurum-atelier-3d-jewels",
      title: "Aurum Atelier · 3D Bespoke Ring Configurator",
      tagline: "Interactive WebGL diamond & alloy configurator wired directly to bespoke checkout.",
      serviceType: "WEB_3D",
      domain: "LUXURY",
      aestheticPreset: "LUXURY",
      commercialGoal:
        "Eliminate buyer hesitation on $4k+ online custom rings by letting shoppers inspect cut refraction and engraving live before checkout.",
      deliverables: JSON.stringify([
        "Real-time Three.js PBR metal & gem shader",
        "4-angle inspection hotspots + engraving preview",
        "Instant variant SKU pricing & reservation checkout",
        "Low-power mobile 2D fallback",
      ]),
      metricsJson: JSON.stringify({
        primaryKpi: "+44%",
        primaryLabel: "Avg. Order Value Lift",
        secondaryKpi: "1.4s",
        secondaryLabel: "First Interactive Paint",
        tertiaryKpi: "-31%",
        tertiaryLabel: "Return & Resize Rate",
      }),
      sceneConfigJson: JSON.stringify({
        shape: "crystal",
        primaryColor: "#D4AF37",
        secondaryColor: "#F5E6C8",
        accentColor: "#E8C266",
        hotspots: [
          { label: "18K Brushed Gold", detail: "Physically based micro-surface specular sheen" },
          { label: "Faceted Solitaire", detail: "Live refractive highlights respond to cursor orbit" },
          { label: "1-Tap Checkout Lock", detail: "Selected finish auto-syncs to Shopify/Stripe cart" },
        ],
      }),
      featured: true,
    },
    {
      slug: "nexus-pulse-saas-command",
      title: "NexusPulse · AI Observability Commercial Platform",
      tagline: "2D conversion flagship + live interactive architecture topology for enterprise buyers.",
      serviceType: "WEB_2D",
      domain: "SAAS",
      aestheticPreset: "SAAS",
      commercialGoal:
        "Simplify complex multi-cloud telemetry messaging into a high-trust enterprise website that books qualified CISO demos.",
      deliverables: JSON.stringify([
        "Conversion-first 2D SaaS design system",
        "Interactive pricing tier & seat calculator",
        "SOC2 trust center & live latency benchmarks",
        "CRM-connected demo booking flow",
      ]),
      metricsJson: JSON.stringify({
        primaryKpi: "3.1x",
        primaryLabel: "Enterprise Demo Bookings",
        secondaryKpi: "99",
        secondaryLabel: "Lighthouse Performance",
        tertiaryKpi: "48%",
        tertiaryLabel: "Pricing Page Progression",
      }),
      sceneConfigJson: JSON.stringify({
        shape: "torusCluster",
        primaryColor: "#6366F1",
        secondaryColor: "#22D3EE",
        accentColor: "#818CF8",
        uiPreview: {
          headline: "Zero-Blindspot Telemetry Across 140 Regions",
          statA: "0.8ms Query P95",
          statB: "42% Cloud Spend Saved",
          cta: "Start 14-Day Sandbox",
        },
      }),
      featured: true,
    },
    {
      slug: "solstice-skyline-3d-residences",
      title: "Solstice Skyline · Spatial Penthouse Explorer",
      tagline: "Sun-lit architectural 3D floorplate showcase linked to live unit availability.",
      serviceType: "WEB_3D",
      domain: "REAL_ESTATE",
      aestheticPreset: "REAL_ESTATE",
      commercialGoal:
        "Enable overseas buyers to explore tower orientation, natural daylight, and terrace sightlines before scheduling private brokerage calls.",
      deliverables: JSON.stringify([
        "Interactive 3D architectural massing & sun-angle slider",
        "Floor-by-floor unit availability & pricing matrix",
        "Direct private viewing calendar integration",
      ]),
      metricsJson: JSON.stringify({
        primaryKpi: "2.6x",
        primaryLabel: "Pre-Launch Qualified Leads",
        secondaryKpi: "4m 18s",
        secondaryLabel: "Avg. Session Duration",
        tertiaryKpi: "$18.4M",
        tertiaryLabel: "Attributed Reservations",
      }),
      sceneConfigJson: JSON.stringify({
        shape: "monolith",
        primaryColor: "#E07A5F",
        secondaryColor: "#F4F1DE",
        accentColor: "#F2CC8F",
        hotspots: [
          { label: "Golden Hour Sun Study", detail: "Simulate morning to dusk terrace lighting" },
          { label: "Skyline Penthouse Tier", detail: "Direct unit specs & installment schedule" },
          { label: "VIP Site Visit", detail: "One-click calendar lock with sales director" },
        ],
      }),
      featured: true,
    },
    {
      slug: "kinetix-aero-launch-film",
      title: "Kinetix Aero · 30s Hardware Reveal Ad Suite",
      tagline: "Exploded-view 3D motion ad campaign cut in 16:9, 9:16 & 1:1 for omnichannel launch.",
      serviceType: "AD_VIDEO",
      domain: "TECH",
      aestheticPreset: "TECH",
      commercialGoal:
        "Drive pre-order click-throughs on Meta, YouTube, and launch keynotes by visually proving acoustic chamber engineering in 15 seconds.",
      deliverables: JSON.stringify([
        "30s flagship 3D product reveal master (4K)",
        "Three 15s scroll-stopping hook variations",
        "Kinetic typography captions & spatial SFX mix",
      ]),
      metricsJson: JSON.stringify({
        primaryKpi: "3.4x",
        primaryLabel: "Pre-Order Ad ROAS",
        secondaryKpi: "41%",
        secondaryLabel: "3-Second Thumbstop Rate",
        tertiaryKpi: "-27%",
        tertiaryLabel: "Cost Per Acquisition",
      }),
      sceneConfigJson: JSON.stringify({
        shape: "prism",
        primaryColor: "#06B6D4",
        secondaryColor: "#E2E8F0",
        accentColor: "#38BDF8",
        videoReel: {
          duration: "0:30",
          aspect: "16:9 / 9:16",
          hook: "40mm Titanium Driver. Zero Acoustic Distortion.",
          beats: [
            "00-04s: Macro carbon weave & sub-bass pulse reveal",
            "04-14s: Exploded 3D acoustic chamber callouts",
            "14-24s: Multi-device ANC lifestyle transitions",
            "24-30s: Bold pre-order offer & QR/URL lockup",
          ],
        },
      }),
      featured: true,
    },
    {
      slug: "zestoria-botanicals-ad-funnel",
      title: "Zestoria Botanicals · Flavor Motion Ads + D2C Bundle Site",
      tagline: "High-energy beverage ad creatives synchronized with a 3-click D2C tasting box builder.",
      serviceType: "AD_VIDEO",
      domain: "FOOD_BEV",
      aestheticPreset: "FOOD_BEV",
      commercialGoal:
        "Unify paid social video aesthetics with the landing page hero so ad clickers see the exact same color rhythm and instantly build a starter pack.",
      deliverables: JSON.stringify([
        "15s & 20s 9:16 Reels/TikTok liquid-motion spots",
        "Color-matched D2C bundle builder landing page",
        "Creator-ready motion overlay templates",
      ]),
      metricsJson: JSON.stringify({
        primaryKpi: "2.9x",
        primaryLabel: "Paid Social ROAS",
        secondaryKpi: "6.4%",
        secondaryLabel: "Landing Conversion Rate",
        tertiaryKpi: "+35%",
        tertiaryLabel: "Bundle AOV",
      }),
      sceneConfigJson: JSON.stringify({
        shape: "ribbon",
        primaryColor: "#F97316",
        secondaryColor: "#FDE047",
        accentColor: "#FB923C",
        videoReel: {
          duration: "0:15",
          aspect: "9:16 Social",
          hook: "Sparkling Yuzu & Adaptogens — Zero Crash.",
          beats: [
            "00-03s: Citrus splash slow-motion + bold kinetic hook",
            "03-09s: 3-flavor can orbit & macro nutrition callouts",
            "09-15s: Tap-to-mix 12-pack promo + 20% off CTA",
          ],
        },
      }),
      featured: true,
    },
    {
      slug: "veloce-ev-commercial-web",
      title: "Veloce Mobility · 2D Flagship & Reservation Funnel",
      tagline: "Editorial dark-mode commercial web experience built for sub-second global edge loads.",
      serviceType: "WEB_2D",
      domain: "TECH",
      aestheticPreset: "TECH",
      commercialGoal:
        "Deliver an automotive-grade visual experience on a lean 2D performance budget with instant range calculator and dealer locator.",
      deliverables: JSON.stringify([
        "Sub-second Next.js editorial commercial storefront",
        "Interactive range & charging cost estimator",
        "Deposit reservation & test-ride scheduler",
      ]),
      metricsJson: JSON.stringify({
        primaryKpi: "0.7s",
        primaryLabel: "Largest Contentful Paint",
        secondaryKpi: "+62%",
        secondaryLabel: "Test-Ride Bookings",
        tertiaryKpi: "100",
        tertiaryLabel: "SEO Audit Score",
      }),
      sceneConfigJson: JSON.stringify({
        shape: "prism",
        primaryColor: "#06B6D4",
        secondaryColor: "#E2E8F0",
        accentColor: "#38BDF8",
        uiPreview: {
          headline: "280km Urban Range. 18-Minute Fast Charge.",
          statA: "0-60 in 3.2s",
          statB: "$99 Refundable Hold",
          cta: "Reserve Test Ride",
        },
      }),
      featured: false,
    },
    {
      slug: "lumina-brand-system",
      title: "Lumina Health · Visual Identity & Design System",
      tagline: "Comprehensive clinical brand guidelines, typography system, and patient portal UI kits.",
      serviceType: "BRANDING",
      domain: "TECH",
      aestheticPreset: "SAAS",
      commercialGoal:
        "Establish elite institutional trust for a telehealth platform across patient mobile apps and investor pitch decks.",
      deliverables: JSON.stringify([
        "Vector logo mark & responsive lockups",
        "Accessible clinical color palette & typography hierarchy",
        "Figma design system UI kit with 80+ components",
        "Brand style guide documentation",
      ]),
      metricsJson: JSON.stringify({
        primaryKpi: "99.4%",
        primaryLabel: "Accessibility WCAG AAA Score",
        secondaryKpi: "3x",
        secondaryLabel: "Design-to-Dev Velocity",
      }),
      sceneConfigJson: JSON.stringify({
        shape: "sphere",
        primaryColor: "#3B82F6",
        secondaryColor: "#93C5FD",
        accentColor: "#1D4ED8",
        uiPreview: {
          headline: "Human-Centric Clinical Trust",
          statA: "WCAG AAA Compliant",
          statB: "Complete Figma Kit",
          cta: "Download Brand Deck",
        },
      }),
      featured: true,
    },
    {
      slug: "nexus-ai-support-agent",
      title: "OmniFlow · Autonomous AI Support & Routing Agent",
      tagline: "Custom RAG-powered support assistant resolving 74% of tier-1 customer inquiries instantly.",
      serviceType: "AI_AUTOMATION",
      domain: "SAAS",
      aestheticPreset: "SAAS",
      commercialGoal:
        "Reduce support queue backlog and provide instantaneous multilingual technical troubleshooting for global SaaS users.",
      deliverables: JSON.stringify([
        "Custom vector database knowledge base ingestion",
        "Context-aware LLM routing agent with human handover",
        "Embeddable chat widget with markdown & code support",
        "Analytics dashboard tracking resolution satisfaction",
      ]),
      metricsJson: JSON.stringify({
        primaryKpi: "74%",
        primaryLabel: "Tier-1 Auto-Resolution Rate",
        secondaryKpi: "< 1.2s",
        secondaryLabel: "Average Response Latency",
        tertiaryKpi: "4.9/5",
        tertiaryLabel: "User Satisfaction Score",
      }),
      sceneConfigJson: JSON.stringify({
        shape: "torusCluster",
        primaryColor: "#8B5CF6",
        secondaryColor: "#C4B5FD",
        accentColor: "#6D28D9",
        uiPreview: {
          headline: "Instantaneous AI Technical Resolution",
          statA: "74% Deflection",
          statB: "24/7 Multilingual",
          cta: "Test AI Assistant",
        },
      }),
      featured: true,
    },
  ];

  for (const item of portfolioItems) {
    await prisma.portfolioItem.upsert({
      where: { slug: item.slug },
      update: item,
      create: item,
    });
  }

  // Seed initial sample quotes & bookings
  const quote1 = await prisma.estimateQuote.upsert({
    where: { referenceCode: "YUV-2026-8410" },
    update: {},
    create: {
      referenceCode: "YUV-2026-8410",
      clientName: "Ananya Verma",
      clientEmail: "ananya@aurumjewels.co",
      company: "Aurum Fine Jewelry",
      domain: "LUXURY",
      aestheticPreset: "LUXURY",
      selectedServicesJson: JSON.stringify(["WEB_3D", "AD_VIDEO"]),
      complexityTier: "FLAGSHIP",
      addonsJson: JSON.stringify(["configurator_3d", "ecommerce", "motion_ad_pack"]),
      timelineTier: "STANDARD",
      estimatedMin: 13813,
      estimatedMax: 21735,
      estimatedWeeks: 11,
      milestonesJson: JSON.stringify([
        { stage: "01 · Brand & Commercial Architecture", percentage: 40, amountMin: 5525, amountMax: 8694 },
        { stage: "02 · Interactive Prototype & Motion Cut", percentage: 35, amountMin: 4835, amountMax: 7607 },
        { stage: "03 · Performance Polish & Launch", percentage: 25, amountMin: 3453, amountMax: 5434 },
      ]),
      notes: "Need custom WebGL diamond refraction matched with Q4 Meta video spots.",
      status: "PROPOSAL_SENT",
    },
  });

  await prisma.estimateQuote.upsert({
    where: { referenceCode: "YUV-2026-9124" },
    update: {},
    create: {
      referenceCode: "YUV-2026-9124",
      clientName: "Marcus Vance",
      clientEmail: "marcus@nexuspulse.io",
      company: "NexusPulse Cloud",
      domain: "SAAS",
      aestheticPreset: "SAAS",
      selectedServicesJson: JSON.stringify(["WEB_2D", "WEB_3D", "AD_VIDEO"]),
      complexityTier: "GROWTH",
      addonsJson: JSON.stringify(["cms_blog", "seo_analytics", "ai_voiceover"]),
      timelineTier: "RUSH",
      estimatedMin: 14500,
      estimatedMax: 22900,
      estimatedWeeks: 6,
      milestonesJson: JSON.stringify([
        { stage: "01 · Brand & Commercial Architecture", percentage: 40, amountMin: 5800, amountMax: 9160 },
        { stage: "02 · Interactive Prototype & Motion Cut", percentage: 35, amountMin: 5075, amountMax: 8015 },
        { stage: "03 · Performance Polish & Launch", percentage: 25, amountMin: 3625, amountMax: 5725 },
      ]),
      notes: "Series B announcement launch deadline in 6 weeks.",
      status: "NEW",
    },
  });

  const existingBookings = await prisma.bookingRequest.count();
  if (existingBookings === 0) {
    await prisma.bookingRequest.create({
      data: {
        quoteId: quote1.id,
        clientName: "Ananya Verma",
        clientEmail: "ananya@aurumjewels.co",
        preferredDate: "2026-12-08",
        preferredSlot: "11:00 AM",
        timezone: "IST (UTC+5:30)",
        notes: "Reviewing gem shader benchmark + holiday campaign timeline.",
        status: "SCHEDULED",
      },
    });
  }

  // Seed Client Portal projects
  const prj1 = await prisma.clientProject.upsert({
    where: { projectCode: "PRJ-LUX-101" },
    update: { budgetFormatted: "$16,400 · ₹13,94,000" },
    create: {
      projectCode: "PRJ-LUX-101",
      clientName: "Ananya Verma",
      company: "Aurum Fine Jewelry",
      title: "3D Ring Configurator + Holiday Ad Suite",
      domain: "LUXURY",
      serviceType: "WEB_3D + AD_VIDEO",
      currentStage: "PROTOTYPE",
      progressPercent: 68,
      budgetFormatted: "$16,400 · ₹13,94,000",
      milestonesJson: JSON.stringify([
        { name: "Commercial Discovery & Aesthetic DNA", status: "APPROVED", date: "Nov 14" },
        { name: "3D CAD & PBR Shader Lookdev", status: "APPROVED", date: "Nov 23" },
        { name: "Interactive WebGL Staging & 15s Ad Cut", status: "IN_REVIEW", date: "Dec 04" },
        { name: "Checkout Integration & Production Launch", status: "UPCOMING", date: "Dec 15" },
      ]),
      deliverablesJson: JSON.stringify([
        { label: "Staging 3D Ring Explorer v2.4", type: "3D Web Build", status: "Ready for Review" },
        { label: "Holiday Macro Reveal 15s (9:16 + 16:9)", type: "Ad Video", status: "Draft v1 Uploaded" },
        { label: "Mobile 2D Fallback Cards", type: "2D UI Asset", status: "Approved" },
      ]),
    },
  });

  await prisma.clientProject.upsert({
    where: { projectCode: "PRJ-SAAS-204" },
    update: { budgetFormatted: "$18,500 · ₹15,72,500" },
    create: {
      projectCode: "PRJ-SAAS-204",
      clientName: "Marcus Vance",
      company: "NexusPulse Cloud",
      title: "Series B Commercial Flagship & Launch Film",
      domain: "SAAS",
      serviceType: "WEB_2D + WEB_3D + AD_VIDEO",
      currentStage: "CONCEPT_3D",
      progressPercent: 38,
      budgetFormatted: "$18,500 · ₹15,72,500",
      milestonesJson: JSON.stringify([
        { name: "Messaging Hierarchy & Wireframe", status: "APPROVED", date: "Nov 26" },
        { name: "3D Topology Hero & Storyboard", status: "IN_REVIEW", date: "Dec 03" },
        { name: "Next.js Commercial Build + Pricing Logic", status: "UPCOMING", date: "Dec 14" },
        { name: "30s Launch Ad Master & Analytics QA", status: "UPCOMING", date: "Dec 22" },
      ]),
      deliverablesJson: JSON.stringify([
        { label: "SaaS Aesthetic-to-Commercial Wireframe", type: "2D Strategy", status: "Approved" },
        { label: "Kinetic Node Cluster Shader Study", type: "3D Concept", status: "Ready for Review" },
        { label: "30s Launch Film Script & Animatic", type: "Ad Video", status: "In Progress" },
      ]),
    },
  });

  const existingRevisions = await prisma.revisionNote.count({
    where: { projectId: prj1.id },
  });
  if (existingRevisions === 0) {
    await prisma.revisionNote.createMany({
      data: [
        {
          projectId: prj1.id,
          milestoneName: "3D CAD & PBR Shader Lookdev",
          author: "Ananya Verma (Client)",
          comment: "Slightly warmer 18K rose gold reflection on the bezel edge looks spot on.",
          status: "RESOLVED",
        },
        {
          projectId: prj1.id,
          milestoneName: "Interactive WebGL Staging & 15s Ad Cut",
          author: "Ananya Verma (Client)",
          comment: "Can we make the 'Reserve Size & Engraving' CTA sticky on mobile right beneath the 3D canvas?",
          status: "OPEN",
        },
      ],
    });
  }

  console.log("Yuvanika Studio database seeded successfully.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
