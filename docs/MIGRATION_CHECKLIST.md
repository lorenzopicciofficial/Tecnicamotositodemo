# Checklist di migrazione (da usare al momento del lancio)

> **Non ancora attiva.** Da usare solo quando il cliente avrà approvato il progetto.
> Ipotesi da confermare: dominio, DNS e mail sono oggi su **Aruba** (il sito attuale gira su IIS/Windows con protezione anti-bot "AW").

## Principio

Separare **dominio**, **DNS**, **mail** e **hosting del sito**, e non spostarli tutti nello stesso momento.

- **Fase 1, lancio del sito:** si sposta solo il sito. Dominio e mail restano dove sono.
- **Fase 2, facoltativa:** dominio e mail passano su OVH, a sito già stabile.

## 0. Prima di tutto (raccolta informazioni)

- [ ] Chi è l'**intestatario** del dominio `tecnicamotoracing.it` (deve essere la società/ASD)
- [ ] Credenziali del pannello Aruba (o del provider attuale)
- [ ] Elenco delle **caselle mail**: indirizzi, spazio occupato, chi le usa e come (IMAP, POP3, webmail)
- [ ] Esiste una **PEC** sul dominio? Se sì, va gestita a parte e spesso conviene lasciarla dov'è
- [ ] Export completo della **zona DNS** attuale: A, CNAME, MX, TXT (SPF, DKIM, DMARC), autodiscover, sottodomini
- [ ] Backup dei contenuti del vecchio sito: news, foto, PDF (es. MOG 2024 / safeguarding, da mantenere pubblicato)
- [ ] Elenco delle URL più importanti del vecchio sito, per i redirect

## 1. Preparazione del nuovo sito

- [ ] Scegliere l'hosting:
  - [ ] **Vercel** (consigliato per Next.js), oppure
  - [ ] **hosting OVH con export statico** (`output: "export"` e immagini non ottimizzate da Next), oppure
  - [ ] **VPS OVH con Node**
- [ ] `data/site.ts`: `isDemo: false` (riattiva l'indicizzazione e toglie i badge demo)
- [ ] Impostare `NEXT_PUBLIC_SITE_URL=https://www.tecnicamotoracing.it`
- [ ] Sostituire tutti i contenuti `placeholder` e ottenere l'autorizzazione per le foto
- [ ] Pagine legali (privacy, cookie) e dati societari nel footer
- [ ] Redirect 301 dalle vecchie URL (`index.php?op=…&subop=…`) alle nuove pagine
- [ ] Deploy su un URL di anteprima e verifica completa (mobile, desktop, form, link)

## 2. Fase 1: spostare solo il sito

- [ ] Abbassare il **TTL** dei record A/CNAME del sito (es. 300 s) 24–48 ore prima
- [ ] Aggiungere il dominio sul nuovo hosting e ottenere i record DNS richiesti
- [ ] Modificare **solo** i record del sito (dominio principale e `www`)
- [ ] **Non toccare** i record MX, SPF, DKIM e autodiscover
- [ ] Verificare il certificato HTTPS, il redirect `http → https` e `dominio → www` (o viceversa)
- [ ] Verificare che le mail continuino ad arrivare e partire
- [ ] Inviare la sitemap a Google Search Console
- [ ] Tenere il vecchio sito raggiungibile (senza DNS pubblico) per qualche settimana

## 3. Fase 2 (facoltativa): mail e dominio su OVH

### Mail
- [ ] Creare le caselle su OVH (MX Plan / Email Pro / Exchange)
- [ ] Copiare le mail esistenti via IMAP (**OVH Mail Migrator**)
- [ ] Abbassare il TTL dei record MX qualche giorno prima
- [ ] Aggiornare MX, SPF, DKIM e DMARC con i valori OVH
- [ ] Rilanciare una migrazione incrementale dopo il cambio, per le mail arrivate nel frattempo
- [ ] Aggiornare i client (telefoni, PC) degli utenti
- [ ] Tenere attive le vecchie caselle per 2–4 settimane come paracadute

### Dominio
- [ ] **Ricreare prima la zona DNS completa su OVH**: tutti i record, identici. È l'errore più comune: senza, le mail si fermano
- [ ] Chiedere ad Aruba il **codice AuthInfo** e verificare che il dominio non sia bloccato
- [ ] Avviare il trasferimento `.it` da OVH e far confermare il titolare
- [ ] Dopo il trasferimento, verificare che i nameserver siano quelli OVH e che sito e mail funzionino
- [ ] Disdire i servizi Aruba solo quando tutto è verificato (attenzione alla PEC)

## 4. Dopo il lancio

- [ ] Controllare Search Console: errori 404, copertura, redirect
- [ ] Analytics privacy-friendly e banner cookie, se necessario
- [ ] Monitoraggio uptime
- [ ] Rinnovo automatico del dominio attivo, con i contatti del titolare aggiornati
