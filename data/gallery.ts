import type { GalleryItem } from "@/lib/types";

/**
 * PLACEHOLDER images, organised by the kind of shot to request from the team.
 * `layout` sets the position in the desktop mosaic: the current wide/tall/default
 * sequence fills a 12-column grid without gaps.
 */
export const gallery: GalleryItem[] = [
  {
    id: "gallery-01",
    image: { src: "/images/gallery/gallery-01.svg", alt: "Placeholder: bike leaning into a corner", width: 2000, height: 1250, isPlaceholder: true },
    caption: "On track",
    category: "on-track",
    raceId: null,
    layout: "wide",
    verification: "placeholder",
  },
  {
    id: "gallery-02",
    image: { src: "/images/gallery/gallery-02.svg", alt: "Placeholder: rider in the pit box before a session", width: 1000, height: 1400, isPlaceholder: true },
    caption: "Riders",
    category: "riders",
    raceId: null,
    layout: "tall",
    verification: "placeholder",
  },
  {
    id: "gallery-03",
    image: { src: "/images/gallery/gallery-03.svg", alt: "Placeholder: brake disc and caliper", width: 1200, height: 1200, isPlaceholder: true },
    caption: "Technical detail",
    category: "technical",
    raceId: null,
    layout: "default",
    verification: "placeholder",
  },
  {
    id: "gallery-04",
    image: { src: "/images/gallery/gallery-04.svg", alt: "Placeholder: race in wet conditions", width: 1600, height: 1000, isPlaceholder: true },
    caption: "Wet race",
    category: "wet-race",
    raceId: "suzuki-2026-misano",
    layout: "default",
    verification: "placeholder",
  },
  {
    id: "gallery-05",
    image: { src: "/images/gallery/gallery-05.svg", alt: "Placeholder: mechanics working in the garage", width: 1200, height: 1200, isPlaceholder: true },
    caption: "Garage",
    category: "garage",
    raceId: null,
    layout: "tall",
    verification: "placeholder",
  },
  {
    id: "gallery-06",
    image: { src: "/images/gallery/gallery-06.svg", alt: "Placeholder: starting grid before the race", width: 2000, height: 1250, isPlaceholder: true },
    caption: "Starting grid",
    category: "grid",
    raceId: null,
    layout: "wide",
    verification: "placeholder",
  },
];
