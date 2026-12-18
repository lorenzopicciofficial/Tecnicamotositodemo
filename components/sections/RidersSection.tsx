import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { RiderRoster } from "@/components/ui/RiderRoster";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home } from "@/data/home";
import { site } from "@/data/site";
import type { ChampionshipOverview, RiderWithChampionship } from "@/lib/content";

type RidersSectionProps = {
  riders: RiderWithChampionship[];
  programs: ChampionshipOverview[];
};

export function RidersSection({ riders, programs }: RidersSectionProps) {
  const copy = home.riders;

  return (
    <section id="riders" aria-labelledby="riders-title" className="section-y bg-carbon">
      <Container>
        <Reveal>
          <SectionHeading id="riders-title" eyebrow={copy.eyebrow} title={copy.title} />
        </Reveal>
        <Reveal delay={120} className="mt-12 md:mt-14">
          <RiderRoster
            riders={riders}
            filters={programs.map((program) => ({ id: program.id, label: program.name }))}
            labels={{ all: site.labels.all, filterRiders: site.labels.filterRiders }}
          />
        </Reveal>
      </Container>
    </section>
  );
}
