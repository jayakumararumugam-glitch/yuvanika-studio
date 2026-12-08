import { describe, it, expect } from "vitest";
import { calculateEstimate, formatCurrency, formatINR, toInr } from "./calculator";
import { CreateQuoteSchema } from "../validation";

describe("Yuvanika Studio Pricing & Timeline Engine", () => {
  it("calculates single-service launchpad estimate accurately", () => {
    const result = calculateEstimate({
      domain: "LUXURY",
      services: ["WEB_3D"],
      complexity: "LAUNCHPAD",
      addons: [],
      timeline: "STANDARD",
    });

    expect(result.bundleDiscountRate).toBe(0);
    expect(result.totalMin).toBe(4200);
    expect(result.totalMax).toBe(6800);
    expect(result.estimatedWeeks).toBe(4);
    expect(result.milestones).toHaveLength(3);
    const milestoneMinSum = result.milestones.reduce((a, m) => a + m.amountMin, 0);
    expect(milestoneMinSum).toBe(result.totalMin);
  });

  it("applies 10% bundle discount for 2 services and 15% for all 3", () => {
    const twoServices = calculateEstimate({
      domain: "SAAS",
      services: ["WEB_3D", "WEB_2D"],
      complexity: "LAUNCHPAD",
      addons: [],
      timeline: "STANDARD",
    });
    expect(twoServices.bundleDiscountRate).toBe(0.1);
    expect(twoServices.bundleDiscountMin).toBe(640);

    const threeServices = calculateEstimate({
      domain: "TECH",
      services: ["WEB_3D", "WEB_2D", "AD_VIDEO"],
      complexity: "LAUNCHPAD",
      addons: [],
      timeline: "STANDARD",
    });
    expect(threeServices.bundleDiscountRate).toBe(0.15);
    expect(threeServices.bundleDiscountMin).toBe(1200);
  });

  it("applies rush premium and compresses timeline", () => {
    const standard = calculateEstimate({
      domain: "REAL_ESTATE",
      services: ["WEB_3D", "AD_VIDEO"],
      complexity: "GROWTH",
      addons: ["configurator_3d"],
      timeline: "STANDARD",
    });

    const rush = calculateEstimate({
      domain: "REAL_ESTATE",
      services: ["WEB_3D", "AD_VIDEO"],
      complexity: "GROWTH",
      addons: ["configurator_3d"],
      timeline: "RUSH",
    });

    expect(rush.totalMin).toBeGreaterThan(standard.totalMin);
    expect(rush.rushPremiumMin).toBeGreaterThan(0);
    expect(rush.estimatedWeeks).toBeLessThan(standard.estimatedWeeks);
  });

  it("validates quote intake payloads with Zod", () => {
    const valid = CreateQuoteSchema.safeParse({
      clientName: "Aarav Mehta",
      clientEmail: "aarav@lumina.io",
      company: "Lumina Audio",
      domain: "TECH",
      aestheticPreset: "TECH",
      services: ["WEB_3D", "AD_VIDEO"],
      complexity: "GROWTH",
      addons: ["configurator_3d"],
      timeline: "STANDARD",
      notes: "Q1 product launch",
    });
    expect(valid.success).toBe(true);

    const invalid = CreateQuoteSchema.safeParse({
      clientName: "A",
      clientEmail: "not-an-email",
      company: "",
      domain: "TECH",
      aestheticPreset: "TECH",
      services: [],
      complexity: "GROWTH",
      timeline: "STANDARD",
    });
    expect(invalid.success).toBe(false);
  });

  it("formats dual USD and INR pricing accurately", () => {
    expect(toInr(4200)).toBe(357000);
    expect(formatCurrency(4200)).toBe("$4,200");
    expect(formatINR(4200)).toBe("₹3,57,000");
  });
});
