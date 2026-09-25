import { site } from "@/data/site";

// Parsing as UTC avoids ISO dates shifting by one day in western time zones.
const toDate = (isoDate: string) => new Date(`${isoDate}T12:00:00Z`);

const format = (isoDate: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(site.dateLocale, { timeZone: "UTC", ...options }).format(toDate(isoDate));

export function formatDate(isoDate: string): string {
  return format(isoDate, { day: "2-digit", month: "short", year: "numeric" });
}

/** "11–13 Sep 2026", or "30 Sep – 02 Oct 2026" across months. */
export function formatDateRange(startIso: string, endIso: string): string {
  const start = toDate(startIso);
  const end = toDate(endIso);
  if (start.getUTCMonth() === end.getUTCMonth() && start.getUTCFullYear() === end.getUTCFullYear()) {
    return `${format(startIso, { day: "2-digit" })}–${formatDate(endIso)}`;
  }
  return `${format(startIso, { day: "2-digit", month: "short" })} – ${formatDate(endIso)}`;
}

/** Split parts for large typographic date displays. */
export function getDateRangeParts(startIso: string, endIso: string): { days: string; monthYear: string } {
  return {
    days: `${format(startIso, { day: "2-digit" })}–${format(endIso, { day: "2-digit" })}`,
    monthYear: format(endIso, { month: "short", year: "numeric" }),
  };
}

export function formatRoundNumber(round: number | null): string {
  return round === null ? site.labels.tbc : String(round).padStart(2, "0");
}

export function formatRound(round: number | null): string {
  return `${site.labels.round} ${formatRoundNumber(round)}`;
}

export function formatPosition(position: number | null): string {
  return position === null ? site.labels.tbc : `P${position}`;
}

export function formatValue(value: string | number | null | undefined): string {
  return value === null || value === undefined || value === "" ? site.labels.tbc : String(value);
}

export function formatCountry(countryCode: string | null): string {
  if (!countryCode) return site.labels.tbc;
  return new Intl.DisplayNames([site.dateLocale], { type: "region" }).of(countryCode) ?? countryCode;
}
