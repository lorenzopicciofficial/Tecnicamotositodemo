import { Button } from "@/components/ui/Button";
import { CoverImage } from "@/components/ui/CoverImage";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import type { ChampionshipOverview } from "@/lib/content";
import { formatDateRange, formatResult, formatValue } from "@/lib/format";

type ProgramCardProps = {
  program: ChampionshipOverview;
  labels: { highlightLabel: string; nextLabel: string };
  className?: string;
};

/** A racing program (championship) the team competes in, with riders and key results. */
export function ProgramCard({ program, labels, className }: ProgramCardProps) {
  const { bestResult, nextRound } = program;

  return (
    <article className={cn("group flex h-full flex-col border border-line bg-ink", className)}>
      <div className="relative aspect-[16/10] overflow-hidden">
        <CoverImage
          image={program.image}
          sizes="(min-width: 1024px) 46vw, 100vw"
          className="transition-transform duration-[1400ms] ease-racing group-hover:scale-[1.04]"
        />
        <div aria-hidden className="absolute inset-0 bg-card-fade" />
        <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-racing">{formatValue(program.season)}</p>
          <h3 className="mt-2 font-display text-display-md font-extrabold uppercase text-bone">{program.name}</h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-8">
        <dl className="grid grid-cols-2 gap-6 font-mono text-[0.65rem] uppercase tracking-[0.18em]">
          <div>
            <dt className="text-steel">{site.labels.bike}</dt>
            <dd className="mt-1.5 font-display text-lg font-semibold tracking-normal text-bone">{formatValue(program.bike)}</dd>
          </div>
          <div>
            <dt className="text-steel">{site.labels.riders}</dt>
            <dd className="mt-1.5 font-display text-lg font-semibold tracking-normal text-bone">{program.riders.length}</dd>
          </div>
        </dl>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${site.labels.riders} — ${program.name}`}>
          {program.riders.map((rider) => (
            <li
              key={rider.id}
              className="border border-bone/15 px-2.5 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-mist"
            >
              <span className="text-racing">{rider.number ?? site.labels.wildcard}</span> {rider.lastName}
            </li>
          ))}
        </ul>

        <div
          className={cn("mt-8 grid gap-px border border-line bg-line", bestResult && nextRound && "sm:grid-cols-2")}
        >
          {bestResult && (
            <div className="bg-ink p-4">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-steel">{labels.highlightLabel}</p>
              <p className="mt-2 font-display text-xl font-bold uppercase text-bone">
                <span className="text-racing">{formatResult(bestResult)}</span> {bestResult.event.circuit.name}
              </p>
              <p className="mt-1 text-sm text-mist">
                {bestResult.rider ? `${bestResult.rider.firstName} ${bestResult.rider.lastName}` : site.labels.tbc}
              </p>
            </div>
          )}
          {nextRound && (
            <div className="bg-ink p-4">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-steel">{labels.nextLabel}</p>
              <p className="mt-2 font-display text-xl font-bold uppercase text-bone">{nextRound.circuit.name}</p>
              <p className="mt-1 text-sm text-mist">
                <time dateTime={nextRound.startDate ?? undefined}>{formatDateRange(nextRound.startDate, nextRound.endDate)}</time>
              </p>
            </div>
          )}
        </div>

        {program.officialUrl && (
          <div className="mt-auto pt-8">
            <Button href={program.officialUrl} variant="ghost">
              {site.labels.officialSite}
            </Button>
          </div>
        )}
      </div>
    </article>
  );
}
