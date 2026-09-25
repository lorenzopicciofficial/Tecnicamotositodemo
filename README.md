# Tecnica Moto Racing — Website Concept Demo

> ⚠️ **Concept / demo non approvata dal cliente.**
> Questo progetto è una proposta preparata autonomamente per Tecnica Moto Racing.
> Tutti i contenuti (piloti, campionati, gare, risultati, news, partner, immagini) sono **placeholder**
> e non rappresentano informazioni reali o verificate sul team.

## Obiettivo

Mostrare una possibile nuova direzione per il sito di Tecnica Moto Racing: un sito da **team motorsport internazionale**, centrato sul team e sull'attività racing, con una base tecnica pronta a evolvere in MVP dopo il feedback del cliente.

Priorità della demo: una homepage molto convincente, un design system centralizzato e contenuti separati dal codice.

## Stack

| | |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router, output statico) |
| Linguaggio | TypeScript (strict) |
| Stile | Tailwind CSS v4, design token in `app/globals.css` |
| Font | `next/font/google` (self-hosted): Barlow Condensed, Inter, JetBrains Mono |
| Animazioni | Solo CSS + `IntersectionObserver` (nessuna libreria) |
| Lint | ESLint (`eslint-config-next`) |

Nessuna dipendenza oltre a quelle generate da `create-next-app`.

## Struttura

```
app/
  layout.tsx            Font, metadata SEO, header/footer
  page.tsx              Homepage: compone le sezioni e passa i dati
  globals.css           DESIGN TOKEN (colori, font, scala tipografica, radius, gradienti, motion)
  opengraph-image.tsx   Immagine Open Graph generata a build time
  icon.svg              Favicon placeholder
  robots.ts, sitemap.ts
components/
  layout/               SiteHeader (navbar + menu mobile), SiteFooter
  sections/             Una sezione della homepage per file (Hero, Team, Racing, Riders, …)
  ui/                   Componenti riutilizzabili (Button, Container, SectionHeading, RiderCard,
                        RaceCard, NewsCard, PartnerLogo, Reveal, Ticker, DemoBadge, …)
data/                   CONTENUTI: site, home (testi sezioni), team, championships,
                        riders, races, news, partners, gallery
lib/
  types.ts              Content model (vedi docs/CONTENT_MODEL.md)
  content.ts            Layer di accesso ai dati (unico punto da cambiare con un CMS)
  format.ts             Formattazione date, round, posizioni, "TBC"
public/images/          Placeholder locali, organizzati per sezione (vedi README interno)
docs/                   Contesto, visione, sitemap, design, content model, domande cliente, roadmap
```

## Setup locale

Requisiti: Node.js ≥ 20.9.

```bash
npm install
cp .env.example .env.local   # opzionale in locale
npm run dev                  # http://localhost:3000
```

## Comandi

| Comando | Descrizione |
|---|---|
| `npm run dev` | Server di sviluppo |
| `npm run build` | Build di produzione |
| `npm run start` | Avvia la build di produzione |
| `npm run lint` | ESLint |

## Variabili d'ambiente

| Variabile | Uso |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL pubblico (canonical, Open Graph, sitemap). Default: `http://localhost:3000` |

## Come modificare

| Cosa | Dove |
|---|---|
| Colori, font, raggi, gradienti, animazioni | `app/globals.css` → blocco `@theme` e `:root` |
| Testi e CTA delle sezioni | `data/home.ts` |
| Menu, SEO, etichette UI | `data/site.ts` |
| Piloti, campionati, gare, news, partner, gallery | file corrispondenti in `data/` |
| Immagini | sostituire i file in `public/images/` e aggiornare `src`/`alt`/dimensioni nei dati |
| Ordine / presenza delle sezioni | `app/page.tsx` |
| Nascondere i badge demo e abilitare l'indicizzazione | `data/site.ts` → `isDemo: false` |

Convenzione dati: i campi da verificare sono `null` e vengono mostrati come **TBC**.

## Deployment

Il progetto è compatibile con qualsiasi hosting Next.js (es. Vercel: import del repository, nessuna configurazione aggiuntiva; impostare `NEXT_PUBLIC_SITE_URL`). La homepage è generata staticamente.

Finché `isDemo` è `true`, il sito invia `noindex` e `robots.txt` blocca i crawler.

## Stato attuale

- ✅ Documentazione iniziale in `docs/`
- ✅ Homepage demo completa (10 sezioni), responsive mobile / tablet / desktop / wide
- ✅ Design system centralizzato, dati mock separati, SEO e accessibilità di base
- ⏳ In attesa di feedback, brand e contenuti reali dal cliente — vedi `docs/CLIENT_QUESTIONS.md`
- ⏳ Pagine interne non ancora realizzate (la navigazione punta ad ancore della homepage)

Prossimi passi: `docs/ROADMAP.md`.
