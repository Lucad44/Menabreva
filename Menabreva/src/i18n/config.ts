/**
 * Locale registry. Italian is the only live language.
 * To add German: add an entry here, add 'de' to astro.config.mjs → i18n.locales,
 * create src/content/de/ (same shape as src/content/it/), add slugs in routes.ts,
 * and add thin page files under src/pages/de/.
 */
export const locales = {
  it: { htmlLang: 'it', ogLocale: 'it_IT', hreflang: 'it', label: 'Italiano', inLanguage: 'it-IT' },
  // de: { htmlLang: 'de', ogLocale: 'de_DE', hreflang: 'de', label: 'Deutsch', inLanguage: 'de-DE' },
} as const;

export type Locale = keyof typeof locales;
export const defaultLocale: Locale = 'it';
export const liveLocales = Object.keys(locales) as Locale[];
