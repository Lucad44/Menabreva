// @ts-check
import { defineConfig } from 'astro/config';

/**
 * Public URL of the live site (used for canonical URLs, sitemap, Open Graph, JSON-LD).
 * Production domain. Override with SITE_URL when building for another host.
 *   SITE_URL=https://www.tuodominio.it npm run build
 */
const SITE_URL = process.env.SITE_URL || 'https://menabreva.com';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Inline the (small) CSS into every page: no render-blocking stylesheet request.
    inlineStylesheets: 'always',
  },
  compressHTML: true,
  // Translation-ready: add 'de' (and later 'en') here, then add pages under src/pages/de/.
  i18n: {
    defaultLocale: 'it',
    locales: ['it'],
    routing: { prefixDefaultLocale: false },
  },
  image: {
    // AVIF/WebP generated at build time by sharp — no runtime image service needed.
    layout: 'none',
  },
  devToolbar: { enabled: false },
});
