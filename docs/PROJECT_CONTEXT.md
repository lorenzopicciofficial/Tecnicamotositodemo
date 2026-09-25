# Project Context

> Stato: **concept / demo non approvata dal cliente.**
> Ultimo aggiornamento: 2026-09-25 — iterazione "Tecnica Moto authentic" (v0.2)

## 1. Situazione commerciale

- Proposta preparata autonomamente dallo sviluppatore prima del primo incontro sui requisiti.
- Tecnica Moto Racing ha risposto positivamente al primo contatto: c'è interesse a discutere un redesign.
- Nessun incarico, budget, sitemap o contenuto è stato ancora approvato.
- Motivazione: la presenza online attuale del team non sembra comunicare pienamente livello, storia e attività del team.

## 2. Scopo della demo

Reazione che vogliamo ottenere: **"Questo sembra davvero Tecnica Moto"**, non "un bel template racing".

1. Mostrare una possibile nuova direzione, costruita su fatti reali del team.
2. Dare al team qualcosa di concreto a cui reagire.
3. Rendere più produttivo il prossimo incontro.
4. Essere una base tecnica riutilizzabile per l'MVP.

## 3. Cosa sappiamo (fonti pubbliche, da confermare)

Dettaglio e fonti in [CONTENT_SOURCES.md](./CONTENT_SOURCES.md).

- Attività racing dal **2004**, inizialmente come *Mototecnica Racing Team*; dal 2008 circa con il nome *Tecnica Moto*.
- **Andrea Zappa**: team manager; ex pilota (esperienze in Spagna, in Europa e wildcard a livello mondiale); istruttore di guida.
- Programmi 2026: **Aprilia RS 457 Trophy** (3 piloti) e **Suzuki GSX-8R Cup** (4 piloti, più Andrea Zappa come wildcard).
- Risultati 2026 selezionati: Vallelunga (RS 457) P2 Benvenuti; Misano (GSX-8R, bagnato) P1 Como e P2 Zappa.
- Prossimo round al 25/09/2026: RS 457 Trophy, **Misano, 04/10/2026** (ultimo round).
- Il team offre anche servizi: assistenza in pista (gare, track day, test), noleggio moto, supporto su moto dei clienti, setup meccanico ed elettronico, corsi di guida.
- Contatti pubblici: info@tecnicamotoracing.it; sede legale a Capiago Intimiano; referenti Andrea Zappa ed Elena Barolo (ruolo non indicato).

## 4. Cosa NON sappiamo

- Brand identity ufficiale (logo vettoriale, colori, font).
- Foto e video professionali disponibili e relativi diritti.
- Date dei round già disputati; calendario completo della GSX-8R Cup.
- Classifiche, punti, sessioni (gara 1 / gara 2) dei risultati raccolti.
- Partner e sponsor attuali, livelli e obblighi di visibilità.
- Profili social ufficiali (per ora **nascosti** nel sito).
- Dettagli dei servizi: disponibilità, condizioni, prezzi.
- Programmi passati da raccontare (Pirelli Cup, IRC Cup e altri) e con che livello di dettaglio.
- Lingua/e del sito; chi lo aggiornerà.

## 5. Vincoli

- **Nessun fatto inventato**. Ogni dato ha uno stato: `confirmed`, `public-source` o `placeholder`.
- Contenuti centralizzati in `data/`; nessuna data o risultato scritto direttamente nei componenti.
- Foto: solo materiale pubblicato dal team sul proprio sito (repository privato, sito `noindex`). Nessuna immagine editoriale di terzi. Prima di una pubblicazione servono autorizzazione e file originali.
- Nessuna dipendenza aggiuntiva, nessun backend o CMS in questa fase.
- Contatti personali (telefoni) mai pubblicati.

## 6. Assunzioni (da validare)

| # | Assunzione | Impatto se falsa |
|---|---|---|
| A1 | Pubblico internazionale → interfaccia in inglese | Basso: testi in `data/` |
| A2 | Il racing è il cuore del sito; i servizi sono una seconda anima commerciale | Medio: ordine delle sezioni |
| A3 | I round RS 457 seguono l'ordine del calendario pubblicato (R01–R05) | Basso: campo `round` |
| A4 | La sede legale coincide con la località da comunicare | Basso: mostrata solo la città |
| A5 | Rosso racing come accento resta coerente con il brand | Basso: un solo token |

## 7. Note operative

- **Dati sensibili al tempo**: prossimo round e risultati vanno aggiornati dopo ogni gara (`data/races.ts`). Dopo il 04/10/2026 il blocco "Next round" sparisce da solo se nessun evento è `upcoming` con data.
- **Logging**: non è definita una policy. Il sito è statico e non registra nulla; la policy andrà definita nell'MVP insieme al form di contatto.
- Finché `site.isDemo` è `true`, il sito invia `noindex` e `robots.txt` blocca i crawler.

## 8. Rischi principali

| Rischio | Probabilità | Mitigazione |
|---|---|---|
| Un dato pubblico è impreciso (nome, numero, risultato) | Media | Stato `public-source` e fonti tracciate; verifica in riunione |
| Il team percepisce i placeholder come errori | Media | Badge "Demo", placeholder evidenti, presentazione guidata |
| Dati datati al momento della presentazione | Alta | Tutto in `data/races.ts`; aggiornamento in pochi minuti |
| Direzione grafica distante dal brand reale | Media | Design token centralizzati |
| Mancanza di foto professionali | Alta | Richiesta prioritaria; struttura immagini già pronta |
| Scope creep (shop, area riservata, live timing) | Media | Roadmap a fasi |
| Lavoro non remunerato | Alta | Scope contenuto; codice riutilizzabile nell'MVP |
