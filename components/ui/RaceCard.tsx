import type { ReactNode } from "react";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import type { RaceWithDetails } from "@/lib/content";
import { formatCountry, formatDateRange, formatRoundNumber, getDateRangeParts } from "@/lib/format";

type RaceCardProps = {
  race: RaceWithDetails;
  label: string;
  /** Large typographic date, used for the next race. */
  featureDate?: boolean;
  highlight?: boolean;
  children?: ReactNode;
  footer?: ReactNode;
  className?: string;
};

export function RaceCard({ race, label, featureDate = false, highlight = false, children, footer, className }: RaceCardProps) {
  const dateParts = getDateRangeParts(race.startDate, race.endDate);

  return (
    <article
      className={cn(
        "relative flex flex-col border border-bone/12 bg-ink/70 p-6 backdrop-blur-md md:p-9",
        className,
      )}
    >
      {highlight && <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-racing" />}

      <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[0.68rem] uppercase tracking-[0.22em]">
        <span className="text-bone">{label}</span>
        <span className={cn("px-2.5 py-1", race.status === "upcoming" ? "bg-racing text-white" : "bg-bone/10 text-mist")}>
          {site.labels.raceStatus[race.status]}
        </span>
      </div>

      {featureDate && (
        <p className="mt-8 font-display font-extrabold uppercase leading-none">
          <time dateTime={race.startDate} className="block text-display-xl text-bone">
            {dateParts.days}
          </time>
          <span className="mt-2 block text-display-sm text-racing">{dateParts.monthYear}</span>
        </p>
      )}

      <h3 className={cn("font-display font-bold uppercase text-bone", featureDate ? "mt-6 text-display-sm" : "mt-8 text-display-md")}>
        {race.circuit.name}
      </h3>

      <dl
        className={cn(
          "mt-5 grid grid-cols-2 gap-x-6 gap-y-3 font-mono text-[0.68rem] uppercase tracking-[0.16em]",
          !featureDate && "sm:grid-cols-4",
        )}
      >
        <div>
          <dt className="text-steel">{site.labels.round}</dt>
          <dd className="mt-1 text-bone">{formatRoundNumber(race.round)}</dd>
        </div>
        <div>
          <dt className="text-steel">{site.labels.date}</dt>
          <dd className="mt-1 text-bone">
            <time dateTime={race.startDate}>{formatDateRange(race.startDate, race.endDate)}</time>
          </dd>
        </div>
        <div>
          <dt className="text-steel">{site.labels.championship}</dt>
          <dd className="mt-1 text-bone">{race.championship?.name ?? site.labels.tbc}</dd>
        </div>
        <div>
          <dt className="text-steel">{site.labels.country}</dt>
          <dd className="mt-1 text-bone">{formatCountry(race.circuit.country)}</dd>
        </div>
      </dl>

      {children && <div className="mt-8">{children}</div>}
      {footer && <div className="mt-auto pt-8">{footer}</div>}
    </article>
  );
}
