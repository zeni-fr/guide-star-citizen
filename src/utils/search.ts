export interface SearchPageItem {
  kind: 'page';
  title: string;
  section: string;
  difficulty: string;
  description: string;
  href: string;
  headings: string[];
  searchTitle: string;
  searchBody: string;
}

export interface SearchGlossaryItem {
  kind: 'glossary';
  title: string;
  aka: string;
  section: string;
  description: string;
  href: string;
  dictHref: string;
  searchTitle: string;
  searchBody: string;
}

export interface SearchPayload {
  pages: SearchPageItem[];
  glossary: SearchGlossaryItem[];
}

export type SearchKindFilter = 'all' | 'page' | 'glossary';

export interface SearchOptions {
  kind?: SearchKindFilter;
  pageLimit?: number;
  glossaryLimit?: number;
}

export interface SearchOutput {
  pages: SearchPageItem[];
  totalPages: number;
  glossary: SearchGlossaryItem[];
  totalGlossary: number;
  isPagesTruncated: boolean;
  isGlossaryTruncated: boolean;
}

export function normalizeSearchQuery(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
    .replace(/quantanium/g, 'quantainium');
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function applyLimit<T>(items: T[], limit?: number): T[] {
  if (limit === undefined || !Number.isFinite(limit)) return items;
  if (limit <= 0) return [];
  return items.slice(0, limit);
}

export function runSearch(
  data: SearchPayload,
  queryRaw: string,
  opts: SearchOptions = {}
): SearchOutput {
  const kind: SearchKindFilter = opts.kind ?? 'all';
  const q = normalizeSearchQuery(queryRaw);

  const includePages = kind !== 'glossary';
  const includeGlossary = kind !== 'page';

  let matchedPages: SearchPageItem[] = [];
  let matchedGlossary: SearchGlossaryItem[] = [];

  if (!q) {
    matchedPages = includePages ? data.pages : [];
    matchedGlossary = includeGlossary ? data.glossary : [];
  } else {
    const tokens = q.split(/\s+/).filter(Boolean);
    const matchesAll = (hay: string) => tokens.every((t) => hay.includes(t));

    if (includePages) {
      matchedPages = data.pages
        .map((p) => {
          const titleHit = matchesAll(p.searchTitle);
          const combined = `${p.searchTitle} ${p.searchBody}`;
          if (!titleHit && !matchesAll(combined)) return null;
          let score = 0;
          if (p.searchTitle.includes(q)) score += 100;
          else if (titleHit) score += 60;
          if (p.headings.some((h) => normalizeSearchQuery(h).includes(q))) score += 35;
          if (normalizeSearchQuery(p.description).includes(q)) score += 25;
          if (p.searchBody.includes(q)) score += 15;
          return { item: p, score };
        })
        .filter((x): x is { item: SearchPageItem; score: number } => Boolean(x))
        .sort((a, b) => b.score - a.score)
        .map((x) => x.item);
    }

    if (includeGlossary) {
      matchedGlossary = data.glossary
        .map((g) => {
          const titleHit = matchesAll(g.searchTitle);
          const combined = `${g.searchTitle} ${g.searchBody}`;
          if (!titleHit && !matchesAll(combined)) return null;
          let score = 0;
          if (g.searchTitle === q) score += 120;
          else if (g.searchTitle.includes(q)) score += 90;
          else if (titleHit) score += 55;
          if (g.searchBody.includes(q)) score += 20;
          return { item: g, score };
        })
        .filter((x): x is { item: SearchGlossaryItem; score: number } => Boolean(x))
        .sort((a, b) => b.score - a.score)
        .map((x) => x.item);
    }
  }

  const totalPages = matchedPages.length;
  const totalGlossary = matchedGlossary.length;
  const pages = applyLimit(matchedPages, opts.pageLimit);
  const glossary = applyLimit(matchedGlossary, opts.glossaryLimit);

  return {
    pages,
    totalPages,
    glossary,
    totalGlossary,
    isPagesTruncated: pages.length < totalPages,
    isGlossaryTruncated: glossary.length < totalGlossary,
  };
}
