"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Check,
  Sparkles,
  Calendar,
  Clock,
  ArrowRight,
  Copy,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";
import {
  DOMAIN_AESTHETICS,
  DOMAIN_LIST,
  type DomainId,
  type ServiceType,
} from "@/lib/aesthetics";
import {
  SERVICE_CATALOG,
  COMPLEXITY_MULTIPLIERS,
  ADDON_CATALOG,
  calculateEstimate,
  formatDualRange,
  type ComplexityTier,
  type TimelineTier,
} from "@/lib/pricing/calculator";

interface EstimatorWizardProps {
  initialDomain?: string;
  initialService?: string;
  initialTier?: string;
}

interface QuoteSubmissionResult {
  quote: {
    referenceCode: string;
    estimatedWeeks: number;
    clientName: string;
    company: string;
    complexityTier: string;
  };
  booking?: {
    preferredDate: string;
    preferredSlot: string;
    timezone: string;
  } | null;
}

export function EstimatorWizard({
  initialDomain,
  initialService,
  initialTier,
}: EstimatorWizardProps) {
  const validDomain: DomainId =
    initialDomain && initialDomain in DOMAIN_AESTHETICS
      ? (initialDomain as DomainId)
      : "LUXURY";

  const preset = DOMAIN_AESTHETICS[validDomain];

  const validInitialServices: ServiceType[] =
    initialService &&
    (initialService === "WEB_3D" ||
      initialService === "WEB_2D" ||
      initialService === "AD_VIDEO")
      ? [initialService]
      : preset.recommendedServices;

  const validInitialTier: ComplexityTier =
    initialTier === "LAUNCHPAD" ||
    initialTier === "GROWTH" ||
    initialTier === "FLAGSHIP"
      ? initialTier
      : preset.recommendedComplexity;

  const [domain, setDomain] = useState<DomainId>(validDomain);
  const [services, setServices] = useState<ServiceType[]>(validInitialServices);
  const [complexity, setComplexity] = useState<ComplexityTier>(validInitialTier);
  const [addons, setAddons] = useState<string[]>(preset.recommendedAddons);
  const [timeline, setTimeline] = useState<TimelineTier>("STANDARD");

  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [company, setCompany] = useState("");
  const [notes, setNotes] = useState("");
  const [includeBooking, setIncludeBooking] = useState(true);
  const [preferredDate, setPreferredDate] = useState("2026-12-10");
  const [preferredSlot, setPreferredSlot] = useState("11:00 AM");
  const [timezone, setTimezone] = useState("IST (UTC+5:30)");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<QuoteSubmissionResult | null>(null);
  const [copied, setCopied] = useState(false);

  const activePreset = DOMAIN_AESTHETICS[domain];

  const applyRecommendedPreset = () => {
    const rec = DOMAIN_AESTHETICS[domain];
    setServices(rec.recommendedServices);
    setComplexity(rec.recommendedComplexity);
    setAddons(rec.recommendedAddons);
  };

  const toggleService = (service: ServiceType) => {
    setServices((prev) => {
      if (prev.includes(service)) {
        if (prev.length === 1) return prev;
        return prev.filter((s) => s !== service);
      }
      return [...prev, service];
    });
  };

  const toggleAddon = (addonId: string) => {
    setAddons((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  };

  const breakdown = useMemo(() => {
    return calculateEstimate({
      domain,
      services,
      complexity,
      addons,
      timeline,
    });
  }, [domain, services, complexity, addons, timeline]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientName,
          clientEmail,
          company,
          domain,
          aestheticPreset: domain,
          services,
          complexity,
          addons,
          timeline,
          notes,
          booking: includeBooking
            ? {
                preferredDate,
                preferredSlot,
                timezone,
              }
            : undefined,
        }),
      });

      const json = await response.json();
      if (!response.ok) {
        setErrorMsg(json.error ?? "Please verify all fields and try again.");
        return;
      }

      setSubmitted({
        quote: json.quote,
        booking: json.booking,
      });
    } catch {
      setErrorMsg("Network error while saving your scope brief. Please retry.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-3xl rounded-3xl border-2 border-emerald-300 bg-white p-8 shadow-xl shadow-emerald-500/10">
        <div className="flex items-center gap-3 text-emerald-700">
          <CheckCircle2 className="h-7 w-7" />
          <span className="font-mono-code text-xs font-semibold uppercase tracking-widest">
            Scope Brief &amp; Proposal Request Confirmed
          </span>
        </div>

        <h2 className="mt-4 font-display text-3xl font-bold text-slate-950">
          Thank you, {submitted.quote.clientName}. Your Yuvanika Studio brief is locked.
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          We have saved the aesthetic and starter tier scope for{" "}
          <strong className="text-slate-950">{submitted.quote.company}</strong>.
          Our studio will prepare a custom tailored proposal following review.
        </p>

        <div className="mt-6 rounded-2xl border border-indigo-200 bg-gradient-to-r from-violet-50 to-amber-50 p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-indigo-700">
              Brief Reference Code
            </p>
            <p className="mt-1 font-mono-code text-2xl font-bold text-violet-900">
              {submitted.quote.referenceCode}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(submitted.quote.referenceCode);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-white px-3.5 py-2 text-xs font-semibold text-indigo-900 hover:bg-indigo-50"
          >
            <Copy className="h-3.5 w-3.5" />
            {copied ? "Copied!" : "Copy Code"}
          </button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Selected Starter Tier &amp; Cadence</p>
            <p className="mt-1 font-display text-xl font-bold text-slate-950">
              {submitted.quote.complexityTier} Tier
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Estimated Delivery Cadence: ~{submitted.quote.estimatedWeeks} weeks
            </p>
          </div>

          {submitted.booking && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Discovery Call Reserved</p>
              <p className="mt-1 font-display text-base font-semibold text-slate-950">
                {submitted.booking.preferredDate} · {submitted.booking.preferredSlot}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Timezone: {submitted.booking.timezone}
              </p>
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/offerings"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:opacity-95"
          >
            Review Scope Boundaries
            <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setSubmitted(null)}
            className="rounded-xl border border-indigo-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 hover:bg-indigo-50"
          >
            Configure Another Brief
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left 7 Columns: Configuration Controls */}
      <div className="col-span-1 min-w-0 lg:col-span-7 space-y-8">
        {/* 1. Industry Domain & Aesthetic Connection */}
        <section className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <span className="font-mono-code text-xs font-semibold uppercase tracking-widest text-violet-700">
                Step 01 · Industry Aesthetic DNA
              </span>
              <h2 className="mt-1 font-display text-xl font-bold text-slate-950">
                Choose Your Business Domain
              </h2>
            </div>
            <button
              type="button"
              onClick={applyRecommendedPreset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-800 hover:bg-violet-100"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Apply {activePreset.shortLabel} Recommended Stack
            </button>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-3">
            {DOMAIN_LIST.map((item) => {
              const selected = item.id === domain;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDomain(item.id)}
                  className={`rounded-xl border p-3.5 text-left transition ${
                    selected
                      ? "border-violet-500 bg-violet-50/70 shadow-xs"
                      : "border-slate-200 bg-white hover:border-indigo-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="h-3.5 w-3.5 rounded-full"
                      style={{ backgroundColor: item.primaryColor }}
                    />
                    {selected && <Check className="h-4 w-4 text-violet-700" />}
                  </div>
                  <p className="mt-2 font-display text-sm font-bold text-slate-950">
                    {item.shortLabel}
                  </p>
                  <p className="text-[11px] text-slate-500">{item.industryTag}</p>
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Commercial Bridge:{" "}
            <span className="font-medium text-slate-800">
              {activePreset.conversionMechanism}
            </span>
          </p>
        </section>

        {/* 2. Service Selection */}
        <section className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <span className="font-mono-code text-xs font-semibold uppercase tracking-widest text-fuchsia-700">
                Step 02 · Studio Offerings
              </span>
              <h2 className="mt-1 font-display text-xl font-bold text-slate-950">
                Select Offerings (Combine 3D Web + AI Ads for Seamless Continuity)
              </h2>
            </div>
            {services.length >= 2 && (
              <span className="rounded-full bg-emerald-100 border border-emerald-300 px-3 py-1 font-mono-code text-xs font-semibold text-emerald-800">
                Shared 3D Pipeline Synergy
              </span>
            )}
          </div>

          <div className="grid gap-3">
            {(Object.keys(SERVICE_CATALOG) as ServiceType[]).map((key) => {
              const svc = SERVICE_CATALOG[key];
              const active = services.includes(key);
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => toggleService(key)}
                  className={`flex items-start justify-between gap-4 rounded-xl border p-4 text-left transition ${
                    active
                      ? "border-amber-400 bg-amber-50/70 shadow-xs"
                      : "border-slate-200 bg-white hover:border-indigo-300"
                  }`}
                >
                  <div>
                    <span className="font-display text-base font-bold text-slate-950">
                      {svc.label}
                    </span>
                    <p className="mt-1 text-xs text-slate-600">{svc.description}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 font-mono-code text-[11px] font-semibold text-slate-800">
                      ~{svc.baseWeeks} wks base
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 3. Starter Package Tier & Add-ons */}
        <section className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono-code text-xs font-semibold uppercase tracking-widest text-cyan-700">
                Step 03 · Starter Package Tier &amp; Capabilities
              </span>
              <h2 className="mt-1 font-display text-xl font-bold text-slate-950">
                Select Starter Tier &amp; Optional Scope Extensions
              </h2>
            </div>
            <Link
              href="/offerings"
              className="text-xs font-semibold text-violet-700 hover:underline"
            >
              Review Scope Boundaries →
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {(Object.keys(COMPLEXITY_MULTIPLIERS) as ComplexityTier[]).map((tierKey) => {
              const tier = COMPLEXITY_MULTIPLIERS[tierKey];
              const selected = complexity === tierKey;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setComplexity(tier.id)}
                  className={`rounded-xl border p-3.5 text-left transition ${
                    selected
                      ? "border-indigo-600 bg-indigo-50/80 shadow-xs"
                      : "border-slate-200 bg-white hover:border-indigo-300"
                  }`}
                >
                  <p className="font-display text-sm font-bold text-slate-950">
                    {tier.label}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">{tier.subtitle}</p>
                </button>
              );
            })}
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {ADDON_CATALOG.map((addon) => {
              const active = addons.includes(addon.id);
              return (
                <button
                  key={addon.id}
                  type="button"
                  onClick={() => toggleAddon(addon.id)}
                  className={`flex items-start justify-between gap-2 rounded-xl border p-3 text-left transition ${
                    active
                      ? "border-cyan-500 bg-cyan-50/70 shadow-xs"
                      : "border-slate-200 bg-white hover:border-cyan-300"
                  }`}
                >
                  <div>
                    <p className="text-xs font-semibold text-slate-950">{addon.label}</p>
                    <p className="mt-0.5 text-[11px] text-slate-600">
                      {addon.description}
                    </p>
                  </div>
                  <span className="font-mono-code text-[10px] font-semibold text-cyan-800 shrink-0">
                    {active ? "Included" : "Optional"}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Timeline Speed */}
          <div className="grid gap-3 sm:grid-cols-2 pt-2">
            {(["STANDARD", "RUSH"] as TimelineTier[]).map((t) => {
              const selected = timeline === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTimeline(t)}
                  className={`flex items-center justify-between rounded-xl border p-3.5 text-left transition ${
                    selected
                      ? "border-orange-400 bg-orange-50/70 shadow-xs"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-950">
                      {t === "STANDARD" ? "Standard Studio Cadence" : "Priority Rush Sprint"}
                    </p>
                    <p className="text-xs text-slate-600">
                      {t === "STANDARD"
                        ? "Balanced art direction & QA cycles"
                        : "Dedicated parallel squad (~30% faster delivery)"}
                    </p>
                  </div>
                  <Clock className="h-4 w-4 text-orange-600 shrink-0" />
                </button>
              );
            })}
          </div>
        </section>

        {/* 4. Client Brief & Discovery Call */}
        <section className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm space-y-4">
          <div>
            <span className="font-mono-code text-xs font-semibold uppercase tracking-widest text-rose-600">
              Step 04 · Project Brief &amp; Booking
            </span>
            <h2 className="mt-1 font-display text-xl font-bold text-slate-950">
              Submit Your Scope Brief &amp; Reserve Discovery Call
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g. Aarav Mehta"
                className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Work Email *
              </label>
              <input
                type="email"
                required
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                placeholder="aarav@company.com"
                className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Business / Brand Name *
            </label>
            <input
              type="text"
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Lumina Acoustics"
              className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Commercial Goals &amp; Aesthetic Notes
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Tell us about your 3D models, target ad channels, and launch goals..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-4 space-y-3">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={includeBooking}
                onChange={(e) => setIncludeBooking(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-violet-600"
              />
              <span className="text-sm font-medium text-slate-900 flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-violet-600" />
                Also reserve a 25-minute Creative + Commercial Discovery Call
              </span>
            </label>

            {includeBooking && (
              <div className="grid gap-3 sm:grid-cols-3 pt-2">
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    Time Slot
                  </label>
                  <select
                    value={preferredSlot}
                    onChange={(e) => setPreferredSlot(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
                  >
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="02:30 PM">02:30 PM</option>
                    <option value="04:30 PM">04:30 PM</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    Timezone
                  </label>
                  <select
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
                  >
                    <option value="IST (UTC+5:30)">IST (UTC+5:30)</option>
                    <option value="EST (UTC-5)">EST (UTC-5)</option>
                    <option value="PST (UTC-8)">PST (UTC-8)</option>
                    <option value="GMT (UTC+0)">GMT (UTC+0)</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {errorMsg && (
            <div className="flex items-center gap-2 rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs text-rose-800">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-orange-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-fuchsia-500/20 transition hover:opacity-95 disabled:opacity-60"
          >
            {submitting
              ? "Submitting Project Scope..."
              : "Submit Scope Brief & Request Custom Proposal"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </section>
      </div>

      {/* Right 5 Columns: Live Sticky Scope & Milestone Summary (No Public Prices) */}
      <aside className="col-span-1 min-w-0 lg:col-span-5">
        <div className="sticky top-24 rounded-3xl border border-indigo-200 bg-white p-6 shadow-xl shadow-indigo-500/10 space-y-6">
          <div>
            <span className="font-mono-code text-xs font-semibold uppercase tracking-widest text-violet-700">
              Selected Starter Package Scope
            </span>
            <div className="mt-2 flex items-start justify-between gap-2">
              <div>
                <p className="font-display text-2xl font-bold text-slate-950">
                  {COMPLEXITY_MULTIPLIERS[complexity].label} Tier
                </p>
                <p className="mt-1 text-xs font-medium text-indigo-700">
                  Custom Proposal Provided After Brief Review
                </p>
              </div>
              <span className="rounded-lg bg-amber-100 border border-amber-200 px-2.5 py-1 font-mono-code text-xs font-semibold text-amber-900 shrink-0">
                ~{breakdown.estimatedWeeks} weeks
              </span>
            </div>

            {/* Enhanced Indicative Cost & Dual Currency Display */}
            <div className="mt-4 rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50/80 to-indigo-50/50 p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-violet-800">
                  Indicative Project Estimate
                </span>
                <span className="rounded-full bg-violet-200/70 px-2 py-0.5 text-[10px] font-semibold text-violet-900">
                  Non-Binding Baseline
                </span>
              </div>
              <p className="mt-1.5 font-display text-xl font-bold text-slate-950">
                {formatDualRange(breakdown.totalMin, breakdown.totalMax).usd}
              </p>
              <p className="text-xs font-medium text-slate-600">
                {formatDualRange(breakdown.totalMin, breakdown.totalMax).inr}
              </p>
              {breakdown.bundleDiscountRate > 0 && (
                <p className="mt-2 text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
                  <Check className="h-3 w-3" />
                  {Math.round(breakdown.bundleDiscountRate * 100)}% Multi-Service Bundle Discount Applied
                </p>
              )}
            </div>

            <p className="mt-2 text-[11px] text-slate-500 italic">
              *Estimates are indicative baselines. Final pricing and milestones are confirmed in a formal written proposal after brief review.
            </p>

            <p className="mt-1.5 text-xs text-slate-500">
              Domain Aesthetic: {activePreset.label}
            </p>
          </div>

          <div className="space-y-2.5 border-y border-slate-100 py-4 text-xs">
            <div className="flex justify-between gap-2 text-slate-600">
              <span>Selected Offerings</span>
              <span className="text-right font-mono-code font-semibold text-slate-950">
                {services.map((s) => SERVICE_CATALOG[s].shortLabel).join(" + ")}
              </span>
            </div>
            <div className="flex justify-between gap-2 text-slate-600">
              <span>Scope Extensions</span>
              <span className="text-right font-mono-code font-semibold text-slate-950">
                {addons.length > 0 ? `${addons.length} selected` : "Core Tier Only"}
              </span>
            </div>
            <div className="flex justify-between gap-2 text-slate-600">
              <span>Production Cadence</span>
              <span className="text-right font-mono-code font-semibold text-slate-950">
                {timeline === "RUSH" ? "Priority Rush Sprint" : "Standard Cadence"}
              </span>
            </div>
          </div>

          <div>
            <p className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              Structured Delivery Milestones
            </p>
            <div className="space-y-2.5">
              {breakdown.milestones.map((m) => (
                <div
                  key={m.stage}
                  className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-3"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-950">
                    <span>{m.stage}</span>
                    <span className="font-mono-code text-violet-700 shrink-0">
                      {m.percentage}% Phase
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-600">{m.deliverable}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </form>
  );
}
