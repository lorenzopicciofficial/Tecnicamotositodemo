import { site } from "@/data/site";
import { cn } from "@/lib/cn";

type DemoBadgeProps = {
  label?: string;
  className?: string;
};

/** Marks placeholder content. Disappears everywhere when `site.isDemo` is false. */
export function DemoBadge({ label = site.labels.demoContent, className }: DemoBadgeProps) {
  if (!site.isDemo) return null;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-current/25 px-3 py-1 font-mono text-[0.625rem] uppercase tracking-[0.2em] opacity-80",
        className,
      )}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-racing" />
      {label}
    </span>
  );
}
