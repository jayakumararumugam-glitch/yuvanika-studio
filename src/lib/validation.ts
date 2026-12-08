import { z } from "zod";

export const DomainEnum = z.enum([
  "LUXURY",
  "SAAS",
  "REAL_ESTATE",
  "TECH",
  "FOOD_BEV",
]);

export const ServiceEnum = z.enum(["WEB_3D", "WEB_2D", "AD_VIDEO"]);

export const ComplexityEnum = z.enum(["LAUNCHPAD", "GROWTH", "FLAGSHIP"]);

export const TimelineEnum = z.enum(["STANDARD", "RUSH"]);

export const CreateQuoteSchema = z.object({
  clientName: z.string().trim().min(2, "Name must be at least 2 characters"),
  clientEmail: z.string().trim().email("Please enter a valid work email"),
  company: z.string().trim().min(2, "Company or brand name is required"),
  domain: DomainEnum,
  aestheticPreset: DomainEnum,
  services: z.array(ServiceEnum).min(1, "Select at least one service"),
  complexity: ComplexityEnum,
  addons: z.array(z.string()).default([]),
  timeline: TimelineEnum,
  notes: z.string().trim().max(2000).optional().default(""),
  booking: z
    .object({
      preferredDate: z.string().min(4),
      preferredSlot: z.string().min(2),
      timezone: z.string().min(2),
    })
    .optional(),
});

export const CreateRevisionSchema = z.object({
  milestoneName: z.string().trim().min(2),
  author: z.string().trim().min(2).max(100),
  comment: z.string().trim().min(5, "Please describe the requested adjustment").max(1500),
});

export const ApproveMilestoneSchema = z.object({
  milestoneIndex: z.number().int().min(0).max(10),
});

export const UpdateQuoteStatusSchema = z.object({
  status: z.enum(["NEW", "REVIEWING", "PROPOSAL_SENT", "WON", "ARCHIVED"]),
});

export const UpdateProjectStageSchema = z.object({
  currentStage: z.enum([
    "DISCOVERY",
    "CONCEPT_3D",
    "PROTOTYPE",
    "REVISION",
    "LAUNCHED",
  ]),
  progressPercent: z.number().int().min(0).max(100),
});

export const CreatePortfolioSchema = z.object({
  title: z.string().trim().min(3),
  tagline: z.string().trim().min(5),
  serviceType: ServiceEnum,
  domain: DomainEnum,
  aestheticPreset: DomainEnum,
  commercialGoal: z.string().trim().min(5),
  deliverables: z.array(z.string().trim().min(2)).min(1),
  kpiLabel: z.string().trim().min(2),
  kpiValue: z.string().trim().min(1),
  featured: z.boolean().default(false),
});
