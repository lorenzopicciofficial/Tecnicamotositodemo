import { Container } from "@/components/ui/Container";
import { ResultHighlight } from "@/components/ui/ResultHighlight";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home } from "@/data/home";
import type { RaceEventWithDetails } from "@/lib/content";

type RaceHighlightsSectionProps = {
  highlights: RaceEventWithDetails[];
};

export function RaceHighlightsSection({ highlights }: RaceHighlightsSectionProps) {
  const copy = home.highlights;
  const [featured, ...others] = highlights;

  if (!featured) return null;

  return (
    <section id="results" aria-labelledby="results-title" className="section-y bg-ink">
      <Container>
        <Reveal>
          <SectionHeading id="results-title" eyebrow={copy.eyebrow} title={copy.title} />
        </Reveal>

        <div className="mt-14 grid gap-6 md:mt-16 lg:grid-cols-12">
          <Reveal className={others.length > 0 ? "lg:col-span-7" : "lg:col-span-12"}>
            <ResultHighlight event={featured} className="h-full" />
          </Reveal>
          {others.length > 0 && (
            <div className="flex flex-col gap-6 lg:col-span-5">
              {others.map((event, index) => (
                <Reveal key={event.id} delay={120 + index * 100} className="flex-1">
                  <ResultHighlight event={event} variant="compact" className="h-full" />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
