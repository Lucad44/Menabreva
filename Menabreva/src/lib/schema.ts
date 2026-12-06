/** JSON-LD builders. Only facts we actually know are emitted (no prices/ratings unless provided). */
import { business } from './business';
import { locales, type Locale } from '../i18n/config';
import type { Course } from '../content/it/courses';
import type { FaqItem } from '../content/it/faq';

const abs = (site: URL, p: string) => new URL(p, site).href;
const isPlaceholder = (v: string) => v.includes('[[');

export const ids = (site: URL) => ({
  business: abs(site, '/#scuola'),
  website: abs(site, '/#website'),
  lodging: abs(site, '/kite-house/#kitehouse'),
});

function postalAddress() {
  const a = business.address;
  return {
    '@type': 'PostalAddress',
    streetAddress: a.street,
    postalCode: a.postalCode,
    addressLocality: a.locality,
    addressRegion: a.province,
    addressCountry: a.country,
  };
}

export function businessNode(site: URL, opts: { image: string; logo: string; description: string }) {
  return {
    '@type': 'SportsActivityLocation',
    '@id': ids(site).business,
    name: 'Menabreva – Scuola di kitesurf',
    alternateName: ['Menabreva Kitesurf Dorio', 'Menabreva Kite House'],
    description: opts.description,
    url: abs(site, '/'),
    logo: opts.logo,
    image: opts.image,
    telephone: business.phone.e164,
    email: business.email,
    address: postalAddress(),
    geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng },
    hasMap: business.mapsUrl,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: business.hours.days,
        opens: business.hours.opens,
        closes: business.hours.closes,
      },
    ],
    sameAs: [business.social.instagram.url, business.social.facebook.url],
    areaServed: { '@type': 'Place', name: 'Lago di Como' },
    ...(isPlaceholder(business.legalName) ? {} : { legalName: business.legalName }),
  };
}

export function websiteNode(site: URL, locale: Locale) {
  return {
    '@type': 'WebSite',
    '@id': ids(site).website,
    url: abs(site, '/'),
    name: 'Menabreva',
    inLanguage: locales[locale].inLanguage,
    publisher: { '@id': ids(site).business },
  };
}

export function lodgingNode(site: URL, opts: { image: string[]; description: string; url: string }) {
  return {
    '@type': 'LodgingBusiness',
    '@id': ids(site).lodging,
    name: 'Menabreva Kite House',
    description: opts.description,
    url: opts.url,
    image: opts.image,
    telephone: business.phone.e164,
    email: business.email,
    address: postalAddress(),
    geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng },
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Parcheggio gratuito', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Cucina attrezzata', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Deposito attrezzatura kitesurf', value: true },
    ],
    parentOrganization: { '@id': ids(site).business },
  };
}

export function breadcrumbNode(site: URL, items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(site, it.path),
    })),
  };
}

export function faqNode(items: FaqItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };
}

export function courseNodes(site: URL, courses: Course[], pagePath: string, locale: Locale, image: (c: Course) => string) {
  return courses.map((c) => ({
    '@type': 'Course',
    '@id': abs(site, `${pagePath}#${c.id}`),
    name: `${c.name} di kitesurf`,
    description: c.description,
    url: abs(site, `${pagePath}#${c.id}`),
    image: image(c),
    inLanguage: locales[locale].inLanguage,
    educationalLevel: c.level,
    provider: { '@id': ids(site).business },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'Onsite',
      location: { '@id': ids(site).business },
      ...(c.isoDuration ? { courseWorkload: c.isoDuration } : {}),
    },
    ...(typeof c.price === 'number'
      ? {
          offers: {
            '@type': 'Offer',
            price: c.price,
            priceCurrency: 'EUR',
            category: 'Paid',
            availability: 'https://schema.org/InStock',
            url: abs(site, `${pagePath}#${c.id}`),
          },
        }
      : {}),
  }));
}

export function graph(...nodes: unknown[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
