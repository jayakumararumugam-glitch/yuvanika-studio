"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Globe2, MessageSquare, ShieldCheck, Upload, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

const SERVICES_LIST = [
  { id: "website-design", label: "Website Design & Development" },
  { id: "3d-interactive", label: "3D & Interactive Experiences" },
  { id: "ai-video", label: "AI Video & Creative Production" },
  { id: "branding-design", label: "Branding & Digital Design" },
  { id: "ai-automation", label: "AI Solutions & Automation" },
];

const COUNTRIES = ["India", "United States", "United Kingdom", "United Arab Emirates", "Singapore", "Other"];
const BUDGET_RANGES = ["₹15k – ₹50k (Starter)", "₹50k – ₹2L (Growth)", "₹2L+ (Flagship Custom)"];

export function ContactFormClient() {
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [country, setCountry] = useState("India");
  const [selectedServices, setSelectedServices] = useState<string[]>(["website-design"]);
  const [budget, setBudget] = useState(BUDGET_RANGES[0]);
  const [projectDescription, setProjectDescription] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [fileName, setFileName] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successRef, setSuccessRef] = useState<string | null>(null);

  const handleServiceToggle = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileError(null);
    if (file.size > 5 * 1024 * 1024) {
      setFileError("File size exceeds 5MB limit.");
      return;
    }
    setFileName(file.name);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!consent) {
      setError("Please accept privacy consent.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientName,
          clientEmail,
          phone,
          company,
          country,
          services: selectedServices,
          budget,
          projectDescription,
          consent,
          honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed.");
      setSuccessRef(data.referenceCode);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  if (successRef) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/50 p-8 sm:p-12 text-center space-y-6 shadow-sm max-w-2xl mx-auto">
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-md">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <div className="space-y-2">
          <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-emerald-700">Submission Confirmed</span>
          <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">We&apos;ve Received Your Brief</h2>
          <p className="text-sm text-slate-600">Our studio team will reach out to <strong className="text-slate-950">{clientEmail}</strong> within 24 hours.</p>
        </div>
        <div className="rounded-2xl border border-emerald-200 bg-white p-6 inline-block shadow-xs">
          <p className="font-mono-code text-xs text-slate-500 uppercase tracking-widest">Enquiry Reference</p>
          <p className="mt-1 font-mono-code text-2xl font-bold text-emerald-700">{successRef}</p>
        </div>
        <div className="pt-4 flex flex-wrap justify-center gap-4">
          <Button type="button" variant="primary" size="md" onClick={() => setSuccessRef(null)}>Submit Another Brief</Button>
          <a
            href={`https://wa.me/919003018945?text=Hello%20Yuvanika%20Studio,%20inquiry%20reference%20${successRef}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-emerald-700 transition"
          >
            <MessageSquare className="h-4 w-4" /> Chat via WhatsApp
          </a>
        </div>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
      <div className="lg:col-span-4 space-y-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="space-y-3">
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-blue-700">Direct Connect</span>
            <h3 className="font-display text-xl font-bold text-slate-950">Studio Headquarters</h3>
            <p className="text-xs text-slate-600">Serving founders and enterprises across India and internationally.</p>
          </div>
          <div className="pt-4 border-t border-slate-100 text-xs text-slate-700 space-y-3">
            <div className="flex items-center gap-2"><Globe2 className="h-4 w-4 text-blue-600" /><span>IST · GMT · EST · PST</span></div>
            <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-600" /><span>24h Guaranteed Response</span></div>
          </div>
          <div className="pt-4 border-t border-slate-100">
            <a
              href="https://wa.me/919003018945?text=Hello%20Yuvanika%20Studio,%20I%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 w-full rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-md hover:bg-emerald-700 transition"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Instant WhatsApp Chat</span>
            </a>
            <p className="mt-2 text-center font-mono-code text-[11px] text-slate-500">WhatsApp: +91 90030 18945</p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-8">
        <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 space-y-6 shadow-xs">
          {error && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-xs font-semibold text-red-900 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-red-600 shrink-0" />
              <span>{error}</span>
            </div>
          )}
          <div className="hidden" aria-hidden="true">
            <input type="text" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} />
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-900 mb-1.5">Full Name *</label>
              <input type="text" required value={clientName} onChange={(e) => setClientName(e.target.value)} placeholder="Aarav Mehta" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-900 mb-1.5">Work Email *</label>
              <input type="email" required value={clientEmail} onChange={(e) => setClientEmail(e.target.value)} placeholder="aarav@company.com" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none" />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-slate-900 mb-1.5">Phone / WhatsApp</label>
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98765 43210" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-900 mb-1.5">Company *</label>
              <input type="text" required value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Lumina Studio" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-900 mb-1.5">Country</label>
              <select value={country} onChange={(e) => setCountry(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none">
                {COUNTRIES.map((c) => (<option key={c} value={c}>{c}</option>))}
              </select>
            </div>
          </div>
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-900">Services Required *</label>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {SERVICES_LIST.map((srv) => (
                <label key={srv.id} className={`flex items-center gap-3 rounded-xl border p-3 text-xs font-medium cursor-pointer transition ${selectedServices.includes(srv.id) ? "border-blue-600 bg-blue-50/50 text-slate-950 font-semibold" : "border-slate-200 bg-slate-50/50 text-slate-700"}`}>
                  <input type="checkbox" checked={selectedServices.includes(srv.id)} onChange={() => handleServiceToggle(srv.id)} className="rounded border-slate-300 text-blue-600 h-4 w-4" />
                  <span>{srv.label}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-900 mb-1.5">Estimated Budget</label>
            <select value={budget} onChange={(e) => setBudget(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none">
              {BUDGET_RANGES.map((b) => (<option key={b} value={b}>{b}</option>))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-900 mb-1.5">Project Description</label>
            <textarea rows={4} value={projectDescription} onChange={(e) => setProjectDescription(e.target.value)} placeholder="Describe your goals..." className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-900 mb-1.5">Reference Attachment (Optional)</label>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 cursor-pointer hover:bg-slate-100 transition">
                <Upload className="h-4 w-4 text-slate-500" />
                <span>Choose File</span>
                <input type="file" accept=".pdf,.png,.jpg,.jpeg,.zip" onChange={handleFileChange} className="hidden" />
              </label>
              <span className="text-xs text-slate-500">{fileName ? fileName : "Max 5MB (PDF, PNG, JPG, ZIP)"}</span>
            </div>
            {fileError && <p className="mt-1 text-[11px] text-red-600">{fileError}</p>}
          </div>
          <div className="flex items-start gap-3 pt-2">
            <input type="checkbox" id="consent" required checked={consent} onChange={(e) => setConsent(e.target.checked)} className="rounded border-slate-300 text-blue-600 h-4 w-4 mt-0.5" />
            <label htmlFor="consent" className="text-xs text-slate-600">I consent to Yuvanika Studio storing my brief in accordance with the <a href="/privacy" className="text-blue-600 underline">Privacy Policy</a>. *</label>
          </div>
          <div className="pt-4 border-t border-slate-100">
            <Button type="submit" variant="primary" size="lg" className="w-full" disabled={loading}>
              {loading ? <><Loader2 className="h-4 w-4 animate-spin mr-2" /><span>Submitting...</span></> : <><span suppressHydrationWarning>Submit Project Brief</span><ArrowRight className="h-4 w-4" /></>}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}


