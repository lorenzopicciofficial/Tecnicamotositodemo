import { CoverImage } from "@/components/ui/CoverImage";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import type { RaceEventWithDetails, ResultWithRider } from "@/lib/content";
import { formatResult } from "@/lib/format";

type ResultHighlightProps = {
  event: RaceEventWithDetails;
  variant?: "feature" | "compact";
  className?: string;
};

const PODIUM_LIMIT = 3;

const isPodium = (result: ResultWithRider) =>
  result.outcome === "classified" && result.position !== null && result.position <= PODIUM_LIMIT;

const riderName = (result: ResultWithRider) =>
  result.rider ? `${result.rider.firstName} ${result.rider.lastName}` : site.labels.tbc;

/** A single race result presented as a race graphic: circuit, season, podium positions. */
export function ResultHighlight({ event, variant = "feature", className }: ResultHighlightProps) {
  const isFeature = variant === "feature";
  const podium = event.resultsWithRiders.filter(isPodium);
  const others = event.resultsWithRiders.filter((result) => !isPodium(result));

  return (
    <article className={cn("relative isolate flex flex-col overflow-hidden border border-line bg-ink p-6 md:p-10", className)}>
      {isFeature && (
        <>
          <CoverImage image={event.image} decorative sizes="(min-width: 1024px) 58vw, 100vw" className="-z-20 opacity-60" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/85 to-ink/40" />
        </>
      )}

      <header className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.68rem] uppercase tracking-[0.22em]">
        <span className="text-racing">{event.championship?.name ?? site.labels.tbc}</span>
        {event.conditions && <span className="border border-bone/25 px-2.5 py-1 text-mist">{event.conditions}</span>}
      </header>

      <h3
        className={cn(
          "mt-6 font-display font-extrabold uppercase text-bone",
          isFeature ? "text-display-xl" : "text-display-md",
        )}
      >
        {event.circuit.name} <span className="text-outline italic">{event.season}</span>
      </h3>

      <ol className={cn("border-t border-bone/15", isFeature ? "mt-10" : "mt-8")}>
        {podium.map((result) => (
          <li
            key={`${result.riderId}-${result.session ?? "race"}`}
            className="grid grid-cols-[auto_1fr_auto] items-center gap-x-5 border-b border-bone/15 py-4 md:gap-x-8"
          >
            <span
              className={cn(
                "min-w-[1em] font-display font-extrabold italic leading-none text-racing",
                isFeature ? "text-display-lg" : "text-display-md",
              )}
            >
              {formatResult(result)}
            </span>
            <span className="font-display uppercase leading-[0.95]">
              <span className="block text-base font-semibold text-mist md:text-lg">{result.rider?.firstName}</span>
              <span className={cn("block font-extrabold text-bone", isFeature ? "text-display-sm" : "text-2xl")}>
                {result.rider?.lastName ?? site.labels.tbc}
              </span>
            </span>
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-steel">
              {result.rider?.number ? `#${result.rider.number}` : result.rider?.role === "wildcard" ? site.labels.wildcard : ""}
            </span>
          </li>
        ))}
      </ol>

      {others.length > 0 && (
        <p className="mt-5 font-mono text-[0.68rem] uppercase leading-relaxed tracking-[0.14em] text-steel">
          {site.labels.alsoClassified}:{" "}
          {others.map((result, index) => (
            <span key={result.riderId} className="text-mist">
              {index > 0 && " · "}
              {riderName(result)} {formatResult(result)}
            </span>
          ))}
        </p>
      )}
    </article>
  );
}
