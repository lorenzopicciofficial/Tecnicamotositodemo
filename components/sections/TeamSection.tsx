import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home } from "@/data/home";
import { formatValue } from "@/lib/format";
import type { Team } from "@/lib/types";

type TeamSectionProps = {
  team: Team;
};

export function TeamSection({ team }: TeamSectionProps) {
  const copy = home.team;
  const foundedFact = team.facts[0];

  return (
    <section id="team" aria-labelledby="team-title" className="section-y relative overflow-hidden bg-ink">
      <Container>
        {/* Mobile order: heading → images → text. Desktop: text column left, images right. */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-0">
          <Reveal className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
            <SectionHeading id="team-title" eyebrow={copy.eyebrow} title={copy.title} />
          </Reveal>

          <div className="relative pb-16 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:pb-24">
            <Reveal className="relative ml-auto aspect-[4/5] w-[86%] overflow-hidden sm:w-[72%] lg:w-[86%]">
              <Image
                src={team.images.primary.src}
                alt={team.images.primary.alt}
                fill
                sizes="(min-width: 1024px) 42vw, (min-width: 640px) 72vw, 86vw"
                className="object-cover"
              />
            </Reveal>
            <Reveal
              delay={180}
              className="absolute bottom-0 left-0 aspect-[4/3] w-[58%] overflow-hidden border-[6px] border-ink sm:w-[46%] lg:w-[58%]"
            >
              <Image
                src={team.images.secondary.src}
                alt={team.images.secondary.alt}
                fill
                sizes="(min-width: 1024px) 26vw, (min-width: 640px) 46vw, 58vw"
                className="object-cover"
              />
            </Reveal>
            {foundedFact && (
              <p
                aria-hidden
                className="absolute left-0 top-0 hidden font-mono text-[0.65rem] uppercase tracking-[0.3em] text-steel [writing-mode:vertical-rl] sm:block"
              >
                {foundedFact.label} — {formatValue(foundedFact.value)}
              </p>
            )}
          </div>

          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:pt-10">
            <Reveal delay={100}>
              <div className="space-y-5 text-lg leading-relaxed text-mist">
                {team.intro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={160}>
              <dl className="mt-10 grid grid-cols-3 border-y border-line">
                {team.facts.map((fact, index) => (
                  <div key={fact.label} className={index > 0 ? "border-l border-line py-5 pl-4" : "py-5 pr-4"}>
                    <dt className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-steel">{fact.label}</dt>
                    <dd className="mt-2 font-display text-lg font-semibold uppercase leading-tight text-bone md:text-xl">
                      {formatValue(fact.value)}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={220} className="mt-10">
              <Button href={copy.cta.href} variant="ghost">
                {copy.cta.label}
              </Button>
            </Reveal>
          </div>
        </div>

        <ul className="mt-20 grid gap-px border border-line bg-line sm:grid-cols-2 lg:mt-28 lg:grid-cols-4">
          {team.pillars.map((pillar, index) => (
            <li key={pillar.title} className="bg-ink">
              <Reveal
                delay={index * 90}
                className="group grid h-full grid-cols-[2.5rem_1fr] p-6 transition-colors duration-500 hover:bg-carbon sm:block md:p-9"
              >
                <span className="pt-1.5 font-mono text-xs tracking-[0.2em] text-racing">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-display-sm font-bold uppercase text-bone sm:mt-8">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-steel sm:mt-3">{pillar.description}</p>
                  <span
                    aria-hidden
                    className="mt-8 hidden h-px w-10 bg-bone/20 transition-all duration-500 ease-racing group-hover:w-20 group-hover:bg-racing sm:block"
                  />
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
