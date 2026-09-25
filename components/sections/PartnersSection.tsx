import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { PartnerLogo } from "@/components/ui/PartnerLogo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home } from "@/data/home";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { hasPlaceholders } from "@/lib/content";
import type { Partner, PartnerTier } from "@/lib/types";

type PartnersSectionProps = {
  groups: { tier: PartnerTier; partners: Partner[] }[];
};

const gridClass: Record<PartnerTier, string> = {
  title: "grid-cols-1",
  premium: "sm:grid-cols-2",
  official: "grid-cols-2 md:grid-cols-4 lg:grid-cols-7 max-md:[&>li:last-child:nth-child(odd)]:col-span-2",
  technical: "grid-cols-2 md:grid-cols-4",
};

export function PartnersSection({ groups }: PartnersSectionProps) {
  const copy = home.partners;

  return (
    <section id="partners" aria-labelledby="partners-title" className="section-y bg-ink">
      <Container>
        <Reveal>
          <SectionHeading
            id="partners-title"
            eyebrow={copy.eyebrow}
            title={copy.title}
            intro={copy.intro}
            action={
              hasPlaceholders(groups.flatMap((group) => group.partners)) ? (
                <DemoBadge label={site.labels.placeholderLogos} className="text-bone" />
              ) : undefined
            }
          />
        </Reveal>

        <div className="mt-14 flex flex-col gap-12 md:mt-20">
          {groups.map((group) => (
            <Reveal key={group.tier}>
              <h3 className="mb-5 flex items-center gap-4 font-mono text-[0.68rem] uppercase tracking-[0.24em] text-steel">
                {site.labels.partnerTier[group.tier]}
                <span aria-hidden className="h-px flex-1 bg-line" />
              </h3>
              <ul className={cn("grid gap-3 md:gap-4", gridClass[group.tier])}>
                {group.partners.map((partner) => (
                  <li key={partner.id}>
                    <PartnerLogo partner={partner} className="h-full" />
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 md:mt-24">
          <div className="clip-corner relative isolate grid gap-8 overflow-hidden bg-racing p-8 md:p-12 lg:grid-cols-12 lg:items-center lg:p-16">
            <div aria-hidden className="absolute inset-y-0 -right-16 -z-10 hidden gap-6 opacity-20 md:flex">
              {[0, 1, 2].map((stripe) => (
                <span key={stripe} className="h-full w-16 -skew-x-[20deg] bg-ink md:w-24" />
              ))}
            </div>
            <div className="lg:col-span-8">
              <h3 className="font-display text-display-lg font-extrabold uppercase text-ink">{copy.becomePartner.title}</h3>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/80 md:text-lg">{copy.becomePartner.text}</p>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end">
              <Button href={copy.becomePartner.cta.href} variant="inverse">
                {copy.becomePartner.cta.label}
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
