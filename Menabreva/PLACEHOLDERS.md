# Contenuti da completare / verificare

Il sito non inventa nulla: tutto ciò che non era nel vecchio sito è marcato `[[...]]` ed è **visibile sulla pagina** finché non lo sostituisci.
Per trovarli tutti: `grep -rn "\[\[" src astro.config.mjs`

Dopo ogni modifica: `npm run release` (ricostruisce e copia in `MenabrevaRelease`).

## 1. Bloccanti prima della pubblicazione

| Cosa | Dove si modifica |
|---|---|
| **Dominio del sito** (canonical, sitemap, Open Graph, JSON-LD). Ora è `https://www.menabreva.example` | `astro.config.mjs` → `SITE_URL` (oppure `SITE_URL=https://… npm run release`) |
| **Ragione sociale e P. IVA** (footer, privacy) | `src/lib/business.ts` → `legalName` |
| **Informativa privacy**: data, tempi di conservazione, revisione da un consulente | `src/content/it/misc.ts` → `privacy` |
| **Recensioni reali** (3 testimonianze con nome e corso/anno) | `src/content/it/home.ts` → `testimonials` |

## 2. Prezzi e condizioni

| Cosa | Dove |
|---|---|
| Prezzo Corso Entry Level, Avanzato, Hydrofoil. Inserisci un numero (es. `price: 290`): il prezzo appare ovunque e viene aggiunto anche ai dati strutturati (`Offer`) | `src/content/it/courses.ts` → `price` |
| Prezzi corsi nella FAQ | `src/content/it/faq.ts` |
| Noleggio attrezzatura: cosa è disponibile (kite, tavole, foil) e tariffe | `src/content/it/corsi.ts` → `rental`, `src/content/it/home.ts` → `paths` |
| Pacchetti gruppo / corso + alloggio, sconti gruppi | `corsi.ts` → `groups`, `kiteHouse.ts`, `faq.ts` |
| Lezioni private: disponibilità e prezzo | `faq.ts` |
| Modalità di conferma / acconto | `corsi.ts` → `how` |
| Politica giorni senza vento (recupero / rimborso) | `faq.ts` |
| Muta e casco inclusi? | `faq.ts` |
| Età minima e requisiti (es. saper nuotare) | `faq.ts` |
| Corso istruttori: date, prezzo, sede teoria/pratica | `src/content/it/istruttore.ts` → `details` |

## 3. Kite House e cucina

| Cosa | Dove |
|---|---|
| Tipologia camere e numero posti letto | `src/content/it/kiteHouse.ts` → `practical` |
| Bagni privati / in comune | `kiteHouse.ts` |
| Prezzo a notte | `kiteHouse.ts` |
| Orari check-in / check-out | `kiteHouse.ts` |
| Pacchetto corso + alloggio | `kiteHouse.ts` |
| Pasti: orari, inclusi o a parte, prezzi | `src/content/it/cucina.ts` → `day.note`, `faq.ts` |
| Piatti tipici che preparate / menu tipo | `cucina.ts` → `lake.menu` |
| Opzioni vegetariane / allergie | `cucina.ts` → `diet` |

## 4. Chi siamo, spot, camp

| Cosa | Dove |
|---|---|
| La storia di Menabreva (anno di fondazione, fondatori, origine del nome) | `src/content/it/chiSiamo.ts` → `story` |
| Bio, anni di esperienza e foto di Junior Della Bosca | `chiSiamo.ts` → `team` |
| Altri istruttori: nome, qualifica, bio, foto | `chiSiamo.ts` → `team` |
| Stagione di apertura (mesi) | `src/content/it/spot.ts` → `season` |
| Come arrivare in treno e tempi da Milano / Svizzera / Germania | `spot.ts` → `travel` |
| Prossimo kite camp: destinazione, date, prezzo, cosa è incluso | `src/content/it/camp.ts` → `next` |

## 5. Foto che mancano (consigliate)

Mettile in `src/assets/images/` con un nome descrittivo (es. `colazione-kite-house.jpg`), registrale in `src/lib/images.ts` e scrivi il testo alternativo in `src/content/it/media.ts`.

- Ritratti degli istruttori (sostituiscono le iniziali nella pagina Chi siamo)
- Piatti / colazione / cena in compagnia (pagina Cucina: oggi c'è solo la grigliata)
- Altre camere e il bagno della Kite House
- Foto dello spot di Dorio con kite in acqua, in orizzontale e di alta qualità (ideale per la hero della home)
- Gruppo di allievi sorridenti a riva (pagina Chi siamo / Gruppi)

## 6. Informazioni riprese dal vecchio sito: da ricontrollare

Queste frasi c'erano già nel vecchio sito e sono state mantenute. Verifica che siano ancora vere:

- Orari **tutti i giorni 8:00–18:00**, lezioni anche su appuntamento (anche nei dati strutturati Google). Sono stagionali?
- Coordinate GPS 46.100, 9.317 (prese dal pin della vecchia mappa: verifica su Google Maps)
- Kite House: **meno di 2 minuti dall'acqua**, parcheggio privato gratuito di fronte, deposito attrezzatura, spogliatoi, cucina attrezzata
- Colazione, cene con ingredienti locali, "cucina locale e internazionale", grigliate vista lago (la foto della grigliata è davvero da voi?)
- Corsi: attrezzatura inclusa, gruppi ridotti, spot scelto ogni giorno, trasferimenti giornalieri
- Corso Avanzato: "tecnica di conduzione sull'onda" e "preparazione alla competizione"
- Corso istruttori MSP: moduli 16 + 12 + 32 + 4 ore, requisiti di ammissione
- Camp Tarifa: giugno 2022, 4 giorni, Playa de los Lances e Valdevaqueros
- Il vecchio sito citava "istruttori IKO" (solo nella pagina Camp): **rimosso**, perché l'unica certificazione documentata è MSP Italia. Se avete anche istruttori IKO, aggiungetelo.
