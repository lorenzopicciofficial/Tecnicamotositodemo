import { TEAM_PHOTO_CREDIT } from "@/data/sources";
import type { GalleryItem } from "@/lib/types";

/**
 * Archive photos from the team's current website (low resolution, various seasons).
 * `layout` sets the position in the desktop mosaic: the current wide/tall/default
 * sequence fills a 12-column grid without gaps.
 */
const photo = (
  id: string,
  file: string,
  alt: string,
  width: number,
  height: number,
  caption: string,
  category: GalleryItem["category"],
  layout: GalleryItem["layout"],
  objectPosition?: string,
): GalleryItem => ({
  id,
  image: { src: `/images/gallery/${file}`, alt, width, height, objectPosition, credit: TEAM_PHOTO_CREDIT },
  caption,
  category,
  raceId: null,
  layout,
  verification: "public-source",
  sourceIds: ["tecnica-moto-site"],
});

export const gallery: GalleryItem[] = [
  photo("on-track", "on-track-23.jpg", "Rider on a number 23 bike leaning through a corner", 1024, 682, "On track", "on-track", "wide", "center 45%"),
  photo("podium", "podium.jpg", "Tecnica Moto Racing riders and crew celebrating on the podium", 666, 768, "Podium", "podium", "tall"),
  photo("grid", "grid.jpg", "Rider giving a thumbs up on the grid before the start", 1024, 682, "Starting grid", "grid", "default", "65% center"),
  photo("garage", "garage.jpg", "Two race bikes ready in the team garage", 1024, 768, "Garage", "garage", "default"),
  photo("pit-lane", "pit-lane.jpg", "Riders lined up in the pit lane before a session", 603, 768, "Pit lane", "riders", "tall"),
  photo("team-lineup", "team-lineup.jpg", "The Tecnica Moto Racing team lined up with its bikes", 1024, 431, "The team", "paddock", "wide"),
];
