import Link from "next/link";
import { Globe2, Lock, Sparkles, Share2 } from "lucide-react";

const FOOTER_SERVICES = [
  {
    href: "/offerings?service=website-design",
    label: "Website Design & Development",
  },
  {
    href: "/offerings?service=3d-interactive",
    label: "3D & Interactive Experiences",
  },
  {
    href: "/offerings?service=ai-video",
    label: "AI Video & Creative Production",
  },
  {
    href: "/offerings?service=branding-design",
    label: "Branding & Digital Design",
  },
  {
    href: "/offerings?service=ai-automation",
    label: "AI Solutions & Automation",
  },
];

const COMPANY_LINKS = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Our Work" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/estimate", label: "Start a Project" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand & Verified Studio Details */}
          <div className="md:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-950 text-white">
                <Sparkles className="h-4 w-4 text-blue-400" aria-hidden="true" />
              </span>
              <span className="font-display text-lg font-bold text-slate-950">
                Yuvanika Studio
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              A Creative, Digital and Technology agency serving businesses in
              India and internationally—designing websites, 3D experiences, AI
              video productions, brand systems, and intelligent automation.
            </p>
            <div className="space-y-1.5 text-xs text-slate-600">
              <p className="flex items-center gap-2 font-medium text-slate-800">
                <Globe2 className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                <span>yuvanika.com · Serving India &amp; International</span>
              </p>
              <p className="text-slate-500">
                Discovery windows: IST · GMT · EST · PST
              </p>
            </div>
          </div>

          {/* Service Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-mono-code uppercase tracking-widest text-slate-500 font-semibold">
              Services
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-blue-700"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-mono-code uppercase tracking-widest text-slate-500 font-semibold">
              Company
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {COMPANY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-blue-700"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2 border-t border-slate-100">
                <Link
                  href="/portal"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-slate-900"
                >
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  <span>Client Portal</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect & Socials */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-mono-code uppercase tracking-widest text-slate-500 font-semibold">
              Connect
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              <li>
                <Link
                  href="/estimate"
                  className="transition-colors hover:text-blue-700"
                >
                  Scope Builder &amp; Proposal Request
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-blue-700"
                >
                  Schedule Discovery Session
                </Link>
              </li>
              <li>
                <Link
                  href="/offerings"
                  className="transition-colors hover:text-blue-700"
                >
                  Service Tiers &amp; Pricing Guide
                </Link>
              </li>
            </ul>

            <div className="mt-5">
              <p className="text-[11px] font-mono-code uppercase tracking-wider text-slate-500 mb-2">
                Social Channels
              </p>
              <div className="flex flex-wrap gap-2">
                {["LinkedIn", "Instagram", "YouTube"].map((network) => (
                  <Link
                    key={network}
                    href="/contact#connect"
                    aria-label={`Connect with Yuvanika Studio on ${network}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-950"
                  >
                    <Share2 className="h-3 w-3 text-blue-600" aria-hidden="true" />
                    <span>{network}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Yuvanika Studio. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy" className="hover:text-slate-900">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-900">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
