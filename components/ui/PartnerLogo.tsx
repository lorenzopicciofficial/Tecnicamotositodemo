import Image from "next/image";
import { cn } from "@/lib/cn";
import type { Partner, PartnerTier } from "@/lib/types";

type PartnerLogoProps = {
  partner: Partner;
  className?: string;
};

// Visual weight follows the sponsorship tier: contractual visibility rules can be tuned here.
const tierClass: Record<PartnerTier, string> = {
  title: "min-h-44 p-10 md:min-h-56",
  premium: "min-h-36 p-8 md:min-h-44",
  official: "min-h-28 p-6 md:min-h-32",
  technical: "min-h-24 p-5 md:min-h-28",
};

// Sponsor logos are full-colour raster files on white: they sit on light "logo plates",
// the usual sponsor-wall treatment, and are never scaled far beyond their native size.
const MAX_UPSCALE: Record<PartnerTier, number> = { title: 1.5, premium: 1.5, official: 1.5, technical: 1.3 };

export function PartnerLogo({ partner, className }: PartnerLogoProps) {
  const content = (
    <Image
      src={partner.logo.src}
      alt={partner.logo.alt}
      width={partner.logo.width}
      height={partner.logo.height}
      style={{ maxWidth: Math.round(partner.logo.width * MAX_UPSCALE[partner.tier]) }}
      className="h-auto w-full max-h-full object-contain"
    />
  );
  const classes = cn(
    "group relative flex h-full items-center justify-center bg-white transition-[box-shadow,transform] duration-500 ease-racing",
    "hover:-translate-y-0.5 hover:shadow-[inset_0_-3px_0_var(--color-racing)]",
    tierClass[partner.tier],
    className,
  );

  if (partner.url) {
    return (
      <a href={partner.url} target="_blank" rel="noopener noreferrer" className={classes} aria-label={`${partner.name} (opens in a new tab)`}>
        {content}
      </a>
    );
  }

  return <div className={classes}>{content}</div>;
}
