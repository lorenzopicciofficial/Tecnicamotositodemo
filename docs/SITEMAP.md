# Sitemap

> Proposta iniziale, **non definitiva**. Da validare con il cliente.

## Pagine consigliate per la demo (v0)

| Pagina | Route | Stato | Note |
|---|---|---|---|
| Home | `/` | ✅ Realizzata | Pagina principale della demo, tutte le sezioni |

Nella demo v0 le voci di navigazione puntano ad **ancore della homepage** (`/#team`, `/#racing`, …). In questo modo il menu è funzionante senza pagine interne mediocri.

### Sezioni della homepage

1. Hero
2. Team (intro)
3. Racing / Championships
4. Riders
5. Race weekend (ultimo risultato + prossimo appuntamento)
6. News
7. Partners
8. Gallery
9. CTA finale (follow / racing / contact)
10. Footer

## Pagine possibili future (MVP e oltre)

| Pagina | Route proposta | Contenuto |
|---|---|---|
| Team | `/team` | Storia, visione, staff tecnico, struttura, sede/workshop |
| Racing | `/racing` | Campionati, calendario completo, classifiche |
| Campionato | `/racing/[championship]` | Dettaglio campionato, gare, risultati |
| Gara | `/racing/[championship]/[race]` | Report weekend, risultati sessioni, gallery |
| Riders | `/riders` | Tutti i piloti |
| Pilota | `/riders/[slug]` | Bio, statistiche verificate, social, gallery |
| News | `/news` | Archivio con filtri per categoria |
| Articolo | `/news/[slug]` | Articolo completo |
| Partners | `/partners` | Partner per livello + proposta di sponsorizzazione |
| Become a partner | `/partners/become-a-partner` | Pacchetti, audience, contatto commerciale |
| Gallery | `/gallery` | Album per gara/stagione |
| Contact | `/contact` | Form, contatti commerciali/media, sede |
| Media / Press kit | `/media` | Loghi, foto HD, comunicati |
| Legal | `/privacy`, `/cookie-policy`, `/legal` | Obbligatorie per l'MVP |

## Elementi da validare con il cliente

- [ ] Voci del menu principale e loro ordine.
- [ ] Una o più lingue (struttura URL `/it`, `/en`?).
- [ ] Necessità di pagine per singolo pilota e per singola gara.
- [ ] Esistenza di una pagina dedicata alla ricerca sponsor.
- [ ] Shop / merchandising (interno o link esterno).
- [ ] Area media/press con download.
- [ ] Storico stagioni passate (archivio risultati).
- [ ] Pagine legali e dati societari da mostrare nel footer.
