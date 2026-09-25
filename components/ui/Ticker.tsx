import { cn } from "@/lib/cn";

type TickerProps = {
  items: string[];
  className?: string;
};

/** Slow infinite marquee. The list is duplicated so the loop is seamless. */
export function Ticker({ items, className }: TickerProps) {
  const sequence = [...items, ...items, ...items];

  return (
    <div className={cn("group relative overflow-hidden", className)}>
      <p className="sr-only">{items.join(". ")}</p>
      <div aria-hidden className="flex w-max animate-ticker group-hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {sequence.map((item, index) => (
              <li key={`${copy}-${index}`} className="flex items-center whitespace-nowrap">
                <span className="px-6">{item}</span>
                <span className="size-1 rotate-45 bg-racing" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
