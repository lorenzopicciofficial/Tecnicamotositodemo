"use client";

import { useState } from "react";
import { RiderCard } from "@/components/ui/RiderCard";
import { cn } from "@/lib/cn";
import type { RiderWithChampionship } from "@/lib/content";

type RiderRosterProps = {
  riders: RiderWithChampionship[];
  filters: { id: string; label: string }[];
  labels: { all: string; filterRiders: string };
};

const ALL = "all";

export function RiderRoster({ riders, filters, labels }: RiderRosterProps) {
  const [selected, setSelected] = useState(ALL);
  const options = [{ id: ALL, label: labels.all }, ...filters];
  const visibleRiders = selected === ALL ? riders : riders.filter((rider) => rider.championshipId === selected);

  return (
    <div>
      <div role="group" aria-label={labels.filterRiders} className="scrollbar-none -mx-(--gutter) flex gap-2 overflow-x-auto px-(--gutter)">
        {options.map((option) => {
          const count =
            option.id === ALL ? riders.length : riders.filter((rider) => rider.championshipId === option.id).length;
          const isActive = option.id === selected;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSelected(option.id)}
              className={cn(
                "flex min-h-11 shrink-0 items-center gap-3 border px-4 font-display text-sm font-semibold uppercase tracking-[0.14em] transition-colors duration-300",
                isActive ? "border-bone bg-bone text-ink" : "border-bone/20 text-mist hover:border-bone/50 hover:text-bone",
              )}
            >
              {option.label}
              <span className={cn("font-mono text-[0.65rem]", isActive ? "text-racing-deep" : "text-steel")}>{count}</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-8 border-t border-line md:grid md:grid-cols-2 md:gap-4 md:border-t-0 lg:grid-cols-4">
        {visibleRiders.map((rider) => (
          <li key={rider.id}>
            <RiderCard rider={rider} />
          </li>
        ))}
      </ul>
    </div>
  );
}
