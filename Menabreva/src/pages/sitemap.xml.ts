import type { APIRoute } from 'astro';
import { sitemapPages, alternates, path } from '../i18n/routes';
import { locales, defaultLocale } from '../i18n/config';

/** sitemap.xml with hreflang alternates (ready for /de/ pages). */
export const GET: APIRoute = ({ site }) => {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = sitemapPages.flatMap(({ key, priority, changefreq }) =>
    alternates(key).map(({ path: p }) => {
      const links = alternates(key)
        .map((a) => `    <xhtml:link rel="alternate" hreflang="${locales[a.locale].hreflang}" href="${new URL(a.path, site)}"/>`)
        .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${new URL(path(key, defaultLocale), site)}"/>`)
        .join('\n');
      return `  <url>\n    <loc>${new URL(p, site)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority.toFixed(1)}</priority>\n${links}\n  </url>`;
    }),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
