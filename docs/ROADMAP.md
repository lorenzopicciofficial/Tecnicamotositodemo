# Roadmap

## Demo v0 — concept (stato attuale)

Obiettivo: aprire la conversazione con il team.

- [x] Documentazione di contesto, visione, sitemap, design, content model, domande cliente
- [x] Setup Next.js + TypeScript + Tailwind CSS
- [x] Design system centralizzato (colori, font, spacing, radius, gradienti, motion)
- [x] Homepage completa con 10 sezioni, dati mock separati
- [x] Placeholder immagini locali, sostituibili 1:1
- [x] SEO di base (metadata, Open Graph, robots, sitemap), accessibilità di base
- [x] Responsive mobile / tablet / desktop / wide
- [ ] Deploy di anteprima (es. Vercel) con URL privato da condividere
- [ ] Presentazione guidata al cliente

## Demo v1 — dopo il feedback del cliente

Obiettivo: far vedere il sito "con i loro contenuti".

- Applicare brand reale (logo, colori, font) tramite i design token
- Sostituire placeholder con foto, piloti, campionati, partner reali
- Rivedere ordine e presenza delle sezioni della homepage
- Aggiungere 1–2 pagine interne chiave (es. `Riders` e `Partners`)
- Decidere lingua/e

## MVP — primo rilascio pubblico

Obiettivo: sito in produzione, aggiornabile dal team.

- Headless CMS per news, gare, risultati, piloti, partner, gallery
- Pagine: Team, Racing (calendario + risultati), Riders + dettaglio, News + articolo, Partners, Contact
- Multilingua IT/EN (se confermato)
- Form di contatto con routing (generale / sponsor / media), anti-spam, rate limiting
- Pagine legali, cookie banner conforme GDPR, analytics privacy-friendly
- Immagini ottimizzate (WebP/AVIF), Lighthouse ≥ 90 su tutte le metriche
- Dominio, hosting, redirect dal sito attuale, monitoraggio

## Evoluzioni future

- Pagina "Become a partner" con media kit scaricabile
- Area media/press con download di loghi e foto HD
- Archivio stagioni passate
- Integrazione feed social
- Live race weekend (aggiornamenti sessione per sessione)
- Newsletter
- Shop / merchandising (interno o esterno)
