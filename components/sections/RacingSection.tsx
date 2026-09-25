import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home } from "@/data/home";
import { site } from "@/data/site";
import type { ChampionshipWithRiders } from "@/lib/content";
import { formatValue } from "@/lib/format";

type RacingSectionProps = {
  championships: ChampionshipWithRiders[];
};

export function RacingSection({ championships }: RacingSectionProps) {
  const copy = home.racing;

  return (
    <section id="racing" aria-labelledby="racing-title" className="section-y bg-carbon">
      <Container>
        <Reveal>
          <SectionHeading
            id="racing-title"
            eyebrow={copy.eyebrow}
            title={copy.title}
            intro={copy.intro}
            action={
              <Button href={copy.cta.href} variant="secondary">
                {copy.cta.label}
              </Button>
            }
          />
        </Reveal>

        <ol className="mt-14 border-t border-line md:mt-20">
          {championships.map((championship, index) => (
            <li key={championship.id} className="border-b border-line">
              <Reveal delay={index * 80}>
                <article className="group relative grid gap-6 py-8 lg:grid-cols-[4.5rem_minmax(0,1fr)_17rem_19rem] lg:items-center lg:gap-10 lg:py-10">
                  <span
                    aria-hidden
                    className="absolute left-0 top-0 hidden h-full w-0.5 origin-top scale-y-0 bg-racing transition-transform duration-500 ease-racing group-hover:scale-y-100 lg:block"
                  />

                  <div className="relative aspect-[16/9] overflow-hidden sm:aspect-[21/9] lg:order-last lg:aspect-[16/10]">
                    <Image
                      src={championship.image.src}
                      alt={championship.image.alt}
                      fill
                      sizes="(min-width: 1024px) 19rem, 100vw"
                      className="object-cover grayscale transition-[filter,transform] duration-700 ease-racing group-hover:scale-[1.04] group-hover:grayscale-0"
                    />
                  </div>

                  <span className="font-mono text-sm tracking-[0.2em] text-racing lg:pl-6">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <h3 className="font-display text-display-md font-bold uppercase text-bone transition-transform duration-500 ease-racing lg:group-hover:translate-x-2">
                      {championship.name}
                    </h3>
                    <p className="mt-3 max-w-xl leading-relaxed text-steel">{championship.description}</p>
                  </div>

                  <dl className="grid grid-cols-3 gap-4 font-mono text-[0.65rem] uppercase tracking-[0.18em]">
                    <div>
                      <dt className="text-steel">{site.labels.category}</dt>
                      <dd className="mt-1.5 text-bone">{formatValue(championship.category)}</dd>
                    </div>
                    <div>
                      <dt className="text-steel">{site.labels.season}</dt>
                      <dd className="mt-1.5 text-bone">{formatValue(championship.season)}</dd>
                    </div>
                    <div>
                      <dt className="text-steel">{site.labels.riders}</dt>
                      <dd className="mt-1.5 text-bone">{formatValue(championship.riders.length || null)}</dd>
                    </div>
                  </dl>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
