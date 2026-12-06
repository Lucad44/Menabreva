# Menabreva: sito web

Sito della scuola di kitesurf **Menabreva** (Dorio, Lago di Como). Statico, generato con [Astro](https://astro.build): ogni pagina è HTML già pronto, senza server Node, ideale per l'hosting condiviso Hostinger.

- **Contenuti da completare** → [`PLACEHOLDERS.md`](PLACEHOLDERS.md)
- **Build di produzione** → repository `MenabrevaRelease`

## Comandi

```bash
npm install          # una volta
npm run dev          # anteprima locale con aggiornamento live → http://localhost:4321
npm run build        # genera dist/
npm run release      # build + copia dist/ in ../../MenabrevaRelease (pulisce i file vecchi)
```

Imposta il dominio definitivo prima della release (serve per canonical, sitemap, Open Graph):

```bash
SITE_URL=https://www.tuodominio.it npm run release
```

(oppure cambia il valore di riserva in `astro.config.mjs`). Requisiti: Node 20+.

## Struttura

```
src/
  content/it/      ← TUTTI i testi in italiano (uno per pagina + ui.ts, faq.ts, courses.ts, media.ts per gli alt)
  lib/business.ts  ← contatti, indirizzo, orari, social, EmailJS (unica fonte)
  lib/images.ts    ← registro delle foto (src/assets/images/)
  lib/schema.ts    ← dati strutturati JSON-LD
  i18n/            ← lingue e slug delle pagine per lingua
  views/           ← layout di ogni pagina (indipendente dalla lingua)
  pages/           ← rotte: file sottili che passano la lingua alla view
  components/      ← header, footer, barra contatti mobile, form, FAQ, grafico del vento…
  styles/global.css← design system (colori, tipografia, bottoni)
public/            ← .htaccess, favicon, immagini Open Graph (og/), PDF scaricabile
scripts/release.mjs
```

Per cambiare un testo: modifica il file in `src/content/it/`. Per cambiare telefono, email o orari: `src/lib/business.ts`.

## Aggiungere il tedesco (o l'inglese)

La struttura è già pronta, senza riscritture:

1. `src/i18n/config.ts`: scommenta/aggiungi `de`; in `astro.config.mjs` aggiungi `'de'` a `i18n.locales`.
2. Copia `src/content/it/` in `src/content/de/` e traduci (TypeScript segnala le chiavi mancanti: il tipo `Content` è quello italiano). Registra il dizionario in `src/i18n/index.ts`.
3. In `src/i18n/routes.ts` aggiungi gli slug tedeschi, es. `corsi: { it: '/corsi-kitesurf/', de: '/de/kitekurse/' }`.
4. Crea le pagine in `src/pages/de/…` (stesso contenuto delle italiane, con `locale="de"`).

`hreflang`, `x-default`, sitemap e `<html lang>` si aggiornano da soli.

## Scelte tecniche

- **Zero framework JS nel browser**: solo 1–3 KB di script inline per pagina (menu, animazioni allo scroll; form e mappa su richiesta nella pagina Contatti).
- **Immagini**: AVIF + WebP con `srcset` generati in build da sharp; lazy-load sotto la piega; dimensioni esplicite (CLS 0).
- **Font self-hosted** (Fraunces + Instrument Sans, licenza OFL) con `font-display: swap` e fallback con metriche adattate.
- **Accessibilità**: HTML semantico, un solo `<h1>` per pagina, skip link, menu in `<dialog>` nativo, FAQ con `<details>`, focus visibile, `prefers-reduced-motion` rispettato.
- **SEO**: title/description unici, canonical, hreflang, Open Graph/Twitter, JSON-LD (SportsActivityLocation, LodgingBusiness, Course, FAQPage, BreadcrumbList, WebSite), `sitemap.xml`, `robots.txt`, redirect 301 dai vecchi URL (`/courses`, `/accommodation`…).
- **Form**: invia tramite l'API REST di EmailJS (stesso account del vecchio sito) oppure apre WhatsApp con i dati precompilati. La mappa OpenStreetMap si carica solo su click.
