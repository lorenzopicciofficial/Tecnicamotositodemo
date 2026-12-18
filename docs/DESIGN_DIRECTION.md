# Design Direction

> Valori centralizzati in `app/globals.css` (blocchi `@theme` e `:root`). Un rebrand non richiede di toccare i componenti.

## Mood

**Paddock, non videogioco.** Scuro, pulito, tecnico, editoriale.

- Fotografia racing grande e autentica (quando disponibile).
- Tipografia condensed forte; numeri di gara e posizioni come elementi grafici.
- Arancione del team usato con controllo (< 5% della superficie): posizioni, prossimo round, CTA. Su fondo arancione il testo è **nero** (il bianco non raggiunge il contrasto AA); l'arancione su fondo scuro ha contrasto ~7:1.
- Logo ufficiale del team nell'header e nel footer (versione chiara derivata dall'originale nero).
- Tricolore solo come micro-dettaglio.
- Movimento sottile: ingressi on-scroll, zoom lento dell'hero, hover discreti.

Da evitare: cyberpunk, neon, glassmorphism eccessivo, telemetria finta, statistiche decorative, estetica SaaS.

## Audit dell'iterazione v0.2

| Prima (generico) | Ora (Tecnica Moto) |
|---|---|
| Campionati A/B/C in righe uguali | 2 card programma reali con piloti, best result e next round |
| Rider card "00" con ritratti fittizi | Roster tipografico con numeri reali, filtrabile, compatto su mobile |
| Tabella risultati piena di "TBC" | Grafica highlight: circuito + anno + P1/P2 |
| Ticker con dati mock | Barra statica: next round + ultimo highlight reali |
| Pilastri generici (Competition, Engineering…) | Timeline storica 2004 → c. 2008 → 2026 + profilo del team manager |
| Eyebrow numerati "01 — …" | Etichette significative (The team, 2026 season…) |
| Social con link "#" | Nascosti finché non verificati |

Iterazione v0.3: palette arancio/nero del team, logo ufficiale, sponsor reali su tessere bianche ("parete sponsor").

Punti di forza mantenuti: palette, tipografia, sezione news chiara, mosaico gallery, fascia partner (ora arancione).

## Colori

| Token | Valore | Uso |
|---|---|---|
| `ink` / `carbon` / `graphite` | `#0B0B0C` / `#121316` / `#1C1E22` | Fondi e superfici |
| `line` | `#2A2D33` | Bordi |
| `steel` / `mist` / `bone` | `#8B9099` / `#C9CCD1` / `#F3F1EC` | Testo secondario, terziario, primario |
| `racing` / `racing-deep` | `#FA6800` / `#B84C00` | Accento: **arancione Tecnica Moto** (dal sito e dal logo attuali) |
| `flag-*` | tricolore | Micro-dettagli |

## Typography

| Ruolo | Font |
|---|---|
| Display | Barlow Condensed 500–800 (+ italic) |
| Body | Inter |
| Dati | JetBrains Mono (round, date, etichette) |

Scala display fluida (`--text-display-*`, `clamp()`).

## Fotografia

Priorità di richiesta al team:
1. **Hero**: moto del team in pista, possibilmente orizzontale con spazio a sinistra per il titolo.
2. **Piloti**: ritratti 4:5, con e senza casco.
3. **Andrea Zappa**: ritratto 4:5.
4. **Box / garage / meccanici** (sezioni Team e Race with us).
5. **Dettagli tecnici**: freni, sospensioni, pneumatici, elettronica.
6. **Gara**: partenze, griglia, bagnato, podio.

Regole tecniche:
- Ogni immagine è un `ImageAsset` nei dati; si cambia il percorso, non il componente.
- `objectPosition` configurabile per immagine, per ritagli specifici.
- `next/image` ottimizza automaticamente JPG/WebP; alt text obbligatorio.
- Cartelle: `public/images/{brand,hero,team,championships,racing,riders,services,news,gallery,partners,cta}`.

## Componenti principali

| Componente | Ruolo |
|---|---|
| `CoverImage` | Immagine a riempimento con crop dai dati |
| `ProgramCard` | Programma/campionato: moto, piloti, best result, next round |
| `ResultHighlight` | Risultato come grafica racing (feature / compact) |
| `RiderRoster` + `RiderCard` | Roster filtrabile; riga su mobile, card su desktop, foto quando disponibile |
| `SeasonCalendar` | Round della stagione con stato |
| `SectionHeading`, `Eyebrow`, `Button`, `Container`, `Reveal`, `DemoBadge` | Base UI |
| `NewsCard`, `PartnerLogo` | Editoriale, sponsor |

## Copy

Frasi brevi e fattuali: *RACING SINCE 2004. · BUILT IN THE PADDOCK. · ON THE GRID IN 2026. · ON THE PODIUM. · RACE WITH US. · FROM THE PADDOCK.*

## Responsive

| Larghezza | Scelte chiave |
|---|---|
| 375–430 | Roster a righe compatte, timeline anno/testo su due colonne, barra hero su due righe, CTA a tutta larghezza |
| 768 | Card piloti a 2 colonne, programmi impilati, gallery a 2 colonne |
| 1024+ | Programmi affiancati, highlight 7/5, roster a 4 colonne |
| 1440+ | Container 1440px, tipografia display al massimo |

Verificato senza overflow orizzontale a 375, 390, 430, 768, 1024, 1440 e 1920 px.
