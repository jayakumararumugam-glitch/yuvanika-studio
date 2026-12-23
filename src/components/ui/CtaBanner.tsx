import { ArrowRight } from "lucide-react";
import { ButtonLink } from "./Button";

interface CtaAction {
  label: string;
  href: string;
}

interface CtaBannerProps {
  eyebrow?: string;
  title: string;
  description: string;
  primaryCta: CtaAction;
  secondaryCta?: CtaAction;
  className?: string;
}

/** High-contrast dark agency CTA banner for conversion sections across pages. */
export function CtaBanner({
  eyebrow = "Start a Conversation",
  title,
  description,
  primaryCta,
  secondaryCta,
  className = "",
}: CtaBannerProps) {
  return (
    <section
      className={[
        "rounded-3xl border border-slate-800 bg-slate-950 p-7 sm:p-10 text-white shadow-xl shadow-slate-950/15",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl space-y-2">
          {eyebrow && (
            <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-400">
              {eyebrow}
            </p>
          )}
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {title}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-slate-300">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <ButtonLink href={primaryCta.href} variant="primary" size="lg">
            <span>{primaryCta.label}</span>
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
          {secondaryCta && (
            <ButtonLink
              href={secondaryCta.href}
              variant="secondary"
              size="lg"
              className="border-white/20 bg-white/10 text-white hover:bg-white/20 hover:border-white/30"
            >
              {secondaryCta.label}
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}
