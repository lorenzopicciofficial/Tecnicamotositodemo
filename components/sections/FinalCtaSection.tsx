import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CoverImage } from "@/components/ui/CoverImage";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { home } from "@/data/home";
import { cn } from "@/lib/cn";

export function FinalCtaSection() {
  const copy = home.finalCta;

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y relative isolate overflow-hidden bg-ink">
      <CoverImage image={copy.backgroundImage} decorative sizes="100vw" className="-z-20" />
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
            <li key={card.id} className="bg-ink/85 backdrop-blur-md">
              <Reveal delay={index * 100} className="flex h-full flex-col p-7 md:p-9">
                <span className="font-mono text-xs tracking-[0.2em] text-racing">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-8 font-display text-display-sm font-bold uppercase text-bone">{card.title}</h3>
                <p
                  className={cn(
                    "mt-3 text-sm leading-relaxed",
                    card.id === "contact" ? "break-all font-mono tracking-[0.06em] text-bone" : "text-steel",
                  )}
                >
                  {card.text}
                </p>
                <div className="mt-auto pt-10">
                  <Button href={card.cta.href} variant={index === 0 ? "primary" : "ghost"} size="sm">
                    {card.cta.label}
                  </Button>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
