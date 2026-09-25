import { championships } from "@/data/championships";
import { gallery } from "@/data/gallery";
import { news } from "@/data/news";
import { partners } from "@/data/partners";
import { races } from "@/data/races";
import { riders } from "@/data/riders";
import { team } from "@/data/team";
import type { Championship, GalleryItem, NewsArticle, Partner, PartnerTier, Race, Rider, Team } from "@/lib/types";

/**
 * Content access layer. Components never import from `data/` directly for
 * collections: when a CMS is introduced, only this file needs to change.
 */

export type RiderWithChampionship = Rider & { championship: Championship | null };
export type ChampionshipWithRiders = Championship & { riders: Rider[] };
export type RaceWithDetails = Race & {
  championship: Championship | null;
  resultsWithRiders: (Race["results"][number] & { rider: Rider | null })[];
};

const byStartDate = (a: Race, b: Race) => a.startDate.localeCompare(b.startDate);

export function getTeam(): Team {
  return team;
}

export function getChampionshipById(id: string | null): Championship | null {
  return championships.find((championship) => championship.id === id) ?? null;
}

export function getRiderById(id: string): Rider | null {
  return riders.find((rider) => rider.id === id) ?? null;
}

export function getChampionships(): ChampionshipWithRiders[] {
  return championships.map((championship) => ({
    ...championship,
    riders: championship.riderIds.map(getRiderById).filter((rider): rider is Rider => rider !== null),
  }));
}

export function getRiders(): RiderWithChampionship[] {
  return riders.map((rider) => ({ ...rider, championship: getChampionshipById(rider.championshipId) }));
}

function withDetails(race: Race): RaceWithDetails {
  return {
    ...race,
    championship: getChampionshipById(race.championshipId),
    resultsWithRiders: race.results.map((result) => ({ ...result, rider: getRiderById(result.riderId) })),
  };
}

export function getLatestRace(): RaceWithDetails | null {
  const completed = races.filter((race) => race.status === "completed").sort(byStartDate);
  const latest = completed.at(-1);
  return latest ? withDetails(latest) : null;
}

export function getUpcomingRaces(limit?: number): RaceWithDetails[] {
  const upcoming = races.filter((race) => race.status === "upcoming").sort(byStartDate);
  return upcoming.slice(0, limit).map(withDetails);
}

export function getNextRace(): RaceWithDetails | null {
  return getUpcomingRaces(1)[0] ?? null;
}

export function getLatestNews(limit = 3): NewsArticle[] {
  return [...news].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, limit);
}

const tierOrder: PartnerTier[] = ["title", "premium", "official", "technical"];

export function getPartnersByTier(): { tier: PartnerTier; partners: Partner[] }[] {
  return tierOrder
    .map((tier) => ({
      tier,
      partners: partners.filter((partner) => partner.tier === tier).sort((a, b) => a.order - b.order),
    }))
    .filter((group) => group.partners.length > 0);
}

export function getGallery(): GalleryItem[] {
  return gallery;
}
