import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { ALL_GUIDE_PAGES, GUIDE_SECTIONS } from '../data/navigation';
import { GLOSSARY_ENTRIES, GLOSSARY_CATEGORIES } from '../data/glossaryTerms';
import { withBase } from '../utils/url';
import { normalizeSearchQuery } from '../utils/search';

function normalizeSearchText(str: string): string {
  return normalizeSearchQuery(str);
}

function stripMdxToPlain(raw: string): string {
  return raw
    .replace(/^import\s+.*$/gm, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[`*_#>\[\]()|{}"]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractH2Headings(raw: string): string[] {
  return [...raw.matchAll(/^##\s+(.+)$/gm)].map((m) => m[1].trim());
}

function compactSearchTokens(normalized: string): string {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const tok of normalized.split(/\s+/)) {
    if (tok.length < 2) continue;
    if (!seen.has(tok)) {
      seen.add(tok);
      out.push(tok);
    }
  }
  return out.join(' ');
}

export const GET: APIRoute = async () => {
  const docs = await getCollection('docs');
  const docMap = new Map(docs.map((d) => [d.id, d]));
  const sectionMap = new Map(GUIDE_SECTIONS.map((s) => [s.id, s]));
  const catMap = new Map(GLOSSARY_CATEGORIES.map((c) => [c.id, c.label]));

  const pages = ALL_GUIDE_PAGES.map((meta) => {
    const doc = docMap.get(meta.slug);
    const sec = sectionMap.get(meta.section);
    const rawBody = doc?.body ?? '';
    const headings = extractH2Headings(rawBody);
    const description = doc?.data.description ?? '';
    const tldrText = doc?.data.tldr
      ? `${doc.data.tldr.goal} ${doc.data.tldr.keyAction} ${doc.data.tldr.avoid}`
      : '';
    const plainBody = stripMdxToPlain(rawBody);

    return {
      kind: 'page',
      title: meta.title,
      section: sec ? sec.shortTitle : meta.section,
      difficulty: doc?.data.difficulty ?? '',
      description,
      href: withBase(`/${meta.slug}/`),
      headings,
      searchTitle: normalizeSearchText(`${meta.title} ${sec?.title ?? ''} ${meta.slug}`),
      searchBody: compactSearchTokens(
        normalizeSearchText(`${description} ${tldrText} ${headings.join(' ')} ${plainBody}`)
      ),
    };
  });

  const glossary = GLOSSARY_ENTRIES.map((entry) => ({
    kind: 'glossary',
    title: entry.term,
    aka: entry.aka ?? '',
    section: catMap.get(entry.category) ?? 'Dictionnaire',
    description: entry.definition,
    href: entry.link
      ? withBase(entry.link.href)
      : withBase(`/outils/dictionnaire-star-citizen/?q=${encodeURIComponent(entry.term)}`),
    dictHref: withBase(`/outils/dictionnaire-star-citizen/?q=${encodeURIComponent(entry.term)}`),
    searchTitle: normalizeSearchText(`${entry.term} ${entry.aka ?? ''}`),
    searchBody: compactSearchTokens(
      normalizeSearchText(`${entry.definition} ${catMap.get(entry.category) ?? ''}`)
    ),
  }));

  return new Response(JSON.stringify({ pages, glossary }), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
