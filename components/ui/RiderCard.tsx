import Image from "next/image";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import type { RiderWithChampionship } from "@/lib/content";
import { formatCountry, formatValue } from "@/lib/format";

type RiderCardProps = {
  rider: RiderWithChampionship;
  className?: string;
};

export function RiderCard({ rider, className }: RiderCardProps) {
  const number = rider.number ?? site.labels.numberPlaceholder;

  return (
    <article className={cn("group relative isolate overflow-hidden bg-graphite", className)}>
      <div className="relative aspect-[4/5]">
        <Image
          src={rider.portrait.src}
          alt={rider.portrait.alt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 82vw"
          className="object-cover transition-transform duration-[1200ms] ease-racing group-hover:scale-[1.04]"
        />
        <div aria-hidden className="absolute inset-0 bg-card-fade" />
        <span
          aria-hidden
          className="text-outline absolute right-5 top-3 font-display text-[6.5rem] font-extrabold italic leading-none text-bone/70 transition-colors duration-500 group-hover:text-racing md:text-[8rem]"
        >
          {number}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-racing">
          {rider.championship?.name ?? site.labels.tbc}
        </p>
        <h3 className="mt-3 font-display uppercase leading-[0.9]">
          <span className="block text-2xl font-semibold text-mist">{rider.firstName}</span>
          <span className="block text-display-md font-extrabold text-bone">{rider.lastName}</span>
        </h3>
        <dl className="mt-5 grid grid-cols-[2.5rem_1fr_1fr] gap-4 border-t border-bone/15 pt-4 font-mono text-[0.62rem] uppercase tracking-[0.12em]">
          <div>
            <dt className="text-steel">#</dt>
            <dd className="mt-1 text-bone">{formatValue(rider.number)}</dd>
          </div>
          <div>
            <dt className="text-steel">{site.labels.nationality}</dt>
            <dd className="mt-1 text-bone">{formatCountry(rider.nationality)}</dd>
          </div>
          <div>
            <dt className="text-steel">{site.labels.bike}</dt>
            <dd className="mt-1 text-bone">{formatValue(rider.bike)}</dd>
          </div>
        </dl>
      </div>

      <span
        aria-hidden
        className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-racing transition-transform duration-700 ease-racing group-hover:scale-x-100"
      />
    </article>
  );
}
