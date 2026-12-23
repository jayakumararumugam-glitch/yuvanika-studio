import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

interface ServiceCardProps {
  badge?: string;
  title: string;
  description: string;
  highlights?: string[];
  icon?: ReactNode;
  href: string;
  ctaLabel?: string;
  className?: string;
}

/** Reusable agency service card with optional icon, highlights, and primary action link. */
export function ServiceCard({
  badge,
  title,
  description,
  highlights,
  icon,
  href,
  ctaLabel = "Explore Service",
  className = "",
}: ServiceCardProps) {
  return (
    <article
      className={[
        "group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          {badge && (
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-blue-800">
              {badge}
            </span>
          )}
          {icon && (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-900">
              {icon}
            </div>
          )}
        </div>

        <h3 className="mt-4 font-display text-xl font-bold text-slate-950 group-hover:text-blue-700 transition-colors">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {description}
        </p>

        {highlights && highlights.length > 0 && (
          <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100">
        <Link
          href={href}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900"
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
