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
| Sponsor: Nastrificio Nassi (principale), GI.PI.OM, Melotti Racing, GIVI, Mafalda, Moto Club Desio, Manzoni, Retissima | `data/partners.ts` | box "Sponsor" di `tecnica-moto-site` |
| Loghi sponsor | `public/images/partners/` | file pubblicati su `tecnica-moto-site/images/sponsor/`; Melotti da melottiracing.com |
| Logo del team | `public/images/brand/` | `tecnica-moto-site/images/logo2016.png`; versione chiara derivata |
| Colori del team: arancione `#FA6800` + nero | `app/globals.css` | header e box del sito attuale, logo |
| 18 foto d'archivio (hero, team, programmi, servizi, news, gallery, sfondi) | `public/images/**/*.jpg`, credito `TEAM_PHOTO_CREDIT` | homepage di `tecnica-moto-site` (`/public/homepage/…`) |

## Dedotti o impostati dallo sviluppatore

| Dato | Motivo |
|---|---|
| Numerazione R01–R05 dei round RS 457 | Ordine del calendario pubblicato |
| Paese "Italia" dei circuiti | Circuiti italiani noti |
| Moto dei programmi (Aprilia RS 457, Suzuki GSX-8R) | Derivate dal nome del monomarca |
| Data di inizio e fine di Misano = 04/10/2026 | Disponibile solo la data di gara |

## Contenuti placeholder (nessuna fonte)

- Ritratto di Andrea Zappa (`team/andrea-zappa.svg`): nelle foto disponibili non è identificabile con certezza.
- Articoli news: i titoli si riferiscono a risultati reali, ma gli articoli non esistono.
- Testi di tono (headline, intro delle sezioni): proposte da validare.

## Da verificare

- **Nastrificio Nassi / Assi**: dal logo si legge "NASSI", ma il sito usa "Nastrificio Assi" come testo alternativo.
- **Saselli**: presente nel codice del sito attuale (`saselli.png`, oggi 404) ma non nel box sponsor visibile: non incluso.
- **Risultato Misano GSX-8R**: sul sito del team la news in evidenza riguarda "Primo Round a Misano della Suzuki GSX-8R CUP, 4–6 aprile **2025**" (vittoria di Agazzi). Va confermato che P1 Como / P2 Zappa si riferisca davvero alla stagione **2026**.
- I loghi sono file a bassa risoluzione (circa 100 px): servono i vettoriali dagli sponsor.
- **Foto**: sono d'archivio, di stagioni diverse (circa 2018–2025) e al massimo 1024 px. Non raffigurano gli eventi 2026 citati accanto (le didascalie e gli alt text non lo affermano). La foto della card Suzuki è dello schieramento GSX-8R Cup di Misano 2025; quella della card Aprilia mostra un'Aprilia nel box, non necessariamente una RS 457.
- **Diritti delle foto**: appartengono al team o ai suoi fotografi (sul sito compare "© Davide Sponselli"). Uso ammesso per la demo privata; da autorizzare prima di qualsiasi pubblicazione.

## Non utilizzati di proposito

- Numeri di telefono personali.
- Classifiche, punti, titoli: non verificati.
- Immagini editoriali di terzi (testate, fotografi esterni): problemi di diritti.
