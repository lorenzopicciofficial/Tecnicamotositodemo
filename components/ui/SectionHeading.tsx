import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  /** Words of the title shown in the accent colour (e.g. years). */
  highlights?: readonly string[];
  /** Rendered on the right on desktop, below the intro on mobile. */
  action?: ReactNode;
  tone?: "dark" | "light";
  id?: string;
  className?: string;
};

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function renderTitle(title: string, highlights: readonly string[], accentClass: string): ReactNode {
  if (highlights.length === 0) return title;
  const pattern = new RegExp(`(${highlights.map(escapeRegExp).join("|")})`, "g");
  return title.split(pattern).map((part, index) =>
    highlights.includes(part) ? (
      <span key={index} className={accentClass}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  highlights = [],
  action,
  tone = "dark",
  id,
  className,
}: SectionHeadingProps) {
  const isLight = tone === "light";

  return (
    <header className={cn("flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between", className)}>
      <div className="max-w-3xl">
        <Eyebrow className={isLight ? "text-ink/60" : "text-steel"}>{eyebrow}</Eyebrow>
        <h2
          id={id}
          className={cn(
            "mt-5 font-display text-display-lg font-bold uppercase text-balance",
            isLight ? "text-ink" : "text-bone",
          )}
        >
          {renderTitle(title, highlights, isLight ? "text-racing-deep" : "text-racing")}
        </h2>
        {intro && (
          <p className={cn("mt-6 max-w-xl text-base leading-relaxed md:text-lg", isLight ? "text-ink/70" : "text-steel")}>
            {intro}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </header>
  );
}
