import type { APIRoute } from 'astro';
import { INDEXABLE } from '../data/site';

/** robots.txt: blocks every crawler until INDEXABLE is true, then points to the sitemap. */
export const GET: APIRoute = ({ site }) => {
  const body = INDEXABLE
    ? `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
