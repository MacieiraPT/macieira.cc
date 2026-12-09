import type { RequestHandler } from '@sveltejs/kit';
import { getCaseStudyProjects } from '#lib/data/projects.ts';
import { NOTES } from '#lib/data/writing.ts';
import { SITE } from '#lib/data/site.ts';

export const prerender = true;

const ORIGIN = SITE.origin;
const LASTMOD = new Date().toISOString().slice(0, 10);

const BASE_PATHS = [
  '/',
  '/work',
  '/writing',
  '/cv',
  ...getCaseStudyProjects().map((p) => `/work/${p.slug}`),
  ...NOTES.map((n) => `/writing/${n.slug}`),
];

function buildUrlBlock(enPath: string): string {
  const enUrl = `${ORIGIN}${enPath}`;
  const ptUrl = enPath === '/' ? `${ORIGIN}/pt` : `${ORIGIN}/pt${enPath}`;

  const alternates = [
    `    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}"/>`,
    `    <xhtml:link rel="alternate" hreflang="pt-PT" href="${ptUrl}"/>`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}"/>`,
  ].join('\n');

  return [
    `  <url>\n    <loc>${enUrl}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n${alternates}\n  </url>`,
    `  <url>\n    <loc>${ptUrl}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n${alternates}\n  </url>`,
  ].join('\n');
}

export const GET: RequestHandler = () => {
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...BASE_PATHS.map(buildUrlBlock),
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
