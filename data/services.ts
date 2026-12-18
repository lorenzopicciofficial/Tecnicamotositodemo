import type { Service } from "@/lib/types";

/**
 * "Race with us" services, as described in the team's public material.
 * Scope, availability and pricing (contact-only for now) to be confirmed by the team.
 */
export const services: Service[] = [
  {
    id: "race-support",
    title: "Race support",
    summary: "Trackside technical assistance at race weekends, track days and testing.",
    context: ["Races", "Track days", "Testing"],
    verification: "public-source",
    sourceIds: ["tecnica-moto-site"],
  },
  {
    id: "bike-rental",
    title: "Bike rental",
    summary: "Motorcycles prepared for racing and track activity.",
    context: ["Racing", "Track"],
    verification: "public-source",
    sourceIds: ["tecnica-moto-site"],
  },
  {
    id: "technical-setup",
    title: "Technical setup",
    summary: "Mechanical and electronic setup, including support for rider-owned bikes.",
    context: ["Mechanical", "Electronics", "Own bike"],
    verification: "public-source",
    sourceIds: ["tecnica-moto-site"],
  },
  {
    id: "rider-coaching",
    title: "Rider coaching",
    summary: "Riding instruction with the team, from safe riding to track and sport riding.",
    context: ["Safe riding", "Track riding", "Sport riding"],
    verification: "public-source",
    sourceIds: ["tecnica-moto-site"],
  },
];
