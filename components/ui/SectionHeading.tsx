import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  /** Rendered on the right on desktop, below the intro on mobile. */
  action?: ReactNode;
  tone?: "dark" | "light";
  id?: string;
  className?: string;
};

export function SectionHeading({ eyebrow, title, intro, action, tone = "dark", id, className }: SectionHeadingProps) {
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
          {title}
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
