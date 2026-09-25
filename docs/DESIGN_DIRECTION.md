# Design Direction

> Direzione proposta per la demo. Tutti i valori sono centralizzati in `app/globals.css` (blocco `@theme`) e possono essere sostituiti senza toccare i componenti.

## Mood

**Paddock al tramonto, non videogioco.**

- Cinematografico: immagini a tutta larghezza, overlay scuri, luce radente.
- Editoriale: tipografia grande, molto spazio negativo, griglie asimmetriche.
- Tecnico: dettagli in monospace come un foglio tempi (round, date, numeri).
- Italiano: accento rosso racing e una sottile striscia tricolore, usata con parsimonia.
- Aggressivo ma elegante: tagli diagonali leggeri, niente neon, niente glow, niente glitch.

Riferimenti di tono: siti dei team ufficiali MotoGP/WorldSBK e F1, riviste motorsport premium.

## Colori

| Token | Valore | Uso |
|---|---|---|
| `ink` | `#0B0B0C` | Sfondo principale |
| `carbon` | `#121316` | Superfici / sezioni alternate |
| `graphite` | `#1C1E22` | Card, superfici rialzate |
| `line` | `#2A2D33` | Bordi, divisori |
| `steel` | `#8B9099` | Testo secondario |
| `bone` | `#F3F1EC` | Testo primario su scuro, sezioni chiare |
| `racing` | `#E3161B` | Accento principale (CTA, indicatori) |
| `racing-deep` | `#A80F14` | Hover / stati attivi |
| `flag-green` / `flag-white` / `flag-red` | tricolore | Solo micro-dettagli (striscia) |

Regola: il rosso copre **meno del 5%** della superficie. È un segnale, non uno sfondo.

## Typography

| Ruolo | Font | Note |
|---|---|---|
| Display | **Barlow Condensed** 600/700/800 (+ italic 800) | Titoli, numeri pilota, nav. Uppercase, tracking stretto |
| Body | **Inter** (variable) | Paragrafi, UI |
| Data | **JetBrains Mono** 400/500 | Round, date, label tecniche, "timing sheet" |

Caricati con `next/font/google` (self-hosting automatico, nessuna richiesta a Google a runtime).

Scala display fluida con `clamp()` (token `--text-display-*`): dal mobile al desktop wide senza breakpoint rigidi.

## Spacing e layout

- Container max `1440px`, gutter fluido `clamp(1.25rem, 4vw, 3.5rem)`.
- Spaziatura verticale delle sezioni fluida (`section-y`): da ~5rem su mobile a ~10rem su wide.
- Griglia a 12 colonne su desktop, layout editoriali asimmetrici (7/5, 5/7).
- Raggi minimi (`2px`–`4px`): il motorsport è tagliente, non arrotondato.

## Utilizzo immagini

- Formati: hero 16:9 / full-bleed, card 4:5 (piloti), 3:2 (news), mosaico misto (gallery).
- Sempre con overlay gradiente per garantire leggibilità del testo (token `--gradient-*`).
- Soggetti ideali (da richiedere al team): moto in piega, box/garage, dettagli meccanici, piloti con casco, meccanici al lavoro, griglia di partenza, podio.
- Nella demo: **placeholder SVG locali** in `public/images/`, etichettati "PLACEHOLDER" per non essere scambiati per materiale reale.
- Produzione: JPG/WebP ottimizzati via `next/image`, alt text descrittivi obbligatori nel modello dati.

## Componenti principali

| Componente | Ruolo |
|---|---|
| `Container` | Larghezza massima e gutter |
| `Button` | Varianti `primary` / `secondary` / `ghost`, come link o button |
| `SectionHeading` | Eyebrow mono + titolo display + intro opzionale |
| `Eyebrow` | Label mono con indice (es. `02 — Racing`) |
| `RiderCard` | Ritratto 4:5, numero gigante, nome, campionato |
| `RaceCard` | Circuito, round, date, stato, risultato |
| `NewsCard` | Immagine, categoria, data, titolo, estratto |
| `PartnerLogo` | Logo monocromo con hover, dimensione per tier |
| `Reveal` | Animazione d'ingresso on-scroll |
| `DemoBadge` | Marcatore "contenuto demo", disattivabile da `data/site.ts` |

## Stile delle animazioni

- Solo CSS + un piccolo `IntersectionObserver`: **nessuna libreria di animazione**.
- Ingressi: fade + slide verticale corto (24px), easing `cubic-bezier(0.22, 1, 0.36, 1)`, 700–900ms, stagger leggero.
- Hero: lento zoom-out dell'immagine (Ken Burns) + titolo che sale per righe.
- Hover: zoom immagini lento (1.04), linee rosse che si estendono, frecce che scorrono.
- Ticker del prossimo appuntamento: scorrimento lento, pausa on hover.
- `prefers-reduced-motion`: tutte le animazioni disattivate.

## Principi responsive

| Breakpoint | Larghezza | Comportamento chiave |
|---|---|---|
| Mobile | < 640px | Menu a tutto schermo, CTA a larghezza piena, piloti e gallery in **scroll orizzontale con snap** |
| Tablet | 640–1023px | Griglie a 2 colonne, hero ridotto a ~85vh |
| Desktop | 1024–1535px | Layout editoriali asimmetrici, griglie complete |
| Wide | ≥ 1536px | Tipografia display più grande, container 1440px con respiro laterale |

Il mobile non è il desktop compresso: ordine dei contenuti, dimensioni e pattern di interazione cambiano (carousel con snap, card impilate, tipografia ricalibrata).
