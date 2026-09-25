import { Container } from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { RiderCard } from "@/components/ui/RiderCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home } from "@/data/home";
import { site } from "@/data/site";
import type { RiderWithChampionship } from "@/lib/content";

type RidersSectionProps = {
  riders: RiderWithChampionship[];
};

export function RidersSection({ riders }: RidersSectionProps) {
  const copy = home.riders;

  return (
    <section id="riders" aria-labelledby="riders-title" className="section-y overflow-hidden bg-ink">
      <Container>
        <Reveal>
          <SectionHeading
            id="riders-title"
            eyebrow={copy.eyebrow}
            title={copy.title}
            intro={copy.intro}
            action={
              <p aria-hidden className="flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.24em] text-steel lg:hidden">
                {site.labels.swipe}
                <ArrowRightIcon className="size-4" />
              </p>
            }
          />
        </Reveal>
      </Container>

      {/* Mobile/tablet: swipeable carousel with snap. Desktop: 3-column grid. */}
      <ul className="container-site scrollbar-none mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto [scroll-padding-inline:var(--gutter)] md:mt-16 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible">
        {riders.map((rider, index) => (
          <li key={rider.id} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-auto">
            <Reveal delay={index * 110}>
              <RiderCard rider={rider} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
