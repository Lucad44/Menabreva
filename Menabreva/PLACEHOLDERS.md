# Informazioni da confermare o arricchire

Il sito è pubblicabile così com'è: non ci sono più segnaposto `[[...]]`. Dove un'informazione non era verificabile (prezzi, recensioni, dettagli delle camere…) il testo invita a scrivere ("su richiesta"), senza inventare nulla.
Controllo rapido: `grep -rn "\[\[" src` non deve trovare nulla.

Dopo ogni modifica: `npm run release` (ricostruisce e copia in `MenabrevaRelease`).

## 1. Da aggiungere più avanti

| Cosa | Dove si modifica |
|---|---|
| **Ragione sociale e P. IVA** (rimosse per ora). Aggiungi `legalName: 'Nome S.r.l. — P. IVA …'` in `business.ts`, poi mostrala nel footer (`Footer.astro`, riga in `.bottom`) e nella privacy (`misc.ts` → "Titolare del trattamento") | `src/lib/business.ts` |
| **Recensioni reali**: oggi la home rimanda a Instagram, Facebook e Google. Se vuoi citare recensioni, usa solo testi reali con il permesso dell'autore | `src/content/it/home.ts` → `testimonials`, `src/views/HomePage.astro` |
| Revisione dell'informativa privacy da parte di un consulente (aggiornata al 6 dicembre 2026) | `src/content/it/misc.ts` → `privacy` |

## 2. Oggi "su richiesta": si possono rendere espliciti

| Cosa | Dove |
|---|---|
| Prezzo Corso Entry Level, Avanzato, Hydrofoil. Inserisci un numero (es. `price: 290`): appare ovunque e finisce nei dati strutturati (`Offer`) | `src/content/it/courses.ts` → `price` |
| Prezzi corsi, lezioni private, muta e casco, età minima, giorni senza vento, pasti, gruppi | `src/content/it/faq.ts` |
| Noleggio attrezzatura (cosa e a che tariffe) | `src/content/it/corsi.ts` → `rental`, `home.ts` → `paths` |
| Pacchetti gruppo / corso + alloggio, conferma e acconto | `corsi.ts` → `groups`, `how` |
| Kite House: camere e posti letto, bagni, prezzo a notte, check-in/out | `src/content/it/kiteHouse.ts` → `practical` |
| Pasti: orari, formule, piatti tipici, opzioni vegetariane | `src/content/it/cucina.ts` |
| Corso istruttori: date e quota | `src/content/it/istruttore.ts` → `details` |
| Prossimo kite camp | `src/content/it/camp.ts` → `next` |
| Stagione di apertura (mesi) | `src/content/it/spot.ts` → `season` |
| Altri istruttori e bio più completa di Junior Della Bosca | `src/content/it/chiSiamo.ts` → `team` |

## 3. Testi scritti da fonti pubbliche: da ricontrollare

- **La nostra storia** (`chiSiamo.ts` → `story`): riassunto scritto a partire da quanto Menabreva dice di sé online ("l'unica kite house sul lago di Como", formazione MSP Italia, kite camp). Sostituiscila con la vostra storia vera quando volete.
- **Come arrivare in treno** (`spot.ts` → `travel`): stazione di Dorio sulla linea Trenord Lecco–Colico–Sondrio; circa 50 min da Lecco, circa 15 da Colico (orari Trenord, dicembre 2026).

## 4. Foto che mancano (consigliate)

Mettile in `src/assets/images/` con un nome descrittivo (es. `colazione-kite-house.jpg`), registrale in `src/lib/images.ts` e scrivi il testo alternativo in `src/content/it/media.ts`.

- Ritratti degli istruttori (sostituiscono le iniziali nella pagina Chi siamo)
- Piatti / colazione / cena in compagnia (pagina Cucina: oggi c'è solo la grigliata)
- Altre camere e il bagno della Kite House
- Foto dello spot di Dorio con kite in acqua, in orizzontale e di alta qualità (ideale per la hero della home)

## 5. Informazioni riprese dal vecchio sito: da ricontrollare

- Orari **tutti i giorni 8:00–18:00**, lezioni anche su appuntamento (anche nei dati strutturati Google). Sono stagionali?
- Coordinate GPS 46.100, 9.317 (prese dal pin della vecchia mappa: verifica su Google Maps)
- Kite House: **meno di 2 minuti dall'acqua**, parcheggio privato gratuito di fronte, deposito attrezzatura, spogliatoi, cucina attrezzata
- Colazione, cene con ingredienti locali, "cucina locale e internazionale", grigliate vista lago
- Corsi: attrezzatura inclusa, gruppi ridotti, spot scelto ogni giorno, trasferimenti giornalieri
- Corso istruttori MSP: moduli 16 + 12 + 32 + 4 ore, requisiti di ammissione
- Camp Tarifa: giugno 2022, 4 giorni, Playa de los Lances e Valdevaqueros
