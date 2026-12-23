"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  ArrowUpRight,
  Box,
  ChevronDown,
  Cpu,
  Globe,
  Lock,
  Menu,
  Palette,
  Sparkles,
  Video,
  X,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export const PRIMARY_SERVICES = [
  {
    href: "/offerings?service=website-design",
    label: "Website Design & Development",
    description: "High-converting marketing sites, SaaS platforms & web apps",
    icon: Globe,
  },
  {
    href: "/offerings?service=3d-interactive",
    label: "3D & Interactive Experiences",
    description: "WebGL product configurators, spatial stages & interactive demos",
    icon: Box,
  },
  {
    href: "/offerings?service=ai-video",
    label: "AI Video & Creative Production",
    description: "Photoreal commercial ad films & multi-aspect campaign suites",
    icon: Video,
  },
  {
    href: "/offerings?service=branding-design",
    label: "Branding & Digital Design",
    description: "Visual identity systems, design languages & digital guidelines",
    icon: Palette,
  },
  {
    href: "/offerings?service=ai-automation",
    label: "AI Solutions & Automation",
    description: "Custom AI workflows, assistants & intelligent business systems",
    icon: Cpu,
  },
] as const;

const NAV_LINKS_AFTER_SERVICES = [
  { href: "/work", label: "Our Work" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };

    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
      clearCloseTimer();
    };
  }, []);

  const handleTriggerKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setServicesOpen(true);
      requestAnimationFrame(() => itemRefs.current[0]?.focus());
    } else if (e.key === "Escape") {
      setServicesOpen(false);
    }
  };

  const handleItemKeyDown = (
    e: KeyboardEvent<HTMLAnchorElement>,
    idx: number
  ) => {
    const total = PRIMARY_SERVICES.length + 1;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      itemRefs.current[(idx + 1) % total]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      itemRefs.current[(idx - 1 + total) % total]?.focus();
    } else if (e.key === "Escape") {
      e.preventDefault();
      setServicesOpen(false);
      triggerRef.current?.focus();
    }
  };

  const isServicesActive = pathname.startsWith("/offerings");

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Retained Yuvanika Studio Brand Identity */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group shrink-0"
          onClick={() => setMobileOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950 text-white shadow-sm">
            <Sparkles className="h-4 w-4 text-blue-400 transition-transform duration-300 group-hover:rotate-12" />
          </span>
          <div>
            <span className="block font-display text-base font-bold tracking-tight text-slate-950 sm:text-lg leading-none">
              Yuvanika Studio
            </span>
            <span className="hidden sm:block mt-0.5 text-[10px] font-mono-code uppercase tracking-[0.18em] text-blue-600 font-semibold">
              Creative · Digital · Tech
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1"
        >
          <Link
            href="/"
            className={`rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
              pathname === "/"
                ? "bg-slate-950 text-white font-semibold"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
            }`}
          >
            Home
          </Link>

          {/* Services Link + Accessible Dropdown */}
          <div
            ref={dropdownRef}
            className="relative flex items-center"
            onMouseEnter={() => {
              clearCloseTimer();
              setServicesOpen(true);
            }}
            onMouseLeave={() => {
              clearCloseTimer();
              closeTimerRef.current = setTimeout(
                () => setServicesOpen(false),
                120
              );
            }}
          >
            <div
              className={`inline-flex items-center rounded-xl transition-colors ${
                isServicesActive
                  ? "bg-slate-950 text-white font-semibold"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
              }`}
            >
              <Link
                href="/offerings"
                className="py-2 pl-3.5 pr-1 text-sm font-medium"
                onClick={() => setServicesOpen(false)}
              >
                Services
              </Link>
              <button
                ref={triggerRef}
                type="button"
                aria-label="Toggle Services menu"
                aria-haspopup="menu"
                aria-expanded={servicesOpen}
                aria-controls="desktop-services-menu"
                onClick={() => setServicesOpen((prev) => !prev)}
                onKeyDown={handleTriggerKeyDown}
                className="py-2 pr-2.5 pl-1 rounded-r-xl"
              >
                <ChevronDown
                  aria-hidden="true"
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            {servicesOpen && (
              <div
                id="desktop-services-menu"
                role="menu"
                aria-label="Yuvanika Studio Services"
                className="absolute left-0 top-full mt-2 w-[23rem] rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-950/10"
              >
                <div className="space-y-0.5">
                  {PRIMARY_SERVICES.map((service, idx) => {
                    const Icon = service.icon;
                    return (
                      <Link
                        key={service.href}
                        ref={(el) => {
                          itemRefs.current[idx] = el;
                        }}
                        href={service.href}
                        role="menuitem"
                        onClick={() => setServicesOpen(false)}
                        onKeyDown={(e) => handleItemKeyDown(e, idx)}
                        className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-slate-50 focus:bg-slate-50"
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-600">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-slate-950">
                            {service.label}
                          </span>
                          <span className="block text-xs text-slate-500 leading-snug">
                            {service.description}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>

                <div className="mt-1.5 border-t border-slate-100 pt-1.5">
                  <Link
                    ref={(el) => {
                      itemRefs.current[PRIMARY_SERVICES.length] = el;
                    }}
                    href="/offerings"
                    role="menuitem"
                    onClick={() => setServicesOpen(false)}
                    onKeyDown={(e) =>
                      handleItemKeyDown(e, PRIMARY_SERVICES.length)
                    }
                    className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-50"
                  >
                    <span>Explore All Service Tiers &amp; Scope</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {NAV_LINKS_AFTER_SERVICES.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-slate-950 text-white font-semibold"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Utility & Primary CTA */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <Link
            href="/portal"
            className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors ${
              pathname.startsWith("/portal")
                ? "text-blue-700 font-semibold"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <Lock className="h-3 w-3" aria-hidden="true" />
            <span>Client Portal</span>
          </Link>

          <ButtonLink href="/estimate" variant="primary" size="md">
            <span>Start a Project</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        {/* Tablet & Mobile Right Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <ButtonLink
            href="/estimate"
            variant="primary"
            size="sm"
            className="hidden sm:inline-flex"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </ButtonLink>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-800 hover:bg-slate-50"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Tablet & Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                pathname === "/"
                  ? "bg-slate-950 text-white font-semibold"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              Home
            </Link>

            {/* Mobile Expandable Services */}
            <div className="rounded-lg">
              <div className="flex items-center justify-between">
                <Link
                  href="/offerings"
                  onClick={() => setMobileOpen(false)}
                  className={`flex-1 rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isServicesActive
                      ? "bg-slate-950 text-white font-semibold"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  Services
                </Link>
                <button
                  type="button"
                  aria-label="Expand Services submenu"
                  aria-expanded={mobileServicesOpen}
                  aria-controls="mobile-services-list"
                  onClick={() => setMobileServicesOpen((v) => !v)}
                  className="ml-1 rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
                >
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 transition-transform ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>

              {mobileServicesOpen && (
                <div
                  id="mobile-services-list"
                  className="mt-1 ml-3 space-y-1 border-l border-slate-200 pl-3"
                >
                  {PRIMARY_SERVICES.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-lg px-2.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                    >
                      {service.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {NAV_LINKS_AFTER_SERVICES.map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-slate-950 text-white font-semibold"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="mt-2 pt-3 border-t border-slate-100 flex flex-col gap-2.5">
              <ButtonLink
                href="/estimate"
                variant="primary"
                size="md"
                onClick={() => setMobileOpen(false)}
                className="w-full"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>

              <Link
                href="/portal"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium text-slate-500 hover:text-slate-900"
              >
                <Lock className="h-3 w-3" aria-hidden="true" />
                <span>Client Portal</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
