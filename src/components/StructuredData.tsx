export function StructuredData() {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Yuvanika Studio",
    "url": "https://yuvanika.com",
    "logo": "https://yuvanika.com/icon.png",
    "image": "https://yuvanika.com/og-image.jpg",
    "description": "Full-service Creative, Digital and Technology agency serving India and international brands across Website Design & Development, 3D & Interactive Experiences, AI Video Production, Branding, and AI Automation.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Bengaluru",
      "addressRegion": "Karnataka",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 12.9716,
      "longitude": 77.5946
    },
    "telephone": "+91 90030 18945",
    "priceRange": "$$",
    "areaServed": ["India", "United States", "United Kingdom", "United Arab Emirates", "Singapore"],
    "department": [
      {
        "@type": "Organization",
        "name": "Yuvanika Creative",
        "description": "Cinematic motion design, AI ad production, brand identity systems, and visual storytelling."
      },
      {
        "@type": "Organization",
        "name": "Yuvanika Digital",
        "description": "High-performance 3D WebGL experiences, Next.js web platforms, and e-commerce engineering."
      },
      {
        "@type": "Organization",
        "name": "Yuvanika Intelligence",
        "description": "Custom AI workflows, voice/chat agents, and intelligent operational automation."
      }
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Yuvanika Studio",
    "url": "https://yuvanika.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://yuvanika.com/work?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
