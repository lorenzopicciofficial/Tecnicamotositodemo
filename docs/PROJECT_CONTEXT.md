# Project Context

> Stato: **concept / demo non richiesta formalmente e non approvata dal cliente.**
> Ultimo aggiornamento: 2026-09-25

## 1. Situazione commerciale

- La demo è un'iniziativa **proattiva** di PCC Service verso Tecnica Moto Racing.
- Non esiste (ancora) un incarico, un budget o un referente tecnico lato cliente.
- La demo serve come **strumento di apertura della conversazione**: far vedere, non spiegare, come potrebbe apparire un sito all'altezza di un team motorsport professionale.
- Il successo della demo si misura in: interesse del team, richiesta di un incontro, disponibilità a fornire materiale ufficiale.

## 2. Scopo della demo

1. Mostrare concretamente una possibile nuova direzione visiva e di contenuto.
2. Creare una base di discussione: struttura, tono, priorità dei contenuti.
3. Essere modificabile in poche ore dopo il feedback (colori, font, testi, sezioni, immagini).
4. Diventare, se approvata, la base tecnica dell'MVP (non codice "usa e getta").

## 3. Cosa sappiamo

- Nome del team: **Tecnica Moto Racing**.
- Si tratta di un team italiano attivo nel motorsport motociclistico.
- Il focus del sito dovrà essere il **team e l'attività racing**, non un sito aziendale generico.
- Esiste (presumibilmente) un sito attuale, i cui colori **non** vanno considerati vincolanti.

## 4. Cosa NON sappiamo

- Campionati e categorie in cui il team corre (attuali e passati).
- Piloti, numeri di gara, moto/costruttori utilizzati.
- Storia del team: anno di fondazione, risultati, titoli.
- Sponsor e partner attuali, e i loro obblighi di visibilità contrattuali.
- Brand identity ufficiale: logo vettoriale, colori, font, tone of voice.
- Lingue richieste (IT / EN / altre).
- Chi aggiornerà il sito e con quale frequenza.
- Disponibilità di foto e video professionali e relativi diritti d'uso.
- Hosting, dominio, email e strumenti già in uso.

## 5. Vincoli

- **Nessun fatto inventato**: risultati, anni, nomi, sponsor, categorie, numeri sono placeholder chiaramente riconoscibili.
- **Nessuna dipendenza da immagini remote** non controllate: tutte le immagini sono locali in `public/images/`.
- **Nessun contenuto hardcoded nei componenti**: tutto passa da `data/`.
- Stack scelto: Next.js + TypeScript + Tailwind CSS, dipendenze minime.
- Tempo limitato: priorità a una homepage eccellente, non a molte pagine.

## 6. Assunzioni (da validare)

| # | Assunzione | Impatto se falsa |
|---|---|---|
| A1 | Il pubblico è internazionale → testi demo in **inglese** | Basso: i testi sono in `data/`, i18n pianificabile |
| A2 | Il team corre in più di un campionato/categoria | Basso: la sezione Racing gestisce 1..n elementi |
| A3 | Il team ha più di un pilota | Basso: la griglia si adatta a 1..n piloti |
| A4 | Gli sponsor sono un asset commerciale chiave | Medio: la sezione Partners ha forte rilievo |
| A5 | Il sito sarà aggiornato da non-sviluppatori nel medio termine | Alto: influenza la scelta di un CMS nell'MVP |
| A6 | Il rosso racing è un accento plausibile per un team italiano | Basso: colore centralizzato in un solo token |

## 7. Note operative

- Il sito attuale del team **non è stato analizzato** per questa demo: va fatto prima della Demo v1 (contenuti riutilizzabili, URL da redirigere).
- **Logging**: nessuna policy definita. La demo è interamente statica e non registra nulla; una policy (errori con timestamp/requestId, nessun dato personale) andrà definita nell'MVP insieme al form di contatto.
- La demo invia `noindex` e blocca i crawler finché `site.isDemo` è `true`.

## 8. Rischi principali

| Rischio | Probabilità | Mitigazione |
|---|---|---|
| Il cliente percepisce i placeholder come errori o informazioni sbagliate | Media | Badge "Demo content" visibile, testi placeholder evidenti, presentazione guidata |
| Direzione grafica lontana dall'identità reale del team | Media | Design token centralizzati: cambio palette/font in minuti |
| Mancanza di foto professionali per la versione finale | Alta | Chiedere subito archivio media e diritti; pianificare shooting |
| Scope creep (e-commerce, area riservata, live timing) prima dell'MVP | Media | Roadmap esplicita con fasi separate |
| Obblighi contrattuali sponsor non rispettati (ordine, dimensione loghi) | Media | Modello dati partner con `tier` e `order`; validazione col cliente |
| Demo realizzata senza incarico → lavoro non remunerato | Alta | Mantenere scope contenuto; riutilizzare il codice nell'MVP |
