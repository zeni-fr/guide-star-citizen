import fs from 'node:fs';
import path from 'node:path';
import type { APIRoute } from 'astro';
import { ALL_GUIDE_PAGES, GUIDE_SECTIONS } from '../data/navigation';
import { canonicalUrl, formatIsoDate } from '../utils/url';

function getDocLastMod(slug: string, fallback: string): string {
  try {
    const filePath = path.resolve('src/content/docs', `${slug}.mdx`);
    if (fs.existsSync(filePath)) return formatIsoDate(fs.statSync(filePath).mtime);
  } catch {}
  return fallback;
}

export const GET: APIRoute = ({ site }) => {
  const buildDate = formatIsoDate(new Date());
  const urls = [
    { loc: canonicalUrl('/', site), lastmod: buildDate, priority: '1.0', changefreq: 'weekly' },
    ...GUIDE_SECTIONS.map((sec) => ({
      loc: canonicalUrl(`/dossiers/${sec.hubSlug}/`, site),
      lastmod: buildDate,
      priority: '0.9',
      changefreq: 'weekly',
    })),
    ...ALL_GUIDE_PAGES.map((p) => ({
      loc: canonicalUrl(`/${p.slug}/`, site),
      lastmod: getDocLastMod(p.slug, buildDate),
      priority: p.section === '01-preparation' || p.section === '02-bases-vol' ? '0.9' : '0.8',
      changefreq: 'weekly',
    })),
    { loc: canonicalUrl('/recherche/', site), lastmod: buildDate, priority: '0.6', changefreq: 'weekly' },
    { loc: canonicalUrl('/mentions-legales/', site), lastmod: buildDate, priority: '0.3', changefreq: 'monthly' },
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
