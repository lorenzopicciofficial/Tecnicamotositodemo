# To-do

> Attività concordate per le prossime iterazioni. La homepage attuale è approvata internamente come base: le nuove pagine devono riprenderne stile e componenti.

## 1. Profilo pilota

- [ ] Pagina dedicata per ogni pilota: `/riders/[id]`.
- [ ] Il click sulla card del roster (`RiderCard` in `RiderRoster`) apre il profilo.
- [ ] Contenuti previsti: numero, nome, campionato, ruolo (pilota / wildcard), foto, bio, risultati della stagione.
- [ ] I risultati si ricavano da `data/races.ts` filtrando per `riderId`: non duplicarli.
- [ ] Generazione statica con `generateStaticParams` a partire da `data/riders.ts`; metadata SEO per pilota.
- [ ] Da chiedere al team: ritratti, bio, nazionalità, social dei piloti.

## 2. Pagine servizi

- [ ] Una pagina per ogni servizio: `/services/[id]` (race support, bike rental, technical setup, rider coaching).
- [ ] Il click su un servizio nella sezione *Race with us* apre la sua pagina.
- [ ] Estendere il modello `Service` in `data/services.ts` con: descrizione estesa, cosa è incluso, a chi è rivolto, foto, CTA di contatto con oggetto precompilato.
- [ ] Da chiedere al team: dettagli di ogni servizio, moto disponibili a noleggio, calendario corsi, prezzi visibili o su richiesta.

## 3. Galleria per anni e stagioni

- [ ] Pagina galleria: `/gallery`, con filtro o sotto-pagine per anno/stagione (es. `/gallery/2025`).
- [ ] Estendere `GalleryItem` in `data/gallery.ts` con `season` (e, se utile, `raceId` / evento).
- [ ] Il link "Full gallery" della homepage punta alla nuova pagina.
- [ ] Valutare un lightbox leggero (senza librerie pesanti) e il caricamento progressivo delle immagini.
- [ ] Da chiedere al team: archivio foto originale per stagione e diritti d'uso.

## 4. Foto da completare nella homepage

- [ ] **Ritratto di Andrea Zappa** (sezione Team): è ancora un placeholder (`team/andrea-zappa.svg`). Serve una sua foto o l'indicazione di quale foto esistente lo ritrae.
- [ ] **Card Aprilia RS 457 Trophy**: oggi c'è un'Aprilia d'archivio nel box, non necessariamente una RS 457. Sostituire con una foto della RS 457 del team.
- [ ] **Foto 2026 per highlight e prossimo round**: gli sfondi di "On the podium" e "Next round" sono foto d'archivio generiche. Idealmente: Misano sul bagnato (GSX-8R Cup), Vallelunga (RS 457), Misano.
- [ ] **Immagini delle news**: abbinare a ogni articolo una foto della gara di cui parla.
- [ ] **Ritratti dei piloti** 2026: le card sono tipografiche finché non arrivano le foto (campo `portrait` in `data/riders.ts`).
- [ ] **Risoluzione**: tutte le foto attuali sono al massimo 1024 px. Sostituirle con gli originali, in particolare l'hero.
- [ ] Per ogni foto: aggiornare `src`, dimensioni, `alt` e, se serve, `objectPosition` nei file di `data/`.

## Note comuni

- Le pagine riusano i componenti esistenti (`SectionHeading`, `CoverImage`, `Button`, `Reveal`…) e i dati di `data/` tramite `lib/content.ts`.
- Aggiornare `docs/SITEMAP.md` e il menu quando le pagine esistono.
