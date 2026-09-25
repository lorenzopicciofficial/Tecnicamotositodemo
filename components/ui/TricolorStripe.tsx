import { cn } from "@/lib/cn";

export function TricolorStripe({ className }: { className?: string }) {
  return <span aria-hidden className={cn("block h-[3px] w-10 bg-tricolore", className)} />;
}
