"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Sparkles, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Studio" },
  { href: "/offerings", label: "Offerings" },
  { href: "/work", label: "Work & Showreel" },
  { href: "/estimate", label: "Scope & Book" },
  { href: "/portal", label: "Client Portal" },
  { href: "/admin", label: "Owner Console" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-indigo-100 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 group"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-amber-500 shadow-md shadow-violet-500/25">
            <Sparkles className="h-4 w-4 text-white transition-transform duration-300 group-hover:rotate-12" />
          </span>
          <div>
            <span className="font-display text-base font-bold tracking-tight text-slate-950 sm:text-lg">
              Yuvanika Studio
            </span>
            <span className="hidden sm:block text-[10px] font-mono-code uppercase tracking-[0.2em] text-indigo-600">
              3D Websites · Cinematic Ads
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-xl px-3.5 py-2 text-sm font-medium transition-all ${
                  active
                    ? "bg-gradient-to-r from-violet-100 to-sky-100 text-indigo-900 font-semibold shadow-xs"
                    : "text-slate-600 hover:bg-indigo-50/70 hover:text-indigo-900"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/estimate"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-fuchsia-500/20 transition hover:opacity-95"
          >
            Start Project
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-lg border border-indigo-200 bg-white p-2 text-slate-800 md:hidden hover:bg-indigo-50"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-indigo-100 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-indigo-50 text-indigo-900 font-semibold"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/estimate"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-orange-500 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Start Your Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
