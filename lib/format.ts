import { site } from "@/data/site";
import type { RaceResult } from "@/lib/types";

// Parsing as UTC avoids ISO dates shifting by one day in western time zones.
const toDate = (isoDate: string) => new Date(`${isoDate}T12:00:00Z`);

const format = (isoDate: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(site.dateLocale, { timeZone: "UTC", ...options }).format(toDate(isoDate));

export function formatDate(isoDate: string | null): string {
  if (!isoDate) return site.labels.dateTbc;
  return format(isoDate, { day: "2-digit", month: "short", year: "numeric" });
}

/** "04 Oct 2026", "02–04 Oct 2026" or "30 Sep – 02 Oct 2026". */
export function formatDateRange(startIso: string | null, endIso: string | null): string {
  if (!startIso) return site.labels.dateTbc;
  if (!endIso || endIso === startIso) return formatDate(startIso);

  const start = toDate(startIso);
  const end = toDate(endIso);
  if (start.getUTCMonth() === end.getUTCMonth() && start.getUTCFullYear() === end.getUTCFullYear()) {
    return `${format(startIso, { day: "2-digit" })}–${formatDate(endIso)}`;
  }
  return `${format(startIso, { day: "2-digit", month: "short" })} – ${formatDate(endIso)}`;
}

export function formatRoundNumber(round: number | null): string {
  return round === null ? site.labels.tbc : String(round).padStart(2, "0");
}

export function formatRound(round: number | null): string {
  return `${site.labels.round} ${formatRoundNumber(round)}`;
}

/** "P2", or the outcome code (DNS, DNF…) for non-classified results. */
export function formatResult(result: Pick<RaceResult, "position" | "outcome">): string {
  const outcomeLabel = site.labels.resultOutcome[result.outcome];
  if (outcomeLabel) return outcomeLabel;
  return result.position === null ? site.labels.tbc : `P${result.position}`;
}

export function formatValue(value: string | number | null | undefined): string {
  return value === null || value === undefined || value === "" ? site.labels.tbc : String(value);
}

export function formatCountry(countryCode: string | null): string {
  if (!countryCode) return site.labels.tbc;
  return new Intl.DisplayNames([site.dateLocale], { type: "region" }).of(countryCode) ?? countryCode;
}

/** Falls back to the contact section when no address is available. */
export function mailto(address: string | null, subject?: string): string {
  if (!address) return "#contact";
  return subject ? `mailto:${address}?subject=${encodeURIComponent(subject)}` : `mailto:${address}`;
}
