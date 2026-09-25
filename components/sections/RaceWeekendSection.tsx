import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { RaceCard } from "@/components/ui/RaceCard";
import { ResultsTable } from "@/components/ui/ResultsTable";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home } from "@/data/home";
import { site } from "@/data/site";
import type { RaceWithDetails } from "@/lib/content";
import { formatDateRange } from "@/lib/format";

type RaceWeekendSectionProps = {
  latestRace: RaceWithDetails | null;
  upcomingRaces: RaceWithDetails[];
};

export function RaceWeekendSection({ latestRace, upcomingRaces }: RaceWeekendSectionProps) {
  const copy = home.raceWeekend;
  const [nextRace, ...laterRaces] = upcomingRaces;
  const backgroundImage = (latestRace ?? nextRace)?.image;

  return (
    <section id="race-weekend" aria-labelledby="race-weekend-title" className="section-y relative isolate overflow-hidden bg-ink">
      {backgroundImage && (
        <Image src={backgroundImage.src} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      )}
      <div aria-hidden className="absolute inset-0 -z-10 bg-scrim" />

      <Container>
        <Reveal>
          <SectionHeading
            id="race-weekend-title"
            eyebrow={copy.eyebrow}
            title={copy.title}
            action={<DemoBadge label={site.labels.mockData} className="text-bone" />}
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:mt-16 lg:grid-cols-12">
          {latestRace && (
            <Reveal className="lg:col-span-7">
              <RaceCard
                race={latestRace}
                label={site.labels.latestRace}
                className="h-full"
                footer={
                  <Button href={copy.reportCta.href} variant="ghost">
                    {copy.reportCta.label}
                  </Button>
                }
              >
                <h4 className="mb-2 font-mono text-[0.68rem] uppercase tracking-[0.24em] text-steel">{copy.resultsTitle}</h4>
                {latestRace.resultsWithRiders.length > 0 ? (
                  <ResultsTable
                    caption={`${copy.resultsTitle} — ${latestRace.circuit.name}`}
                    results={latestRace.resultsWithRiders}
                  />
                ) : (
                  <p className="text-steel">{copy.noResults}</p>
                )}
              </RaceCard>
            </Reveal>
          )}

          <div className="flex flex-col gap-6 lg:col-span-5">
            {nextRace && (
              <Reveal delay={120}>
                <RaceCard
                  race={nextRace}
                  label={site.labels.nextRace}
                  featureDate
                  highlight
                  footer={
                    <Button href={copy.nextCta.href} variant="secondary" size="sm">
                      {copy.nextCta.label}
                    </Button>
                  }
                />
              </Reveal>
            )}

            {laterRaces.length > 0 && (
              <Reveal delay={200}>
                <div className="border border-bone/12 bg-ink/70 p-6 backdrop-blur-md md:p-8">
                  <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-steel">{site.labels.upcoming}</h3>
                  <ul className="mt-4">
                    {laterRaces.map((race) => (
                      <li
                        key={race.id}
                        className="flex items-baseline justify-between gap-4 border-b border-bone/10 py-3.5 last:border-b-0"
                      >
                        <span className="font-display text-lg font-semibold uppercase text-bone">{race.circuit.name}</span>
                        <time dateTime={race.startDate} className="shrink-0 font-mono text-xs uppercase tracking-[0.12em] text-mist">
                          {formatDateRange(race.startDate, race.endDate)}
                        </time>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
