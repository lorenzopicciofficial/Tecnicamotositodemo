import Image from "next/image";
import { cn } from "@/lib/cn";
import type { Partner, PartnerTier } from "@/lib/types";

type PartnerLogoProps = {
  partner: Partner;
  className?: string;
};

// Visual weight follows the sponsorship tier: contractual visibility rules can be tuned here.
const tierClass: Record<PartnerTier, { tile: string; logo: string }> = {
  title: { tile: "min-h-44 p-10 md:min-h-56", logo: "max-w-[20rem] md:max-w-[26rem]" },
  premium: { tile: "min-h-36 p-8 md:min-h-44", logo: "max-w-[15rem]" },
  official: { tile: "min-h-28 p-6 md:min-h-32", logo: "max-w-[11rem]" },
  technical: { tile: "min-h-24 p-5 md:min-h-28", logo: "max-w-[9rem]" },
};

export function PartnerLogo({ partner, className }: PartnerLogoProps) {
  const styles = tierClass[partner.tier];
  const content = (
    <Image
      src={partner.logo.src}
      alt={partner.logo.alt}
      width={partner.logo.width}
      height={partner.logo.height}
      className={cn("h-auto w-full opacity-55 transition-opacity duration-500 group-hover:opacity-100", styles.logo)}
    />
  );
  const classes = cn(
    "group relative flex items-center justify-center border border-line bg-carbon transition-colors duration-500 hover:border-bone/35 hover:bg-graphite",
    styles.tile,
    className,
  );

  if (partner.url) {
    return (
      <a href={partner.url} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    );
  }

  return <div className={classes}>{content}</div>;
}
