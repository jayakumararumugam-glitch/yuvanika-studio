"use client";

import { useState } from "react";
import {
  Shield,
  TrendingUp,
  Briefcase,
  Calendar,
  Plus,
  CheckCircle2,
  AlertCircle,
  Upload,
  Film,
} from "lucide-react";
import { formatCurrency, formatINR } from "@/lib/pricing/calculator";
import { DOMAIN_LIST } from "@/lib/aesthetics";

interface AdminOverviewData {
  kpis: {
    totalQuotes: number;
    pipelineMin: number;
    pipelineMax: number;
    wonMin: number;
    activeProjects: number;
    scheduledBookings: number;
    openRevisions: number;
  };
  quotes: Array<{
    id: string;
    referenceCode: string;
    clientName: string;
    clientEmail: string;
    company: string;
    domain: string;
    selectedServicesJson: string;
    estimatedMin: number;
    estimatedMax: number;
    estimatedWeeks: number;
    status: string;
    createdAt: string;
  }>;
  bookings: Array<{
    id: string;
    clientName: string;
    clientEmail: string;
    preferredDate: string;
    preferredSlot: string;
    timezone: string;
    status: string;
  }>;
  projects: Array<{
    id: string;
    projectCode: string;
    title: string;
    company: string;
    currentStage: string;
    progressPercent: number;
  }>;
  portfolio: Array<{
    id: string;
    slug: string;
    title: string;
    serviceType: string;
    domain: string;
    featured: boolean;
  }>;
}

export default function AdminConsolePage() {
  const [passcode, setPasscode] = useState("yuvanika-owner-2026");
  const [authedPasscode, setAuthedPasscode] = useState<string | null>(null);
  const [data, setData] = useState<AdminOverviewData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [newTitle, setNewTitle] = useState("");
  const [newTagline, setNewTagline] = useState("");
  const [newService, setNewService] = useState<"WEB_3D" | "WEB_2D" | "AD_VIDEO">("WEB_3D");
  const [newDomain, setNewDomain] = useState("TECH");
  const [newGoal, setNewGoal] = useState("");
  const [newKpiValue, setNewKpiValue] = useState("+38%");
  const [newKpiLabel, setNewKpiLabel] = useState("Conversion Uplift");
  const [publishing, setPublishing] = useState(false);
  const [publishSuccess, setPublishSuccess] = useState<string | null>(null);
  const [publishTab, setPublishTab] = useState<"AD_UPLOAD" | "CASE_STUDY">("AD_UPLOAD");
  const [adFile, setAdFile] = useState<File | null>(null);
  const [externalVideoUrl, setExternalVideoUrl] = useState("");
  const [adDuration, setAdDuration] = useState("0:30");
  const [adHook, setAdHook] = useState("");
  const [adError, setAdError] = useState<string | null>(null);

  const fetchOverview = async (code: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/overview", {
        headers: { "x-admin-passcode": code },
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error ?? "Invalid owner passcode.");
        return;
      }
      setAuthedPasscode(code);
      setData(json);
    } catch {
      setError("Network error connecting to Owner Console.");
    } finally {
      setLoading(false);
    }
  };

  const handleQuoteStatus = async (quoteId: string, status: string) => {
    if (!authedPasscode) return;
    await fetch(`/api/admin/quotes/${quoteId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-passcode": authedPasscode,
      },
      body: JSON.stringify({ status }),
    });
    await fetchOverview(authedPasscode);
  };

  const handleProjectStage = async (
    projectId: string,
    currentStage: string,
    progressPercent: number
  ) => {
    if (!authedPasscode) return;
    await fetch(`/api/admin/projects/${projectId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-passcode": authedPasscode,
      },
      body: JSON.stringify({ currentStage, progressPercent }),
    });
    await fetchOverview(authedPasscode);
  };

  const handleCreatePortfolio = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authedPasscode) return;
    setPublishing(true);
    setPublishSuccess(null);
    try {
      const res = await fetch("/api/admin/portfolio", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-passcode": authedPasscode,
        },
        body: JSON.stringify({
          title: newTitle,
          tagline: newTagline,
          serviceType: newService,
          domain: newDomain,
          aestheticPreset: newDomain,
          commercialGoal: newGoal,
          deliverables: [
            "Custom Aesthetic-to-Commercial UI",
            "Interactive Production Build",
            "Analytics & Conversion Telemetry",
          ],
          kpiValue: newKpiValue,
          kpiLabel: newKpiLabel,
          featured: true,
        }),
      });
      if (res.ok) {
        setPublishSuccess(`Published "${newTitle}" to live portfolio!`);
        setNewTitle("");
        setNewTagline("");
        setNewGoal("");
        await fetchOverview(authedPasscode);
      }
    } finally {
      setPublishing(false);
    }
  };

  const handleUploadRealAd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authedPasscode) return;
    setPublishing(true);
    setPublishSuccess(null);
    setAdError(null);
    try {
      const formData = new FormData();
      formData.append("title", newTitle);
      formData.append("tagline", newTagline);
      formData.append("domain", newDomain);
      formData.append("commercialGoal", newGoal);
      formData.append("duration", adDuration);
      formData.append("hook", adHook || newTagline);
      formData.append("kpiValue", newKpiValue);
      formData.append("kpiLabel", newKpiLabel);
      if (adFile) {
        formData.append("file", adFile);
      }
      if (externalVideoUrl.trim()) {
        formData.append("externalVideoUrl", externalVideoUrl.trim());
      }

      const res = await fetch("/api/admin/ads/upload", {
        method: "POST",
        headers: { "x-admin-passcode": authedPasscode },
        body: formData,
      });
      const json = await res.json();
      if (!res.ok) {
        setAdError(json.error ?? "Failed to upload Ad video.");
        return;
      }

      setPublishSuccess(
        `Published real Ad "${newTitle}"! Live at /work and streaming from ${json.videoUrl}`
      );
      setNewTitle("");
      setNewTagline("");
      setNewGoal("");
      setAdHook("");
      setExternalVideoUrl("");
      setAdFile(null);
      await fetchOverview(authedPasscode);
    } catch {
      setAdError("Network error uploading Ad video.");
    } finally {
      setPublishing(false);
    }
  };

  if (!data) {
    return (
      <div className="mx-auto max-w-md px-4 py-20">
        <div className="rounded-3xl border border-indigo-200 bg-white p-8 shadow-xl shadow-indigo-500/10">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-sm">
            <Shield className="h-5 w-5" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-slate-950">
            Yuvanika Owner Console
          </h1>
          <p className="mt-2 text-xs text-slate-600 leading-relaxed">
            Manage incoming client quotes, discovery bookings, active project
            stages, and published 3D/2D/Video case studies.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchOverview(passcode);
            }}
            className="mt-6 space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Owner Passcode
              </label>
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 focus:border-violet-500 focus:bg-white focus:outline-none"
              />
              <p className="mt-1.5 font-mono-code text-[11px] text-slate-500">
                Local Demo Passcode: yuvanika-owner-2026
              </p>
            </div>

            {error && (
              <div className="flex items-center gap-2 rounded-xl border border-rose-300 bg-rose-50 p-3 text-xs text-rose-800">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-orange-500 py-3 text-sm font-bold text-white shadow-md hover:opacity-95 disabled:opacity-60"
            >
              {loading ? "Authenticating..." : "Unlock Owner Console"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.2em] text-violet-700">
            Studio Business Operations
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-slate-950">
            Yuvanika Studio Owner Console
          </h1>
        </div>
        <button
          type="button"
          onClick={() => fetchOverview(authedPasscode!)}
          className="rounded-xl border border-indigo-200 bg-white px-4 py-2 text-xs font-semibold text-indigo-900 shadow-2xs hover:bg-indigo-50"
        >
          Refresh Live Data
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-violet-200 bg-gradient-to-br from-white to-violet-50/70 p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
            <TrendingUp className="h-4 w-4 text-emerald-600" />
            Active Quote Pipeline
          </p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-950">
            {formatCurrency(data.kpis.pipelineMin)} –{" "}
            {formatCurrency(data.kpis.pipelineMax)}
          </p>
          <p className="mt-0.5 font-mono-code text-xs font-semibold text-violet-700">
            {formatINR(data.kpis.pipelineMin)} –{" "}
            {formatINR(data.kpis.pipelineMax)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {data.kpis.totalQuotes} total quotes logged
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-white to-emerald-50/70 p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-600">Closed / Won Value</p>
          <p className="mt-2 font-display text-2xl font-bold text-emerald-700">
            {formatCurrency(data.kpis.wonMin)}
          </p>
          <p className="mt-0.5 font-mono-code text-xs font-semibold text-emerald-800">
            {formatINR(data.kpis.wonMin)}
          </p>
          <p className="mt-1 text-xs text-slate-500">Minimum contracted</p>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-white to-amber-50/70 p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
            <Briefcase className="h-4 w-4 text-amber-600" />
            Active Client Portals
          </p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-950">
            {data.kpis.activeProjects}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {data.kpis.openRevisions} open client revision notes
          </p>
        </div>

        <div className="rounded-2xl border border-cyan-200 bg-gradient-to-br from-white to-cyan-50/70 p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-cyan-600" />
            Discovery Calls
          </p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-950">
            {data.kpis.scheduledBookings}
          </p>
          <p className="mt-1 text-xs text-slate-500">Upcoming scheduled slots</p>
        </div>
      </div>

      {/* Quotes Pipeline Table */}
      <section className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm overflow-x-auto">
        <h2 className="font-display text-xl font-bold text-slate-950 mb-4">
          Incoming Commercial Quotes & Leads
        </h2>
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 text-slate-500 font-mono-code uppercase">
              <th className="pb-3 pr-4">Ref</th>
              <th className="pb-3 pr-4">Client / Brand</th>
              <th className="pb-3 pr-4">Domain</th>
              <th className="pb-3 pr-4">Scope</th>
              <th className="pb-3 pr-4">Estimate</th>
              <th className="pb-3">Pipeline Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.quotes.map((q) => {
              const services: string[] = JSON.parse(q.selectedServicesJson);
              return (
                <tr key={q.id} className="text-slate-800">
                  <td className="py-3.5 pr-4 font-mono-code font-semibold text-violet-700">
                    {q.referenceCode}
                  </td>
                  <td className="py-3.5 pr-4">
                    <p className="font-semibold text-slate-950">{q.company}</p>
                    <p className="text-slate-500">
                      {q.clientName} · {q.clientEmail}
                    </p>
                  </td>
                  <td className="py-3.5 pr-4">{q.domain}</td>
                  <td className="py-3.5 pr-4 font-mono-code">
                    {services.join(" + ")}
                  </td>
                  <td className="py-3.5 pr-4 font-mono-code font-semibold text-slate-900">
                    <span className="block">
                      {formatCurrency(q.estimatedMin)} –{" "}
                      {formatCurrency(q.estimatedMax)}
                    </span>
                    <span className="block text-[11px] text-violet-700">
                      {formatINR(q.estimatedMin)} –{" "}
                      {formatINR(q.estimatedMax)}
                    </span>
                  </td>
                  <td className="py-3.5">
                    <select
                      value={q.status}
                      onChange={(e) => handleQuoteStatus(q.id, e.target.value)}
                      className="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-900"
                    >
                      <option value="NEW">NEW</option>
                      <option value="REVIEWING">REVIEWING</option>
                      <option value="PROPOSAL_SENT">PROPOSAL_SENT</option>
                      <option value="WON">WON</option>
                      <option value="ARCHIVED">ARCHIVED</option>
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      {/* Active Projects + Publish Portfolio Item */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <section className="col-span-1 min-w-0 lg:col-span-6 rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-950">
            Active Client Projects
          </h2>
          <div className="space-y-3">
            {data.projects.map((p) => (
              <div
                key={p.id}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-mono-code text-xs font-semibold text-violet-700">
                      {p.projectCode}
                    </span>
                    <h3 className="text-sm font-semibold text-slate-950">
                      {p.title}
                    </h3>
                  </div>
                  <span className="font-mono-code text-xs font-bold text-emerald-700">
                    {p.progressPercent}%
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={p.currentStage}
                    onChange={(e) =>
                      handleProjectStage(p.id, e.target.value, p.progressPercent)
                    }
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900"
                  >
                    <option value="DISCOVERY">DISCOVERY</option>
                    <option value="CONCEPT_3D">CONCEPT_3D</option>
                    <option value="PROTOTYPE">PROTOTYPE</option>
                    <option value="REVISION">REVISION</option>
                    <option value="LAUNCHED">LAUNCHED</option>
                  </select>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={p.progressPercent}
                    onChange={(e) =>
                      handleProjectStage(
                        p.id,
                        p.currentStage,
                        Number(e.target.value)
                      )
                    }
                    className="flex-1 accent-violet-600"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="col-span-1 min-w-0 lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-slate-950 flex items-center gap-2">
              {publishTab === "AD_UPLOAD" ? (
                <Film className="h-5 w-5 text-orange-600" />
              ) : (
                <Plus className="h-5 w-5 text-blue-600" />
              )}
              {publishTab === "AD_UPLOAD"
                ? "Upload Your Own Ad Video"
                : "Publish New Case Study"}
            </h2>
            <div className="flex rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs">
              <button
                type="button"
                onClick={() => setPublishTab("AD_UPLOAD")}
                className={`rounded-lg px-2.5 py-1 font-semibold transition ${
                  publishTab === "AD_UPLOAD"
                    ? "bg-slate-950 text-white"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                Upload Ad Video
              </button>
              <button
                type="button"
                onClick={() => setPublishTab("CASE_STUDY")}
                className={`rounded-lg px-2.5 py-1 font-semibold transition ${
                  publishTab === "CASE_STUDY"
                    ? "bg-slate-950 text-white"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                3D / 2D Case Study
              </button>
            </div>
          </div>

          {publishTab === "AD_UPLOAD" ? (
            <form onSubmit={handleUploadRealAd} className="space-y-3">
              <p className="text-xs text-slate-600">
                Upload an <code className="font-mono-code">.mp4 / .webm / .mov</code>{" "}
                file from your computer or paste a hosted video URL to display your
                own Ad live on <code className="font-mono-code">/</code> and{" "}
                <code className="font-mono-code">/work</code>.
              </p>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Ad Campaign Title (e.g. Solstice Villas · 30s Launch Film)"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900"
              />
              <input
                type="text"
                required
                value={newTagline}
                onChange={(e) => setNewTagline(e.target.value)}
                placeholder="Short commercial subtitle"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={newDomain}
                  onChange={(e) => setNewDomain(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900"
                >
                  {DOMAIN_LIST.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.shortLabel}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={adDuration}
                  onChange={(e) => setAdDuration(e.target.value)}
                  placeholder="Duration (e.g. 0:30)"
                  className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900"
                />
              </div>

              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3 space-y-2">
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                  <Upload className="h-4 w-4 text-blue-600" />
                  Select Video File (.mp4, .webm, .mov up to 80MB)
                </label>
                <input
                  type="file"
                  accept="video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov"
                  onChange={(e) => setAdFile(e.target.files?.[0] ?? null)}
                  className="block w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-950 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-blue-600"
                />
                <p className="text-[11px] text-slate-500 text-center">— OR —</p>
                <input
                  type="url"
                  value={externalVideoUrl}
                  onChange={(e) => setExternalVideoUrl(e.target.value)}
                  placeholder="Paste direct MP4 / CDN video URL (https://...)"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
                />
              </div>

              <input
                type="text"
                value={adHook}
                onChange={(e) => setAdHook(e.target.value)}
                placeholder="Opening 3-second hook headline (optional)"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs text-slate-900"
              />
              <textarea
                rows={2}
                required
                value={newGoal}
                onChange={(e) => setNewGoal(e.target.value)}
                placeholder="Commercial goal (e.g. Drive qualified D2C product bundle orders)"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs text-slate-900"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={newKpiValue}
                  onChange={(e) => setNewKpiValue(e.target.value)}
                  placeholder="KPI Value (e.g. 3.2x)"
                  className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900"
                />
                <input
                  type="text"
                  required
                  value={newKpiLabel}
                  onChange={(e) => setNewKpiLabel(e.target.value)}
                  placeholder="KPI Label"
                  className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900"
                />
              </div>

              {adError && (
                <div className="flex items-center gap-2 rounded-xl border border-rose-300 bg-rose-50 p-3 text-xs text-rose-800">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{adError}</span>
                </div>
              )}

              {publishSuccess && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-xs text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{publishSuccess}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={publishing}
                className="w-full rounded-xl bg-slate-950 py-2.5 text-xs font-bold text-white transition hover:bg-blue-600 disabled:opacity-60"
              >
                {publishing ? "Uploading & Publishing..." : "Publish Real Ad to Website"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleCreatePortfolio} className="space-y-3">
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Project Title (e.g. Aether Audio · 3D Speaker)"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900"
              />
              <input
                type="text"
                required
                value={newTagline}
                onChange={(e) => setNewTagline(e.target.value)}
                placeholder="One-line commercial tagline"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={newService}
                  onChange={(e) =>
                    setNewService(e.target.value as "WEB_3D" | "WEB_2D" | "AD_VIDEO")
                  }
                  className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900"
                >
                  <option value="WEB_3D">3D Website</option>
                  <option value="WEB_2D">2D Commercial Website</option>
                  <option value="AD_VIDEO">Ad Video Generation</option>
                </select>
                <select
                  value={newDomain}
                  onChange={(e) => setNewDomain(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900"
                >
                  {DOMAIN_LIST.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.shortLabel}
                    </option>
                  ))}
                </select>
              </div>
              <textarea
                rows={2}
                required
                value={newGoal}
                onChange={(e) => setNewGoal(e.target.value)}
                placeholder="Commercial objective & conversion linkage"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs text-slate-900"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={newKpiValue}
                  onChange={(e) => setNewKpiValue(e.target.value)}
                  placeholder="KPI Value (e.g. +38%)"
                  className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900"
                />
                <input
                  type="text"
                  required
                  value={newKpiLabel}
                  onChange={(e) => setNewKpiLabel(e.target.value)}
                  placeholder="KPI Label"
                  className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900"
                />
              </div>

              {publishSuccess && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-xs text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{publishSuccess}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={publishing}
                className="w-full rounded-xl bg-slate-950 py-2.5 text-xs font-bold text-white transition hover:bg-blue-600 disabled:opacity-60"
              >
                {publishing ? "Publishing..." : "Publish Case Study to /work"}
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
