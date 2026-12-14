import { ARTICLES, siteUrl } from '../../lib/site.js';

export const prerender = true;
export const trailingSlash = 'never';

const escapeXml = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');

export function GET() {
  const routes = ['', ...ARTICLES.map(({ slug }) => slug + '/')];
  const entries = ['ja', 'en'].flatMap((lang) =>
    routes.map((route) => {
      const loc = escapeXml(siteUrl(route, lang));
      const jaHref = escapeXml(siteUrl(route, 'ja'));
      const enHref = escapeXml(siteUrl(route, 'en'));
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        `    <xhtml:link rel="alternate" hreflang="ja" href="${jaHref}" />`,
        `    <xhtml:link rel="alternate" hreflang="en" href="${enHref}" />`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${jaHref}" />`,
        '  </url>'
      ].join('\n');
    })
  );

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    ''
  ].join('\n');

  return new Response(xml, {
    headers: { 'content-type': 'application/xml; charset=utf-8' }
  });
}
