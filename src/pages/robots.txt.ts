import type { APIRoute } from 'astro';
import { canonicalUrl, withBase } from '../utils/url';

export const GET: APIRoute = ({ site }) => {
  const body = `User-agent: *
Allow: /
Disallow: ${withBase('/test-da/')}

Sitemap: ${canonicalUrl('/sitemap.xml', site)}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
