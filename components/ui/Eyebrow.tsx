import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type EyebrowProps = {
  children: ReactNode;
  className?: string;
};

export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <p className={cn("flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.24em]", className)}>
      <span aria-hidden className="h-px w-8 bg-racing" />
      {children}
    </p>
  );
}
