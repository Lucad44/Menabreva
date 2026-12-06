import { defaultLocale, liveLocales, type Locale } from './config';

/**
 * One key per page, with its slug in every language.
 * Slugs are localised for SEO (e.g. de: '/de/kitekurse/'). Missing locales are simply not linked.
 */
export const routes = {
  home: { it: '/' },
  corsi: { it: '/corsi-kitesurf/' },
  kiteHouse: { it: '/kite-house/' },
  cucina: { it: '/cucina/' },
  spot: { it: '/spot-lago-di-como/' },
  chiSiamo: { it: '/chi-siamo/' },
  istruttore: { it: '/diventa-istruttore/' },
  camp: { it: '/kite-camp/' },
  faq: { it: '/faq/' },
  contatti: { it: '/contatti/' },
  privacy: { it: '/privacy/' },
} satisfies Record<string, Partial<Record<Locale, string>> & Record<typeof defaultLocale, string>>;

export type RouteKey = keyof typeof routes;

/** Pages listed in sitemap.xml with their priority. */
export const sitemapPages: { key: RouteKey; priority: number; changefreq: string }[] = [
  { key: 'home', priority: 1.0, changefreq: 'weekly' },
  { key: 'corsi', priority: 0.9, changefreq: 'monthly' },
  { key: 'kiteHouse', priority: 0.8, changefreq: 'monthly' },
  { key: 'spot', priority: 0.8, changefreq: 'monthly' },
  { key: 'contatti', priority: 0.8, changefreq: 'yearly' },
  { key: 'cucina', priority: 0.7, changefreq: 'monthly' },
  { key: 'faq', priority: 0.7, changefreq: 'monthly' },
  { key: 'chiSiamo', priority: 0.6, changefreq: 'yearly' },
  { key: 'istruttore', priority: 0.6, changefreq: 'yearly' },
  { key: 'camp', priority: 0.6, changefreq: 'monthly' },
];

export function path(key: RouteKey, locale: Locale = defaultLocale): string {
  const r = routes[key] as Partial<Record<Locale, string>>;
  return r[locale] ?? r[defaultLocale]!;
}

/** All live language versions of a page, for hreflang links. */
export function alternates(key: RouteKey): { locale: Locale; path: string }[] {
  const r = routes[key] as Partial<Record<Locale, string>>;
  return liveLocales.filter((l) => r[l]).map((l) => ({ locale: l, path: r[l]! }));
}
