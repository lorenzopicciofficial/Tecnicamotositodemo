import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { formatDateRange, formatRoundNumber } from "@/lib/format";
import type { RaceEvent } from "@/lib/types";

type SeasonCalendarProps = {
  title: string;
  events: RaceEvent[];
  nextEventId: string | null;
  className?: string;
};

export function SeasonCalendar({ title, events, nextEventId, className }: SeasonCalendarProps) {
  return (
    <div className={cn("border border-bone/12 bg-ink/80 p-6 backdrop-blur-md md:p-8", className)}>
      <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-steel">{title}</h3>
      <ol className="mt-4">
        {events.map((event) => {
          const isNext = event.id === nextEventId;
          const isCompleted = event.status === "completed";
          return (
            <li
              key={event.id}
              aria-current={isNext ? "step" : undefined}
              className={cn(
                "relative flex items-center gap-4 border-b border-bone/10 py-3.5 last:border-b-0",
                isNext && "-mx-3 bg-racing/10 px-3",
              )}
            >
              <span className="w-8 shrink-0 font-mono text-[0.65rem] tracking-[0.12em] text-steel">
                R{formatRoundNumber(event.round)}
              </span>
              <span
                className={cn(
                  "flex-1 font-display text-lg font-semibold uppercase",
                  isNext ? "text-bone" : isCompleted ? "text-mist" : "text-bone/80",
                )}
              >
                {event.circuit.name}
              </span>
              {isNext ? (
                <span className="bg-racing px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-white">
                  {site.labels.next}
                </span>
              ) : (
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-steel">
                  {isCompleted ? site.labels.completed : formatDateRange(event.startDate, event.endDate)}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
