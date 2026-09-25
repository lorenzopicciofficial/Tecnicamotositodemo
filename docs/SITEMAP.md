# Sitemap

> Proposta, **non approvata**. In questa fase esiste solo la homepage; il menu usa ancore.

## Homepage (demo v0.2)

| # | Sezione | Ancora | Contenuto |
|---|---|---|---|
| 1 | Hero | `#top` | Tecnica Moto Racing Team · Racing since 2004 · barra next round + highlight |
| 2 | Team | `#team` | Storia 2004 → 2026, fatti chiave, profilo Andrea Zappa |
| 3 | Racing | `#racing` | Programmi 2026: Aprilia RS 457 Trophy, Suzuki GSX-8R Cup |
| 4 | Race highlights | `#results` | Misano 2026 P1–P2 (GSX-8R), Vallelunga 2026 P2 (RS 457) |
| 5 | Riders | `#riders` | Roster 2026 filtrabile per campionato |
| 6 | Next round | `#next-round` | Misano 04/10/2026 + calendario RS 457 |
| 7 | Race with us | `#services` | Race support, bike rental, technical setup, rider coaching |
| 8 | News | `#news` | From the paddock (articoli demo) |
| 9 | Partners | `#partners` | Loghi per livello + *Partner with us* |
| 10 | Gallery | `#gallery` | Racing up close |
| 11 | CTA | `#contact` | Race with us / Partner with us / Contact |

Menu: Team · Racing · Riders · Services · News · Partners · Contact.

## Pagine future (MVP)

| Pagina | Route proposta | Note |
|---|---|---|
| Team | `/team` | Storia completa, staff, workshop |
| Profilo team manager | `/team/andrea-zappa` | Il modello dati `TeamMember` è già pronto |
| Racing | `/racing` | Programmi attivi + storico (Pirelli Cup, IRC Cup… se confermati) |
| Programma | `/racing/[slug]` | Calendario, risultati, piloti del campionato |
| Pilota | `/riders/[id]` | Scheda, foto, risultati |
| Race with us | `/services` | Dettaglio servizi, richiesta disponibilità |
| News | `/news`, `/news/[slug]` | Categorie: race report, team news, behind the scenes, technical, announcement |
| Partners | `/partners` | Partner attuali + media kit |
| Contact | `/contact` | Form con instradamento (racing / servizi / sponsor) |
| Legal | `/privacy`, `/cookie-policy` | Obbligatorie per la pubblicazione |

## Da validare con il cliente

- [ ] Ordine delle sezioni: racing prima dei servizi, o viceversa?
- [ ] "Services" nel menu o una voce dedicata "Race with us"?
- [ ] Profilo dedicato ad Andrea Zappa?
- [ ] Storico dei programmi passati: pagina dedicata o solo timeline?
- [ ] Una lingua o IT + EN (URL `/it`, `/en`)?
- [ ] Pagina dedicata agli sponsor con media kit?
