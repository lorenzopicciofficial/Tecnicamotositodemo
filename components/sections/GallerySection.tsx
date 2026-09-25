import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CoverImage } from "@/components/ui/CoverImage";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home } from "@/data/home";
import { site } from "@/data/site";
import { hasPlaceholders } from "@/lib/content";
import { cn } from "@/lib/cn";
import type { GalleryItem, GalleryLayout } from "@/lib/types";

type GallerySectionProps = {
  items: GalleryItem[];
};

const layoutClass: Record<GalleryLayout, string> = {
  wide: "md:col-span-2 md:aspect-[16/9] lg:col-span-8 lg:row-span-2",
  tall: "md:aspect-[4/3] lg:col-span-4 lg:row-span-3",
  default: "md:aspect-[4/3] lg:col-span-4 lg:row-span-2",
};

const sizes: Record<GalleryLayout, string> = {
  wide: "(min-width: 1024px) 64vw, (min-width: 768px) 100vw, 78vw",
  tall: "(min-width: 1024px) 32vw, (min-width: 768px) 50vw, 78vw",
  default: "(min-width: 1024px) 32vw, (min-width: 768px) 50vw, 78vw",
};

export function GallerySection({ items }: GallerySectionProps) {
  const copy = home.gallery;

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section-y overflow-hidden bg-carbon">
      <Container>
        <Reveal>
          <SectionHeading
            id="gallery-title"
            eyebrow={copy.eyebrow}
            title={copy.title}
            action={
              <div className="flex flex-wrap items-center gap-6">
                {hasPlaceholders(items) && <DemoBadge label={site.labels.placeholderImages} className="text-bone" />}
                <Button href={copy.cta.href} variant="ghost">
                  {copy.cta.label}
                </Button>
              </div>
            }
          />
        </Reveal>
      </Container>

      {/* Mobile: swipeable strip. Tablet: 2 columns. Desktop: 12-column mosaic. */}
      <ul className="container-site scrollbar-none mt-12 flex snap-x snap-mandatory gap-3 overflow-x-auto [scroll-padding-inline:var(--gutter)] md:mt-16 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible lg:grid-flow-dense lg:grid-cols-12 lg:auto-rows-[clamp(9rem,13vw,13rem)]">
        {items.map((item, index) => (
          <li
            key={item.id}
            className={cn(
              "relative aspect-[4/5] w-[78%] shrink-0 snap-start md:w-auto lg:aspect-auto",
              layoutClass[item.layout],
            )}
          >
            <Reveal delay={(index % 3) * 90} className="h-full">
              <figure className="group relative h-full overflow-hidden bg-ink">
                <CoverImage
                  image={item.image}
                  sizes={sizes[item.layout]}
                  className="transition-transform duration-[1400ms] ease-racing group-hover:scale-[1.05]"
                />
                {item.caption && (
                  <figcaption className="absolute inset-x-0 bottom-0 bg-card-fade p-5 pt-16 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-bone transition-opacity duration-500 lg:opacity-0 lg:group-hover:opacity-100">
                    {item.caption}
                  </figcaption>
                )}
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
