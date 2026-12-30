import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  action?: ReactNode;
  className?: string;
}

/** Consistent section header with monospace eyebrow, display heading, and optional action slot. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as: HeadingTag = "h2",
  action,
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";
  const headingSize =
    HeadingTag === "h1"
      ? "text-3xl sm:text-4xl lg:text-5xl"
      : HeadingTag === "h2"
      ? "text-2xl sm:text-3xl lg:text-4xl"
      : "text-xl sm:text-2xl";

  return (
    <div
      className={[
        "flex flex-col gap-4",
        centered
          ? "items-center text-center mx-auto max-w-3xl"
          : "sm:flex-row sm:items-end sm:justify-between",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className={centered ? "space-y-3" : "max-w-2xl space-y-2.5"}>
        {eyebrow && (
          <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-accent)]">
            {eyebrow}
          </p>
        )}
        <HeadingTag
          className={`font-display font-bold tracking-tight text-[var(--text-primary)] leading-[1.12] ${headingSize}`}
        >
          {title}
        </HeadingTag>
        {description && (
          <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            {description}
          </p>
        )}
      </div>
      {action && !centered && <div className="shrink-0">{action}</div>}
      {action && centered && <div className="pt-1">{action}</div>}
    </div>
  );
}
