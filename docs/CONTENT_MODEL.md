# Content Model

> Obiettivo: nessun contenuto hardcoded nei componenti. I tipi vivono in `lib/types.ts`, i dati demo in `data/`.
> Il modello è volutamente semplice e mappabile 1:1 su un headless CMS (Sanity, Payload, Storyblok…) nell'MVP.

## Convenzioni

- Ogni entità ha un `id` stabile; le relazioni usano gli `id` (es. `riderIds`, `championshipId`).
- I campi che richiedono verifica sono **nullable** (`string | null`): il frontend mostra "TBC" invece di inventare.
- `isPlaceholder: true` marca i record demo da sostituire.
- Date in formato ISO `YYYY-MM-DD`.
- Ogni immagine è un `ImageAsset` con `alt` obbligatorio.

## Tipi condivisi

```ts
ImageAsset   { src, alt, width, height, isPlaceholder?, credit? }
SocialLink   { platform: 'instagram' | 'facebook' | 'youtube' | 'x' | 'tiktok' | 'linkedin', url, label }
```

## Entità

### Team — `data/team.ts`

| Campo | Tipo | Note |
|---|---|---|
| `name` | string | "Tecnica Moto Racing" |
| `headline` | string | Headline hero |
| `tagline` | string | Sottotitolo hero |
| `intro` | string[] | Paragrafi della sezione Team |
| `pillars` | `{ title, description }[]` | Valori / punti di forza |
| `foundedYear` | number \| null | Da confermare |
| `basedIn` | string \| null | Sede |
| `images` | `{ hero, primary, secondary }` | ImageAsset |
| `contacts` | `{ general, partnerships, media }` | email \| null |
| `socials` | SocialLink[] | |

### Championship — `data/championships.ts`

| Campo | Tipo | Note |
|---|---|---|
| `id`, `slug` | string | |
| `name` | string | |
| `category` | string \| null | Classe/categoria |
| `season` | number \| null | |
| `description` | string | |
| `image` | ImageAsset | |
| `riderIds` | string[] | Relazione con Rider |
| `isPlaceholder` | boolean | |

### Rider — `data/riders.ts`

| Campo | Tipo | Note |
|---|---|---|
| `id`, `slug` | string | |
| `firstName`, `lastName` | string | |
| `number` | string \| null | Stringa per preservare zeri iniziali |
| `nationality` | string \| null | Codice ISO 3166 alpha-2 |
| `championshipId` | string \| null | |
| `bike` | string \| null | Moto / costruttore |
| `bio` | string | |
| `portrait` | ImageAsset | 4:5 |
| `socials` | SocialLink[] | |
| `isPlaceholder` | boolean | |

### Race — `data/races.ts`

| Campo | Tipo | Note |
|---|---|---|
| `id` | string | |
| `championshipId` | string | |
| `round` | number \| null | |
| `name` | string | Nome evento |
| `circuit` | `{ name, city, country }` | country ISO alpha-2 \| null |
| `startDate`, `endDate` | string (ISO) | |
| `status` | `'upcoming' \| 'completed' \| 'cancelled'` | Guida "ultima gara" / "prossima gara" |
| `results` | RaceResult[] | Vuoto se `upcoming` |
| `image` | ImageAsset | |

### RaceResult (annidato in Race)

| Campo | Tipo | Note |
|---|---|---|
| `riderId` | string | |
| `session` | string | Es. "Race 1", "Race 2", "Qualifying" |
| `position` | number \| null | null → "TBC" |
| `status` | `'classified' \| 'dnf' \| 'dns' \| 'dsq'` | |
| `points` | number \| null | |

### NewsArticle — `data/news.ts`

| Campo | Tipo | Note |
|---|---|---|
| `id`, `slug` | string | |
| `title`, `excerpt` | string | |
| `category` | `'race-report' \| 'team' \| 'riders' \| 'partners'` | |
| `publishedAt` | string (ISO) | |
| `image` | ImageAsset | 3:2 |
| `href` | string | In demo: `#` |

### Partner — `data/partners.ts`

| Campo | Tipo | Note |
|---|---|---|
| `id` | string | |
| `name` | string | |
| `tier` | `'title' \| 'premium' \| 'official' \| 'technical'` | Determina dimensione e posizione |
| `logo` | ImageAsset | Preferibilmente SVG monocromo |
| `url` | string \| null | |
| `order` | number | Ordine contrattuale all'interno del tier |

### GalleryItem — `data/gallery.ts`

| Campo | Tipo | Note |
|---|---|---|
| `id` | string | |
| `image` | ImageAsset | |
| `caption` | string \| null | |
| `raceId` | string \| null | Collegamento opzionale a una gara |
| `layout` | `'default' \| 'wide' \| 'tall'` | Posizione nel mosaico |

## File di supporto

| File | Contenuto |
|---|---|
| `data/site.ts` | Nome sito, URL, metadata SEO, flag `isDemo`, voci di navigazione, etichette UI (base per i18n) |
| `data/home.ts` | Testi della homepage: eyebrow, titoli, intro e CTA di ogni sezione |
| `lib/content.ts` | Query sui dati: `getLatestRace()`, `getNextRace()`, `getRiderById()`… |
| `lib/format.ts` | Formattazione date e posizioni |

Quando arriverà un CMS, **solo `lib/content.ts` cambierà**: i componenti continueranno a ricevere gli stessi tipi.
