import type { GalleryItem } from "@/lib/types";

/**
 * DEMO DATA — placeholder images. `layout` controls the position in the desktop mosaic:
 * the current wide/tall/default sequence fills a 12-column grid without gaps.
 */
export const gallery: GalleryItem[] = [
  {
    id: "gallery-01",
    image: { src: "/images/gallery/gallery-01.svg", alt: "Placeholder: bike leaning into a corner", width: 2000, height: 1250, isPlaceholder: true },
    caption: "Caption placeholder — on track",
    raceId: null,
    layout: "wide",
  },
  {
    id: "gallery-02",
    image: { src: "/images/gallery/gallery-02.svg", alt: "Placeholder: rider portrait in the pit box", width: 1000, height: 1400, isPlaceholder: true },
    caption: "Caption placeholder — pit box",
    raceId: null,
    layout: "tall",
  },
  {
    id: "gallery-03",
    image: { src: "/images/gallery/gallery-03.svg", alt: "Placeholder: mechanical detail of the bike", width: 1200, height: 1200, isPlaceholder: true },
    caption: "Caption placeholder — details",
    raceId: null,
    layout: "default",
  },
  {
    id: "gallery-04",
    image: { src: "/images/gallery/gallery-04.svg", alt: "Placeholder: motion blur on the main straight", width: 1600, height: 1000, isPlaceholder: true },
    caption: "Caption placeholder — full speed",
    raceId: null,
    layout: "default",
  },
  {
    id: "gallery-05",
    image: { src: "/images/gallery/gallery-05.svg", alt: "Placeholder: the team garage", width: 1200, height: 1200, isPlaceholder: true },
    caption: "Caption placeholder — garage",
    raceId: null,
    layout: "tall",
  },
  {
    id: "gallery-06",
    image: { src: "/images/gallery/gallery-06.svg", alt: "Placeholder: starting grid before the race", width: 2000, height: 1250, isPlaceholder: true },
    caption: "Caption placeholder — starting grid",
    raceId: null,
    layout: "wide",
  },
];
