import { Container } from "@/components/ui/Container";
import { ProgramCard } from "@/components/ui/ProgramCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home } from "@/data/home";
import type { ChampionshipOverview } from "@/lib/content";

type RacingSectionProps = {
  programs: ChampionshipOverview[];
};

export function RacingSection({ programs }: RacingSectionProps) {
  const copy = home.racing;

  return (
    <section id="racing" aria-labelledby="racing-title" className="section-y bg-carbon">
      <Container>
        <Reveal>
          <SectionHeading id="racing-title" eyebrow={copy.eyebrow} title={copy.title} />
        </Reveal>

        {/* The grid adapts to the number of real programs instead of forcing a fixed count. */}
        <ul className={programs.length > 1 ? "mt-14 grid gap-6 md:mt-16 lg:grid-cols-2" : "mt-14 md:mt-16"}>
          {programs.map((program, index) => (
            <li key={program.id}>
              <Reveal delay={index * 120} className="h-full">
                <ProgramCard program={program} labels={copy} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
