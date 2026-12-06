import it from '../content/it';
import type { Locale } from './config';

/** The Italian content is the reference shape: every language must provide the same keys. */
export type Content = typeof it;

const dictionaries: Record<Locale, Content> = {
  it,
  // de, // → import de from '../content/de';
};

export function getContent(locale: Locale): Content {
  return dictionaries[locale];
}

export { path, alternates, routes, type RouteKey } from './routes';
export { locales, defaultLocale, type Locale } from './config';
