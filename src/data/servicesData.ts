export interface ServicePricingTier {
  name: string;
  priceInr: string;
  badge: string;
  description: string;
  costType: string;
  recurringNote?: string;
}

export interface ServiceDetail {
  slug: string;
  title: string;
  eyebrow: string;
  subtitle: string;
  description: string;
  iconName: string;
  capabilities: { title: string; description: string }[];
  benefits: { title: string; description: string }[];
  deliverables: string[];
  processSteps: { step: string; title: string; description: string }[];
  pricingTiers: ServicePricingTier[];
  faqs: { question: string; answer: string }[];
  serviceTypeFilter: string;
}

export const SERVICES_DATA: Record<string, ServiceDetail> = {
  "website-design": {
    slug: "website-design",
    title: "Website Design & Development",
    eyebrow: "Service 01 · Digital Engineering",
    subtitle: "High-performance web platforms engineered for speed and conversion.",
    description: "Bespoke marketing sites, corporate platforms, e-commerce stores, and Next.js web apps.",
    iconName: "Globe",
    capabilities: [
      { title: "Business Websites", description: "Responsive marketing presence for lead generation." },
      { title: "Corporate Websites", description: "Enterprise architecture with secure CMS workflows." },
      { title: "E-commerce Development", description: "Storefronts with fast checkout and secure gateways." },
      { title: "Landing Pages", description: "Conversion-optimized campaigns for ad traffic." },
      { title: "Custom Web Applications", description: "Tailored SaaS products and dashboards." },
      { title: "Website Maintenance & Optimisation", description: "Core Web Vitals tuning and security updates." },
    ],
    benefits: [
      { title: "Sub-Second Edge Loads", description: "Optimized asset delivery for instant page loads." },
      { title: "Conversion Focus", description: "Strategic layout and frictionless CTAs." },
      { title: "Modular Architecture", description: "Clean Next.js foundations built to scale." },
    ],
    deliverables: ["Responsive web app", "Figma design system", "CMS integration", "SEO schema", "Lighthouse optimization", "Deployment pipeline"],
    processSteps: [
      { step: "01", title: "Discovery", description: "Analyzing goals and architecture." },
      { step: "02", title: "Prototyping", description: "High-fidelity Figma prototypes." },
      { step: "03", title: "Engineering", description: "Clean Next.js code and API integration." },
      { step: "04", title: "Launch", description: "Testing and deployment." },
    ],
    pricingTiers: [
      { name: "Starter", priceInr: "₹15,000+", badge: "Launchpad", description: "Essential responsive website.", costType: "One-time setup", recurringNote: "Hosting: ₹2,500/mo optional" },
      { name: "Business", priceInr: "₹35,000+", badge: "Growth", description: "Multi-page corporate site with CMS.", costType: "One-time setup", recurringNote: "Hosting: ₹3,500/mo optional" },
      { name: "Advanced", priceInr: "₹75,000+", badge: "Scale", description: "Custom web application or portal.", costType: "One-time implementation", recurringNote: "Hosting: ₹5,000/mo optional" },
      { name: "E-commerce", priceInr: "₹1,20,000+", badge: "Flagship", description: "Full store with secure checkout.", costType: "One-time setup", recurringNote: "Maintenance: ₹6,500/mo optional" },
    ],
    faqs: [
      { question: "What is included?", answer: "UX wireframing, UI development, CMS integration, and SEO setup." },
      { question: "Do you handle hosting?", answer: "Yes, optional managed hosting and retainers are available." },
      { question: "Timelines?", answer: "Typically 2 to 6 weeks." },
    ],
    serviceTypeFilter: "WEB_2D",
  },
  "3d-interactive": {
    slug: "3d-interactive",
    title: "3D & Interactive Experiences",
    eyebrow: "Service 02 · Spatial Web",
    subtitle: "Real-time WebGL product stages and spatial configurators.",
    description: "High-performance 3D web experiences using Three.js for tactile inspection.",
    iconName: "Box",
    capabilities: [
      { title: "3D Product Visualisation", description: "Photorealistic 3D asset modeling and lighting." },
      { title: "Interactive 3D Experiences", description: "Rotational controls and animated hotspots." },
      { title: "Web-Based 3D Presentations", description: "Immersive pitch decks delivered via URL." },
      { title: "Immersive Product Showcases", description: "Virtual showrooms and floorplates." },
      { title: "3D Website Integration", description: "Embedding WebGL hero scenes with mobile fallbacks." },
    ],
    benefits: [
      { title: "High Engagement", description: "3D keeps visitors engaged 3x longer." },
      { title: "Mobile Optimized", description: "Lightweight asset compression for smooth rendering." },
      { title: "Direct Conversion", description: "Wiring 3D customizers to checkout." },
    ],
    deliverables: ["Optimized WebGL assets", "Three.js shaders", "Interactive controls", "Mobile 2D fallbacks", "Next.js integration", "Performance audit"],
    processSteps: [
      { step: "01", title: "Modeling", description: "Optimizing topology for web." },
      { step: "02", title: "WebGL", description: "Programming lighting and hotspots." },
      { step: "03", title: "UI Wiring", description: "Building variant selectors." },
      { step: "04", title: "Testing", description: "Cross-device GPU testing." },
    ],
    pricingTiers: [
      { name: "Product Visuals", priceInr: "₹15,000+", badge: "Launchpad", description: "Single 3D asset render & viewer.", costType: "One-time setup" },
      { name: "Interactive Experience", priceInr: "₹50,000+", badge: "Growth", description: "Custom WebGL scene with swappers.", costType: "One-time implementation", recurringNote: "Streaming: ₹4,000/mo optional" },
      { name: "3D Website Integration", priceInr: "₹75,000+", badge: "Advanced", description: "Full website integration with 3D hero.", costType: "One-time implementation" },
      { name: "Custom Immersive Experience", priceInr: "₹1,50,000+", badge: "Flagship", description: "Bespoke showroom with backend pricing.", costType: "Project based", recurringNote: "Hosting: ₹7,500/mo optional" },
    ],
    faqs: [
      { question: "Need plugins?", answer: "No, runs natively via WebGL." },
      { question: "Mobile handling?", answer: "Automatic 2D image fallbacks." },
      { question: "Accepted formats?", answer: "CAD files, OBJ, FBX, STEP." },
    ],
    serviceTypeFilter: "WEB_3D",
  },
  "ai-video": {
    slug: "ai-video",
    title: "AI Video & Creative Production",
    eyebrow: "Service 03 · Cinema Ad Suite",
    subtitle: "Photoreal commercial ad films and promotional spots.",
    description: "Combining AI video generation pipelines, motion design, and cinematic sound.",
    iconName: "Video",
    capabilities: [
      { title: "AI Promotional Videos", description: "High-velocity promotional spots driven by AI." },
      { title: "Product Advertisements", description: "Macro light-caustic reveal ads for social." },
      { title: "Cinematic Brand Films", description: "Narrative brand films establishing resonance." },
      { title: "Social Media Videos", description: "Multi-aspect ratio cuts (16:9, 9:16, 1:1)." },
      { title: "Creative Video Campaigns", description: "Cohesive multi-video launch series." },
    ],
    benefits: [
      { title: "Cinematic Quality", description: "Hollywood-grade ads without studio budgets." },
      { title: "Omnichannel Cuts", description: "Simultaneous exports for YouTube, Reels, and LinkedIn." },
      { title: "Rapid Turnaround", description: "Produce fresh variants in days." },
    ],
    deliverables: ["4K/1080p video master", "Multi-aspect ratio exports", "Voiceover & sound mixing", "Kinetic captions & SRT", "Raw storyboards"],
    processSteps: [
      { step: "01", title: "Storyboarding", description: "Defining hooks and narrative beats." },
      { step: "02", title: "AI Generation", description: "Synthesizing photoreal sequences." },
      { step: "03", title: "Editing", description: "Color grading and audio design." },
      { step: "04", title: "Export", description: "Rendering platform deliverables." },
    ],
    pricingTiers: [
      { name: "Short Promotional Video", priceInr: "₹5,000+", badge: "Launchpad", description: "15-second teaser for social.", costType: "One-time setup" },
      { name: "Product Advertisement", priceInr: "₹12,000+", badge: "Growth", description: "30-second polished commercial.", costType: "One-time setup" },
      { name: "Cinematic Brand Film", priceInr: "₹25,000+", badge: "Advanced", description: "60-second narrative film with CGI.", costType: "One-time implementation" },
      { name: "Campaign Package", priceInr: "₹40,000+", badge: "Flagship", description: "Suite of 4+ ad creatives.", costType: "Project based" },
    ],
    faqs: [
      { question: "Voiceovers?", answer: "Human voiceovers and AI synthesis in multiple languages." },
      { question: "Formats?", answer: "MP4 in 4K/1080p across 16:9, 9:16, 1:1." },
      { question: "Revisions?", answer: "Comprehensive review rounds included." },
    ],
    serviceTypeFilter: "AD_VIDEO",
  },
  "branding-design": {
    slug: "branding-design",
    title: "Branding & Digital Design",
    eyebrow: "Service 04 · Visual Identity",
    subtitle: "Distinctive brand identities, design systems, and marketing collateral.",
    description: "Visual identity systems, typography guidelines, pitch decks, and digital ads.",
    iconName: "Palette",
    capabilities: [
      { title: "Logo Design", description: "Timeless logomarks and logotypes." },
      { title: "Brand Identity", description: "Complete visual systems and guidelines." },
      { title: "Marketing Creatives", description: "Visual assets for email and digital banners." },
      { title: "Social Media Design", description: "Cohesive social templates and post assets." },
      { title: "Corporate Presentations", description: "Investor pitch decks and sales presentations." },
      { title: "Digital Advertising Creatives", description: "Display ads and social visuals." },
    ],
    benefits: [
      { title: "Positioning", description: "Stand out with a cohesive visual identity." },
      { title: "Guidelines", description: "Comprehensive digital style guides." },
      { title: "Conversion-Driven", description: "Designs optimized for engagement." },
    ],
    deliverables: ["Vector logo files (SVG/EPS/AI)", "Brand guidelines PDF", "Color & typography guide", "Social media templates", "Pitch deck template"],
    processSteps: [
      { step: "01", title: "Discovery", description: "Exploring core values and audience." },
      { step: "02", title: "Concepts", description: "Developing visual directions." },
      { step: "03", title: "Refinement", description: "Fleshing out brand system." },
      { step: "04", title: "Delivery", description: "Packaging source files and guidelines." },
    ],
    pricingTiers: [
      { name: "Logo Design", priceInr: "₹5,000+", badge: "Launchpad", description: "Professional logomark and wordmark.", costType: "One-time setup" },
      { name: "Brand Identity", priceInr: "₹15,000+", badge: "Growth", description: "Complete visual identity system.", costType: "One-time setup" },
      { name: "Social Media Package", priceInr: "₹8,000+", badge: "Starter", description: "Custom social templates and banners.", costType: "One-time setup" },
      { name: "Corporate Presentation", priceInr: "₹7,500+", badge: "Starter", description: "Professional 15-slide pitch deck.", costType: "One-time setup" },
    ],
    faqs: [
      { question: "Formats?", answer: "SVG, EPS, AI, PDF, and high-res PNG." },
      { question: "Copyright?", answer: "Full IP ownership transferred upon completion." },
      { question: "Rebrands?", answer: "Yes, modernizing existing identities." },
    ],
    serviceTypeFilter: "WEB_2D",
  },
  "ai-automation": {
    slug: "ai-automation",
    title: "AI Solutions & Automation",
    eyebrow: "Service 05 · Intelligent Systems",
    subtitle: "Custom AI chatbots, voice agents, and workflow automation.",
    description: "Deploying custom AI solutions and automated workflows to scale operations.",
    iconName: "Cpu",
    capabilities: [
      { title: "AI Chatbots", description: "Context-aware conversational assistants for support." },
      { title: "AI Voice Agents", description: "Natural voice bots for inbound/outbound calls." },
      { title: "Workflow Automation", description: "Connecting SaaS tools and CRMs." },
      { title: "Business Process Automation", description: "Pipelines for document processing and routing." },
      { title: "AI Integrations", description: "Embedding LLM capabilities into software." },
      { title: "Custom AI Applications", description: "Bespoke software built around specialized models." },
    ],
    benefits: [
      { title: "24/7 Operations", description: "Handle inquiries and lead qualification anytime." },
      { title: "Cost Reduction", description: "Eliminate manual data entry and overhead." },
      { title: "Seamless Integration", description: "Connect agents directly into CRM and Slack." },
    ],
    deliverables: ["Configured AI chatbot/agent", "Knowledge base ingestion", "Automated workflow pipelines", "CRM synchronization", "Admin analytics dashboard", "Documentation"],
    processSteps: [
      { step: "01", title: "Audit", description: "Analyzing operational bottlenecks." },
      { step: "02", title: "Training", description: "Configuring LLMs and guardrails." },
      { step: "03", title: "Integration", description: "Connecting APIs and widgets." },
      { step: "04", title: "Deployment", description: "Going live with monitoring." },
    ],
    pricingTiers: [
      { name: "Basic Chatbot", priceInr: "₹15,000+", badge: "Launchpad", description: "Knowledge-base chatbot embedded on site.", costType: "One-time implementation", recurringNote: "API usage: ~₹1,500/mo optional" },
      { name: "Workflow Automation", priceInr: "₹15,000+", badge: "Growth", description: "Automated multi-app workflow pipelines.", costType: "One-time implementation" },
      { name: "AI Voice Agent", priceInr: "₹30,000+", badge: "Advanced", description: "Conversational voice agent for phone calls.", costType: "One-time implementation", recurringNote: "Telephony API usage variable" },
      { name: "Custom AI Integration", priceInr: "₹40,000+", badge: "Flagship", description: "Bespoke AI-powered application feature.", costType: "Project based", recurringNote: "API usage variable" },
    ],
    faqs: [
      { question: "Integrations?", answer: "Websites, WhatsApp, Slack, Telegram, and CRMs." },
      { question: "Accuracy?", answer: "RAG trained on verified docs exceeds 95%." },
      { question: "API costs?", answer: "One-time implementation covers setup; API usage billed based on volume." },
    ],
    serviceTypeFilter: "WEB_2D",
  },


};
