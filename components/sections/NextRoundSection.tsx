import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CoverImage } from "@/components/ui/CoverImage";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SeasonCalendar } from "@/components/ui/SeasonCalendar";
import { home } from "@/data/home";
import { site } from "@/data/site";
import type { RaceEventWithDetails } from "@/lib/content";
import { formatCountry, formatDateRange, formatRoundNumber } from "@/lib/format";
import type { RaceEvent } from "@/lib/types";

type NextRoundSectionProps = {
  event: RaceEventWithDetails | null;
  calendar: RaceEvent[];
};

export function NextRoundSection({ event, calendar }: NextRoundSectionProps) {
  const copy = home.nextRound;

  if (!event) return null;

  const championship = event.championship;
  const meta = [
    { label: site.labels.round, value: formatRoundNumber(event.round) },
    { label: site.labels.season, value: String(event.season) },
    { label: site.labels.country, value: formatCountry(event.circuit.country) },
  ];

  return (
    <section
      id="next-round"
      aria-labelledby="next-round-title"
      className="section-y relative isolate overflow-hidden bg-ink"
    >
      <CoverImage image={event.image} decorative sizes="100vw" className="-z-20" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-scrim" />

      <Container className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
        <Reveal className="lg:col-span-7">
          <Eyebrow className="text-steel">{copy.eyebrow}</Eyebrow>
          <p className="mt-6 flex flex-wrap items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-racing">
            {championship?.name ?? site.labels.tbc}
            {event.label && <span className="bg-racing px-2.5 py-1 text-white">{event.label}</span>}
          </p>
          <h2 id="next-round-title" className="mt-5 font-display text-display-2xl font-extrabold uppercase text-bone">
            <span className="sr-only">{copy.eyebrow}: </span>
            {event.circuit.name}
          </h2>
          <p className="mt-4 font-display text-display-md font-bold uppercase text-bone">
            <time dateTime={event.startDate ?? undefined}>{formatDateRange(event.startDate, event.endDate)}</time>
          </p>

          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 font-mono text-[0.68rem] uppercase tracking-[0.18em]">
            {meta.map((item) => (
              <div key={item.label}>
                <dt className="text-steel">{item.label}</dt>
                <dd className="mt-1 text-bone">{item.value}</dd>
              </div>
            ))}
          </dl>

          {championship?.officialUrl && (
            <Button href={championship.officialUrl} variant="secondary" className="mt-10">
              {site.labels.officialSite}
            </Button>
          )}
        </Reveal>

        {calendar.length > 0 && (
          <Reveal delay={150} className="lg:col-span-5">
            <SeasonCalendar
              title={`${copy.calendarTitle} · ${championship?.shortName ?? ""} ${event.season}`}
              events={calendar}
              nextEventId={event.id}
            />
          </Reveal>
        )}
      </Container>
    </section>
  );
}
