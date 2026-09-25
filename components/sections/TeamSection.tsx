import { Container } from "@/components/ui/Container";
import { CoverImage } from "@/components/ui/CoverImage";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home } from "@/data/home";
import { formatValue } from "@/lib/format";
import type { Team, TeamMember } from "@/lib/types";

type TeamSectionProps = {
  team: Team;
  people: TeamMember[];
};

export function TeamSection({ team, people }: TeamSectionProps) {
  const copy = home.team;
  const [manager] = people;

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
              <CoverImage image={team.images.primary} sizes="(min-width: 1024px) 42vw, (min-width: 640px) 72vw, 86vw" />
            </Reveal>
            <Reveal
              delay={180}
              className="absolute bottom-0 left-0 aspect-[4/3] w-[58%] overflow-hidden border-[6px] border-ink sm:w-[46%] lg:w-[58%]"
            >
              <CoverImage image={team.images.secondary} sizes="(min-width: 1024px) 26vw, (min-width: 640px) 46vw, 58vw" />
            </Reveal>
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
              <dl className="mt-10 border-t border-line sm:grid sm:grid-cols-3 sm:border-b">
                {team.facts.map((fact, index) => (
                  <div
                    key={fact.label}
                    className={
                      "flex items-baseline justify-between gap-4 border-b border-line py-4 sm:block sm:border-b-0 sm:py-5 " +
                      (index > 0 ? "sm:border-l sm:pl-4" : "sm:pr-4")
                    }
                  >
                    <dt className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-steel">{fact.label}</dt>
                    <dd className="text-right font-display text-lg font-semibold uppercase leading-tight text-bone sm:mt-2 sm:text-left">
                      {formatValue(fact.value)}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

        <ol className="mt-20 grid gap-10 md:grid-cols-3 md:gap-6 lg:mt-28">
          {team.history.map((milestone, index) => (
            <li key={milestone.yearLabel} className="border-t border-line pt-6">
              <Reveal delay={index * 100} className="grid grid-cols-[5.5rem_1fr] gap-x-4 md:block">
                <p className="flex items-center gap-3 font-display text-2xl font-extrabold uppercase leading-none text-bone md:text-display-md">
                  <span aria-hidden className="h-5 w-1 shrink-0 bg-racing md:h-6" />
                  {milestone.yearLabel}
                </p>
                <div>
                  <h3 className="font-display text-xl font-bold uppercase leading-tight text-bone md:mt-4">{milestone.title}</h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-steel">{milestone.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        {manager && (
          <Reveal className="mt-20 lg:mt-28">
            <article className="grid grid-cols-[6.5rem_1fr] gap-x-5 gap-y-8 border border-line bg-carbon p-5 sm:grid-cols-[10rem_1fr] md:p-8 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-6 lg:p-0">
              {manager.portrait && (
                <div className="relative aspect-[4/5] overflow-hidden lg:col-span-4 lg:row-span-2">
                  <CoverImage image={manager.portrait} sizes="(min-width: 1024px) 30vw, 10rem" />
                </div>
              )}
              <div className="self-center lg:col-span-7 lg:self-end lg:pt-10">
                <Eyebrow className="text-steel">{copy.managerEyebrow}</Eyebrow>
                <h3 className="mt-4 font-display text-display-lg font-extrabold uppercase text-bone">
                  {manager.firstName} <span className="text-outline italic">{manager.lastName}</span>
                </h3>
                <ul className="mt-5 hidden flex-wrap gap-2 sm:flex">
                  {manager.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="border border-bone/15 px-2.5 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-mist"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
              {manager.bio && (
                <p className="col-span-2 max-w-2xl text-base leading-relaxed text-mist lg:col-span-7 lg:col-start-5 lg:self-start lg:pb-10">
                  {manager.bio}
                </p>
              )}
            </article>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
