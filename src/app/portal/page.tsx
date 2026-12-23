"use client";

import { useState } from "react";
import {
  KeyRound,
  CheckCircle2,
  Clock,
  MessageSquarePlus,
  FileCheck2,
  AlertCircle,
} from "lucide-react";

interface MilestoneItem {
  name: string;
  status: string;
  date: string;
}

interface DeliverableItem {
  label: string;
  type: string;
  status: string;
}

interface RevisionItem {
  id: string;
  milestoneName: string;
  author: string;
  comment: string;
  status: string;
  createdAt: string;
}

interface ProjectPayload {
  id: string;
  projectCode: string;
  clientName: string;
  company: string;
  title: string;
  domain: string;
  serviceType: string;
  currentStage: string;
  progressPercent: number;
  budgetFormatted: string;
  milestonesJson: string;
  deliverablesJson: string;
  revisions: RevisionItem[];
}

export default function ClientPortalPage() {
  const [codeInput, setCodeInput] = useState("PRJ-LUX-101");
  const [project, setProject] = useState<ProjectPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [milestoneName, setMilestoneName] = useState("");
  const [author, setAuthor] = useState("");
  const [comment, setComment] = useState("");
  const [postingRevision, setPostingRevision] = useState(false);

  const loadProject = async (targetCode: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/projects/${encodeURIComponent(targetCode.trim().toUpperCase())}`
      );
      const data = await res.json();
      if (!res.ok) {
        setProject(null);
        setError(data.error ?? "Project code not found.");
        return;
      }
      setProject(data.project);
      setAuthor(`${data.project.clientName} (Client)`);
      const parsedMilestones: MilestoneItem[] = JSON.parse(
        data.project.milestonesJson
      );
      if (parsedMilestones.length > 0) {
        setMilestoneName(parsedMilestones[0].name);
      }
    } catch {
      setError("Network error loading project.");
    } finally {
      setLoading(false);
    }
  };

  const handleApproveMilestone = async (idx: number) => {
    if (!project) return;
    const res = await fetch(`/api/projects/${project.projectCode}/approve`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ milestoneIndex: idx }),
    });
    const data = await res.json();
    if (res.ok && data.project) {
      setProject(data.project);
    }
  };

  const handlePostRevision = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!project) return;
    setPostingRevision(true);
    setError(null);

    try {
      const res = await fetch(`/api/projects/${project.projectCode}/revisions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          milestoneName,
          author,
          comment,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Unable to submit revision note.");
        return;
      }
      setComment("");
      await loadProject(project.projectCode);
    } finally {
      setPostingRevision(false);
    }
  };

  const milestones: MilestoneItem[] = project
    ? JSON.parse(project.milestonesJson)
    : [];
  const deliverables: DeliverableItem[] = project
    ? JSON.parse(project.deliverablesJson)
    : [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div className="max-w-3xl">
        <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.2em] text-violet-700">
          Client Production & Approval Portal
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-slate-950 sm:text-5xl">
          Track Milestones, Review 3D/Ad Cuts & Approve Launches
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Enter your Yuvanika Studio project code or load one of the live sample
          client workspaces below.
        </p>
      </div>

      {/* Project Lookup Card */}
      <div className="rounded-2xl border border-indigo-200 bg-white p-6 shadow-sm">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            loadProject(codeInput);
          }}
          className="flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <div className="relative flex-1">
            <KeyRound className="absolute left-3.5 top-3 h-4 w-4 text-indigo-500" />
            <input
              type="text"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              placeholder="Enter Project Code (e.g. PRJ-LUX-101)"
              className="w-full rounded-xl border border-slate-300 bg-slate-50/70 pl-10 pr-4 py-2.5 font-mono-code text-sm text-slate-950 uppercase focus:border-violet-500 focus:bg-white focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-2.5 text-sm font-bold text-white shadow-md hover:opacity-95 disabled:opacity-60"
          >
            {loading ? "Loading..." : "Open Workspace"}
          </button>
        </form>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-600">
          <span>Quick Demo Workspaces:</span>
          {["PRJ-LUX-101", "PRJ-SAAS-204"].map((demoCode) => (
            <button
              key={demoCode}
              type="button"
              onClick={() => {
                setCodeInput(demoCode);
                loadProject(demoCode);
              }}
              className="rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 font-mono-code font-semibold text-indigo-800 hover:bg-indigo-100"
            >
              {demoCode}
            </button>
          ))}
        </div>

        {error && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs text-rose-800">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Active Project Workspace */}
      {project && (
        <div className="space-y-8">
          {/* Header & Progress */}
          <div className="rounded-2xl border border-indigo-200 bg-white p-6 shadow-sm space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-violet-100 border border-violet-300 px-3 py-1 font-mono-code text-xs font-semibold text-violet-800">
                    Project Code: {project.projectCode}
                  </span>
                  <span className="rounded-full bg-indigo-100 border border-indigo-300 px-3 py-1 font-mono-code text-xs font-semibold text-indigo-900 uppercase">
                    Stage: {project.currentStage}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold text-slate-950 sm:text-3xl">
                  {project.title}
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Client Stakeholder: <strong className="text-slate-900">{project.clientName}</strong> ({project.company}) · Domain Aesthetic: <span className="font-medium text-slate-900">{project.domain}</span> · Service Scope: <span className="font-medium text-slate-900">{project.serviceType}</span>
                </p>
              </div>
              <div className="text-right bg-slate-50 border border-slate-200 rounded-xl p-4">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-mono-code">Contract Budget</p>
                <p className="mt-1 font-display text-2xl font-bold text-slate-950">
                  {project.budgetFormatted}
                </p>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-slate-700 font-semibold flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-violet-600" />
                  Overall Production Completion Progress
                </span>
                <span className="font-mono-code font-bold text-emerald-700 text-sm">
                  {project.progressPercent}%
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-indigo-50 border border-indigo-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-emerald-500 transition-all duration-500"
                  style={{ width: `${project.progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Milestones & Deliverables */}
            <div className="col-span-1 min-w-0 lg:col-span-7 space-y-6">
              <div className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm">
                <h3 className="font-display text-lg font-bold text-slate-950 mb-4">
                  Production Milestones
                </h3>
                <div className="space-y-3">
                  {milestones.map((m, idx) => (
                    <div
                      key={m.name}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                    >
                      <div className="flex items-start gap-3">
                        {m.status === "APPROVED" ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <Clock className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                        )}
                        <div>
                          <p className="text-sm font-semibold text-slate-950">
                            {m.name}
                          </p>
                          <p className="text-xs text-slate-600">
                            Target: {m.date} · Status: {m.status}
                          </p>
                        </div>
                      </div>

                      {m.status !== "APPROVED" ? (
                        <button
                          type="button"
                          onClick={() => handleApproveMilestone(idx)}
                          className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-500 shadow-xs"
                        >
                          Approve Stage
                        </button>
                      ) : (
                        <span className="font-mono-code text-xs font-semibold text-emerald-700">
                          Signed Off
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm">
                <h3 className="font-display text-lg font-bold text-slate-950 mb-4 flex items-center gap-2">
                  <FileCheck2 className="h-5 w-5 text-cyan-600" />
                  Staging Deliverables
                </h3>
                <div className="space-y-2.5">
                  {deliverables.map((d) => (
                    <div
                      key={d.label}
                      className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-slate-950">{d.label}</p>
                        <p className="text-slate-500">{d.type}</p>
                      </div>
                      <span className="rounded-md bg-indigo-100 px-2.5 py-1 font-mono-code font-semibold text-indigo-900">
                        {d.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Revision Notes */}
            <div className="col-span-1 min-w-0 lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm">
                <h3 className="font-display text-lg font-bold text-slate-950 mb-4 flex items-center gap-2">
                  <MessageSquarePlus className="h-5 w-5 text-fuchsia-600" />
                  Request Revision / Feedback
                </h3>

                <form onSubmit={handlePostRevision} className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Milestone
                    </label>
                    <select
                      value={milestoneName}
                      onChange={(e) => setMilestoneName(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3 py-2 text-xs text-slate-900"
                    >
                      {milestones.map((m) => (
                        <option key={m.name} value={m.name}>
                          {m.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Author
                    </label>
                    <input
                      type="text"
                      required
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3 py-2 text-xs text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Feedback Note *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="e.g. Increase key-light warmth on the 3D hero and adjust CTA copy..."
                      className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={postingRevision}
                    className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:opacity-95 disabled:opacity-60"
                  >
                    {postingRevision ? "Submitting..." : "Post Revision Note"}
                  </button>
                </form>

                <div className="mt-6 border-t border-slate-100 pt-4 space-y-3">
                  <p className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Revision Log ({project.revisions.length})
                  </p>
                  {project.revisions.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-950">{rev.author}</span>
                        <span
                          className={`rounded px-2 py-0.5 font-mono-code text-[10px] font-semibold ${
                            rev.status === "RESOLVED"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-amber-100 text-amber-900"
                          }`}
                        >
                          {rev.status}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-500">
                        {rev.milestoneName}
                      </p>
                      <p className="mt-1.5 text-slate-800">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
