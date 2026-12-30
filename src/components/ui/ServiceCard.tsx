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
        "group flex h-full flex-col justify-between sleek-card rounded-2xl p-6 transition hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-md",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          {badge && (
            <span className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              {badge}
            </span>
          )}
          {icon && (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-primary)]">
              {icon}
            </div>
          )}
        </div>

        <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--brand-accent)] transition-colors">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          {description}
        </p>

        {highlights && highlights.length > 0 && (
          <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-secondary)]">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--brand-accent)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-[var(--border-subtle)]">
        <Link
          href={href}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-accent)] hover:underline"
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
