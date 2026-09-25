import { championships } from "@/data/championships";
import { gallery } from "@/data/gallery";
import { news } from "@/data/news";
import { partners } from "@/data/partners";
import { people } from "@/data/people";
import { races } from "@/data/races";
import { riders } from "@/data/riders";
import { services } from "@/data/services";
import { team } from "@/data/team";
import type {
  Championship,
  GalleryItem,
  NewsArticle,
  Partner,
  PartnerTier,
  RaceEvent,
  RaceResult,
  Rider,
  Service,
  Sourced,
  Team,
  TeamMember,
} from "@/lib/types";

/**
 * Content access layer. Components receive data only through these functions:
 * when a CMS is introduced, only this file needs to change.
 */

export type ResultWithRider = RaceResult & { rider: Rider | null };
export type RaceEventWithDetails = RaceEvent & {
  championship: Championship | null;
  resultsWithRiders: ResultWithRider[];
};
export type RiderWithChampionship = Rider & { championship: Championship | null };
export type ChampionshipOverview = Championship & {
  riders: Rider[];
  bestResult: (ResultWithRider & { event: RaceEvent }) | null;
  nextRound: RaceEvent | null;
};

const bySchedule = (a: RaceEvent, b: RaceEvent) =>
  (a.startDate ?? "9999").localeCompare(b.startDate ?? "9999") || (a.round ?? 99) - (b.round ?? 99);

const rankResult = (result: RaceResult) =>
  result.outcome === "classified" && result.position !== null ? result.position : Number.POSITIVE_INFINITY;

export function hasPlaceholders(items: Sourced[]): boolean {
  return items.some((item) => item.verification === "placeholder");
}

export function getTeam(): Team {
  return team;
}

export function getFeaturedPeople(): TeamMember[] {
  return people.filter((person) => person.featured);
}

export function getChampionshipById(id: string | null): Championship | null {
  return championships.find((championship) => championship.id === id) ?? null;
}

export function getRiderById(id: string): Rider | null {
  return riders.find((rider) => rider.id === id) ?? null;
}

function withDetails(event: RaceEvent): RaceEventWithDetails {
  return {
    ...event,
    championship: getChampionshipById(event.championshipId),
    resultsWithRiders: [...event.results]
      .sort((a, b) => rankResult(a) - rankResult(b))
      .map((result) => ({ ...result, rider: getRiderById(result.riderId) })),
  };
}

export function getActiveChampionships(): ChampionshipOverview[] {
  return championships
    .filter((championship) => championship.active && championship.showOnHomepage)
    .map((championship) => {
      const events = races.filter((event) => event.championshipId === championship.id);
      const bestResult =
        events
          .flatMap((event) => event.results.map((result) => ({ ...result, event, rider: getRiderById(result.riderId) })))
          .filter((result) => rankResult(result) !== Number.POSITIVE_INFINITY)
          .sort((a, b) => rankResult(a) - rankResult(b))[0] ?? null;
      const nextRound = events.filter((event) => event.status === "upcoming").sort(bySchedule)[0] ?? null;

      return {
        ...championship,
        riders: riders.filter((rider) => rider.championshipId === championship.id && rider.active),
        bestResult,
        nextRound,
      };
    });
}

export function getRiders(): RiderWithChampionship[] {
  return riders
    .filter((rider) => rider.active)
    .map((rider) => ({ ...rider, championship: getChampionshipById(rider.championshipId) }));
}

/** Earliest upcoming event with a confirmed date. */
export function getNextRound(): RaceEventWithDetails | null {
  const next = races.filter((event) => event.status === "upcoming" && event.startDate).sort(bySchedule)[0];
  return next ? withDetails(next) : null;
}

export function getSeasonCalendar(championshipId: string, season: number): RaceEvent[] {
  return races
    .filter((event) => event.championshipId === championshipId && event.season === season)
    .sort((a, b) => (a.round ?? 99) - (b.round ?? 99));
}

export function getRaceHighlights(): RaceEventWithDetails[] {
  return races
    .filter((event) => event.highlightOrder !== null && event.results.length > 0)
    .sort((a, b) => (a.highlightOrder ?? 0) - (b.highlightOrder ?? 0))
    .map(withDetails);
}

export function getServices(): Service[] {
  return services;
}

export function getLatestNews(limit = 3): NewsArticle[] {
  return [...news].sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "")).slice(0, limit);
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

export function getAllPartners(): Partner[] {
  return partners;
}

export function getGallery(): GalleryItem[] {
  return gallery;
}
