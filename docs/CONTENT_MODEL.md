# Content Model

> Tipi in `lib/types.ts`, dati in `data/`, accesso tramite `lib/content.ts`.
> Dati statici tipizzati: sufficienti per la demo e mappabili 1:1 su un headless CMS.

## Convenzioni

- **Stato di verifica** su ogni record fattuale (`verification`):
  - `confirmed`: confermato da Tecnica Moto Racing (nessuno per ora);
  - `public-source`: da fonti pubbliche, in attesa di conferma;
  - `placeholder`: contenuto demo da sostituire.
- **Fonti**: `sourceIds` rimanda a `data/sources.ts` (vedi [CONTENT_SOURCES.md](./CONTENT_SOURCES.md)).
- I campi incerti sono **nullable** e il sito li mostra come "TBC".
- Le relazioni usano gli `id` (es. `rider.championshipId`).
- Tutto il contenuto stagionale ha `season`. Nessuna data è scritta nei componenti.
- Le immagini sono `ImageAsset` con `alt` obbligatorio e `objectPosition` opzionale.

## File

| File | Contenuto |
|---|---|
| `data/site.ts` | Menu, SEO, flag `isDemo`, etichette UI |
| `data/home.ts` | Testi e CTA delle sezioni della homepage |
| `data/sources.ts` | Registro delle fonti pubbliche |
| `data/team.ts` | Identità, storia, fatti, località, contatti, social |
| `data/people.ts` | Staff (`TeamMember`) |
| `data/championships.ts` | Programmi (attivi e passati) |
| `data/riders.ts` | Piloti per stagione e campionato |
| `data/races.ts` | Eventi, risultati, highlight, prossimo round |
| `data/services.ts` | Servizi *Race with us* |
| `data/news.ts` | Articoli |
| `data/partners.ts` | Partner per livello |
| `data/gallery.ts` | Immagini per categoria |

## Entità

```ts
Team          { name, shortName, descriptor, foundedYear, intro[], history: HistoryMilestone[],
                facts[], location { city, country, fullAddress, showFullAddress },
                images { hero, primary, secondary }, contacts { general, partnerships, media }, socials[] }
HistoryMilestone { yearLabel, title, description, verification, sourceIds }
TeamMember    { id, firstName, lastName, role, highlights[], bio, portrait, featured, verification, sourceIds }
Championship  { id, slug, name, shortName, season, bike, description, image, logo, officialUrl,
                active, showOnHomepage, verification, sourceIds }
Rider         { id, firstName, lastName, number, championshipId, season, role: rider|wildcard,
                teamMemberId?, nationality, portrait, bio, active, verification, sourceIds }
RaceEvent     { id, championshipId, season, round, circuit { name, city, country }, startDate, endDate,
                status: upcoming|completed|cancelled, label, conditions, results: RaceResult[],
                highlightOrder, image, verification, sourceIds }
RaceResult    { riderId, session, position, outcome: classified|dnf|dns|dsq, points }
Service       { id, title, summary, context[], verification, sourceIds }
NewsArticle   { id, slug, title, excerpt, category, publishedAt, relatedRaceId, image, href, verification }
Partner       { id, name, tier: title|premium|official|technical, logo, url, order, verification }
GalleryItem   { id, image, caption, category, raceId, layout: default|wide|tall, verification }
```

Relazioni principali:
- `Rider → Championship` (`championshipId`); un pilota può essere anche `TeamMember` (`teamMemberId`, es. Andrea Zappa wildcard).
- `RaceEvent → Championship`; `RaceResult → Rider`.
- `NewsArticle → RaceEvent` (`relatedRaceId`); `GalleryItem → RaceEvent` (`raceId`).

## Logica derivata (`lib/content.ts`)

| Funzione | Regola |
|---|---|
| `getNextRound()` | Primo evento `upcoming` con data, in ordine cronologico |
| `getRaceHighlights()` | Eventi con `highlightOrder` e risultati |
| `getActiveChampionships()` | `active && showOnHomepage`; aggiunge piloti, miglior risultato e prossimo round |
| `getSeasonCalendar()` | Eventi di un campionato e stagione, ordinati per round |
| `hasPlaceholders()` | Mostra i badge demo solo dove servono |

## Aggiornamento dopo una gara

1. In `data/races.ts` imposta `status: "completed"` e aggiungi i `results`.
2. Se il risultato merita l'homepage, imposta `highlightOrder`.
3. Il prossimo evento `upcoming` con data diventa automaticamente il "Next round".
