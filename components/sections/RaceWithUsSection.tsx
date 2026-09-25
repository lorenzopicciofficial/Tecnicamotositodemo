import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CoverImage } from "@/components/ui/CoverImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home } from "@/data/home";
import type { ImageAsset, Service } from "@/lib/types";

type RaceWithUsSectionProps = {
  services: Service[];
  image: ImageAsset;
};

export function RaceWithUsSection({ services, image }: RaceWithUsSectionProps) {
  const copy = home.services;

  return (
    <section id="services" aria-labelledby="services-title" className="section-y bg-ink">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionHeading id="services-title" eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />
          </Reveal>
          <Reveal delay={100} className="mt-10 hidden lg:block">
            <div className="relative aspect-[4/3] overflow-hidden">
              <CoverImage image={image} sizes="36vw" />
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7 lg:pt-4">
          <ol className="border-t border-line">
            {services.map((service, index) => (
              <li key={service.id} className="border-b border-line">
                <Reveal delay={index * 80}>
                  <article className="group relative grid grid-cols-[2.5rem_1fr] gap-x-4 py-7 md:grid-cols-[3.5rem_1fr] md:py-9">
                    <span
                      aria-hidden
                      className="absolute left-0 top-0 h-full w-0.5 origin-top scale-y-0 bg-racing transition-transform duration-500 ease-racing group-hover:scale-y-100"
                    />
                    <span className="pt-2 pl-3 font-mono text-xs tracking-[0.2em] text-racing">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-display-sm font-extrabold uppercase text-bone">{service.title}</h3>
                      <p className="mt-2 max-w-lg leading-relaxed text-mist">{service.summary}</p>
                      <p className="mt-4 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-steel">
                        {service.context.join(" / ")}
                      </p>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <Button href={copy.cta.href}>{copy.cta.label}</Button>
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-steel">{copy.note}</p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
