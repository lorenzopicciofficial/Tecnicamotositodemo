# Content Sources

> Registro delle informazioni reali usate nella demo. Le fonti sono codificate in `data/sources.ts`.
> Priorità di attendibilità: **team ufficiale > campionato ufficiale > costruttore > editoriale**.

⚠️ Le informazioni sono state raccolte dallo sviluppatore da fonti pubbliche prima della demo e **non sono state riverificate** in questa iterazione. Tutte hanno stato `public-source` finché il team non le conferma.

## Fonti

| ID | Fonte | Tipo |
|---|---|---|
| `tecnica-moto-site` | https://www.tecnicamotoracing.it/ | Team ufficiale |
| `aprilia-rs457-trophy` | https://trofeoapriliars457.com/ | Campionato ufficiale |
| `civ` | https://www.civ.tv/ (documentazione Coppa Italia / CIV) | Campionato ufficiale |
| `suzuki-press` | https://press.suzuki.it/ | Costruttore |
| `suzuki-moto` | https://moto.suzuki.it/ | Costruttore |

## Fatti utilizzati

| Fatto | Dove nel codice | Fonte |
|---|---|---|
| Attività racing dal 2004 come Mototecnica Racing Team | `data/team.ts` → `history` | `tecnica-moto-site` |
| Nome Tecnica Moto dal 2008 circa (mostrato come "c. 2008") | `data/team.ts` | `tecnica-moto-site` |
| Partecipazione a più trofei e campionati nazionali | `data/team.ts` → `intro` | `tecnica-moto-site` |
| Andrea Zappa: team manager, ex pilota, istruttore di guida | `data/people.ts` | `tecnica-moto-site` + fonti storiche pubbliche |
| Elena Barolo (ruolo non indicato) | `data/people.ts` (non mostrata) | `tecnica-moto-site` |
| RS 457 Trophy 2026: Benvenuti #263, Sgroi #33, Bianco #22 | `data/riders.ts` | `aprilia-rs457-trophy`, `civ` |
| Vallelunga 2026: Benvenuti P2, Sgroi P15, Bianco DNS | `data/races.ts` | `civ` |
| Calendario RS 457 2026: Vallelunga, Mugello, Cremona, Mugello, Misano | `data/races.ts` | `aprilia-rs457-trophy` |
| Misano 04/10/2026, ultimo round | `data/races.ts` | `aprilia-rs457-trophy` |
| GSX-8R Cup 2026: Como #11, Mandrile #22, Zerbo #81, Agazzi #88; Zappa wildcard | `data/riders.ts` | `suzuki-press` |
| Misano 2026 GSX-8R (bagnato): P1 Como, P2 Zappa | `data/races.ts` | `suzuki-press` |
| Servizi: assistenza in pista, noleggio, supporto su moto dei clienti, setup meccanico/elettronico, coaching | `data/services.ts` | `tecnica-moto-site` |
| Email info@tecnicamotoracing.it | `data/team.ts` | `tecnica-moto-site` |
| Sede: Via Cacciatori delle Alpi 1A, Capiago Intimiano | `data/team.ts` (mostrata solo la città) | comunicazioni pubbliche del team |
| Riferimenti passati a Pirelli Cup e IRC Cup | `data/championships.ts` (inattivi, non mostrati) | `tecnica-moto-site` |

## Dedotti o impostati dallo sviluppatore

| Dato | Motivo |
|---|---|
| Numerazione R01–R05 dei round RS 457 | Ordine del calendario pubblicato |
| Paese "Italia" dei circuiti | Circuiti italiani noti |
| Moto dei programmi (Aprilia RS 457, Suzuki GSX-8R) | Derivate dal nome del monomarca |
| Data di inizio e fine di Misano = 04/10/2026 | Disponibile solo la data di gara |

## Contenuti placeholder (nessuna fonte)

- Tutte le immagini (`public/images/**`, etichettate "PLACEHOLDER").
- Articoli news: i titoli si riferiscono a risultati reali, ma gli articoli non esistono.
- Loghi partner: generici "Partner logo 0X".
- Testi di tono (headline, intro delle sezioni): proposte da validare.

## Non utilizzati di proposito

- Numeri di telefono personali.
- Classifiche, punti, titoli: non verificati.
- Immagini editoriali di terzi: problemi di diritti.
