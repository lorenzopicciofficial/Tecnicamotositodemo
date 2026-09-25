import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { ArrowUpIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { TricolorStripe } from "@/components/ui/TricolorStripe";
import { home } from "@/data/home";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { getTeam } from "@/lib/content";
import { mailto } from "@/lib/format";

function FooterColumn({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-steel">{title}</h2>
      <ul className="mt-5 flex flex-col gap-3">{children}</ul>
    </div>
  );
}

const linkClass = "text-sm text-mist transition-colors duration-300 hover:text-bone";

export function SiteFooter() {
  const team = getTeam();
  const labels = home.footer;
  const location = team.location.showFullAddress
    ? team.location.fullAddress
    : [team.location.city, team.location.country].filter(Boolean).join(", ");

  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink">
      <Container className="pt-20 pb-10 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo size="lg" />
            <p className="mt-6 max-w-sm font-display text-xl font-semibold uppercase text-bone">
              {home.hero.positioning.lead} <span className="text-racing">{home.hero.positioning.emphasis}</span>.
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-steel">{team.descriptor}.</p>
            <SocialLinks links={team.socials} className="mt-8 text-bone" />
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <FooterColumn title={labels.exploreTitle}>
              {site.navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </FooterColumn>

            <FooterColumn title={labels.contactTitle} className="col-span-2 sm:col-span-1">
              {team.contacts.general && (
                <li>
                  <span className="block font-mono text-[0.65rem] uppercase tracking-[0.2em] text-steel">{site.labels.email}</span>
                  <a href={mailto(team.contacts.general)} className={cn(linkClass, "break-words")}>
                    {team.contacts.general}
                  </a>
                </li>
              )}
              {location && (
                <li>
                  <span className="block font-mono text-[0.65rem] uppercase tracking-[0.2em] text-steel">{site.labels.location}</span>
                  <span className="text-sm text-mist">{location}</span>
                </li>
              )}
            </FooterColumn>

            <FooterColumn title={labels.legalTitle}>
              {site.legalLinks.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="text-sm text-steel">{site.companyDetails ?? `Company details: ${site.labels.tbc}`}</li>
            </FooterColumn>
          </div>
        </div>

        <p
          aria-hidden
          className="text-outline mt-20 select-none whitespace-nowrap font-display text-[min(10.5vw,9.5rem)] font-extrabold uppercase italic leading-[0.85] text-bone/15"
        >
          {team.name}
        </p>

        <div className="mt-10 flex flex-col gap-5 border-t border-line pt-8 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-steel md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <TricolorStripe className="w-6" />
            <p>
              © {new Date().getFullYear()} {team.name}
            </p>
          </div>
          {site.isDemo && <p className="text-mist">{site.demoNotice}</p>}
          <a href="#top" className="inline-flex items-center gap-2 transition-colors hover:text-bone">
            {site.labels.backToTop}
            <ArrowUpIcon className="size-3.5" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
