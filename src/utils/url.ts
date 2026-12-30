import { LEGACY_SLUG_MAP, LEGACY_SLUG_REDIRECTS } from '../data/navigation';

export { LEGACY_SLUG_MAP, LEGACY_SLUG_REDIRECTS };

const RAW_BASE = import.meta.env.BASE_URL || '/';
const NORMALIZED_BASE = RAW_BASE.endsWith('/') ? RAW_BASE.slice(0, -1) : RAW_BASE;

/**
 * Prefixes root-relative paths with Astro's BASE_URL (safe for both `/` and `/guide-star-citizen`).
 */
export function withBase(input?: string): string {
  if (!input) return '';
  if (
    input.startsWith('http://') ||
    input.startsWith('https://') ||
    input.startsWith('mailto:') ||
    input.startsWith('#') ||
    input.startsWith('data:')
  ) {
    return input;
  }
  if (!input.startsWith('/')) return input;
  if (!NORMALIZED_BASE) return input;
  if (input === NORMALIZED_BASE || input.startsWith(`${NORMALIZED_BASE}/`)) {
    return input;
  }
  return `${NORMALIZED_BASE}${input}`;
}

/**
 * Pads step/item indexes cleanly: 1 -> "01", 10 -> "10".
 */
export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/**
 * Computes realistic reading time in French from MDX source text (~190 wpm for technical visual guides).
 */
export function computeReadingTime(rawBody: string, fallback?: string): string {
  if (fallback && !/^\d+\s*min/i.test(fallback.trim())) {
    return fallback;
  }
  const plain = rawBody
    .replace(/^import\s+.*$/gm, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[`*_#>\[\]()|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const words = plain ? plain.split(' ').length : 0;
  const visualCardCount = (rawBody.match(/<VisualCard\b/g) || []).length;
  const minutes = Math.max(2, Math.round(words / 185 + visualCardCount * 0.2));
  return `${minutes} min`;
}

export const SITE_ORIGIN = 'https://zeni-fr.github.io';
export const REPO_URL = 'https://github.com/zeni-fr/guide-star-citizen';
export const REPO_ISSUES_URL = `${REPO_URL}/issues/new`;
export const CONTACT_EMAIL = 'contact@compagnon-starcitizen.fr';
export const SITE_VERIFIED_LABEL = 'Alpha 5.0 LIVE';

export function contactMailto(subject?: string): string {
  if (!subject) return `mailto:${CONTACT_EMAIL}`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}

export function canonicalUrl(pathname: string, astroSite?: URL): string {
  const origin = astroSite ? astroSite.origin : SITE_ORIGIN;
  const fullPath = withBase(pathname.startsWith('/') ? pathname : `/${pathname}`);
  return new URL(fullPath, origin).toString();
}

export function formatIsoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function formatFrDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  if (!y || !m || !d) return iso;
  return `${d}/${m}/${y}`;
}

export const GLOBAL_VERIFIED_ISO = formatIsoDate(new Date());
export const GLOBAL_VERIFIED_DATE = formatFrDate(GLOBAL_VERIFIED_ISO);

const g = globalThis as typeof globalThis & { __SC_SEARCH_HASH?: string };
export const SEARCH_INDEX_HASH: string = (g.__SC_SEARCH_HASH ??= Date.now().toString(36));
export const SEARCH_INDEX_URL = `${withBase('/search-index.json')}?v=${SEARCH_INDEX_HASH}`;

export function buildSeoTitle(title: string, isHome = false, seoTitle?: string): string {
  if (isHome) return title;
  if (seoTitle && seoTitle.trim()) {
    const clean = seoTitle.trim();
    if (/\|\s*Compagnon SC$/i.test(clean)) return clean;
    const candidate = `${clean} | Compagnon SC`;
    return candidate.length <= 76 ? candidate : clean;
  }

  const baseTitle = title.trim();
  const suffixGuideAlpha = ' — Guide Alpha 5.0 | Compagnon SC';

  if (/star\s*citizen/i.test(baseTitle)) {
    const suffixAlpha = ' — Alpha 5.0 | Compagnon SC';
    if ((baseTitle + suffixGuideAlpha).length <= 76) {
      return `${baseTitle}${suffixGuideAlpha}`;
    }
    if ((baseTitle + suffixAlpha).length <= 76) {
      return `${baseTitle}${suffixAlpha}`;
    }
    const maxLen = Math.max(1, 76 - suffixAlpha.length - 1);
    const trimmed = baseTitle.slice(0, maxLen).trimEnd();
    return `${trimmed}…${suffixAlpha}`;
  }

  const suffixFull = ' — Guide Star Citizen 5.0 | Compagnon SC';
  if ((baseTitle + suffixFull).length <= 72) {
    return `${baseTitle}${suffixFull}`;
  }

  const suffixSc = ' — Star Citizen 5.0 | Compagnon SC';
  if ((baseTitle + suffixSc).length <= 76) {
    return `${baseTitle}${suffixSc}`;
  }

  if ((baseTitle + suffixGuideAlpha).length <= 80) {
    return `${baseTitle}${suffixGuideAlpha}`;
  }

  const maxLen = Math.max(1, 76 - suffixSc.length - 1);
  const trimmed = baseTitle.slice(0, maxLen).trimEnd();
  return `${trimmed}…${suffixSc}`;
}
