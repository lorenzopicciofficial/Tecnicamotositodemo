import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { home } from "@/data/home";
import type { Team } from "@/lib/types";

type FinalCtaSectionProps = {
  team: Team;
};

export function FinalCtaSection({ team }: FinalCtaSectionProps) {
  const copy = home.finalCta;

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y relative isolate overflow-hidden bg-ink">
      <Image src={copy.backgroundImage.src} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-scrim" />

      <Container>
        <Reveal>
          <Eyebrow className="text-steel">{copy.eyebrow}</Eyebrow>
          <h2
            id="contact-title"
            className="mt-6 max-w-5xl font-display text-display-xl font-extrabold uppercase text-bone text-balance"
          >
            {copy.title}
          </h2>
        </Reveal>

        <ul className="mt-14 grid gap-px border border-bone/10 bg-bone/10 md:mt-20 md:grid-cols-3">
          {copy.cards.map((card, index) => (
            <li key={card.id} className="bg-ink/80 backdrop-blur-md">
              <Reveal delay={index * 100} className="flex h-full flex-col p-7 md:p-9">
                <span className="font-mono text-xs tracking-[0.2em] text-racing">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-8 font-display text-display-sm font-bold uppercase text-bone">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-steel">{card.text}</p>
                <div className="mt-auto pt-10">
                  {"cta" in card ? (
                    <Button href={card.cta.href} variant="ghost">
                      {card.cta.label}
                    </Button>
                  ) : (
                    <SocialLinks links={team.socials} className="text-bone" />
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
