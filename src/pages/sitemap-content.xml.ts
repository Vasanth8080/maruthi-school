import type { APIRoute } from 'astro';
import { publicArticles, publicNotices } from '../content/public-repository';
import { site } from '../data/site';
export const prerender = false;
const xml = (value: string) => value.replace(/[<>&'"\u0000-\u001f]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', "'":'&apos;', '"':'&quot;' }[c] ?? ''));
export const GET: APIRoute = async ({ site: canonical }) => {
  const [articles, notices] = await Promise.all([publicArticles(), publicNotices()]);
  const headers = new Headers({ 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'no-store' });
  if (articles.unavailable || notices.unavailable) {
    headers.set('Retry-After','60');
    return new Response('Content sitemap temporarily unavailable', { status:503, headers });
  }
  const entries: { path: string; lastmod?: string }[] = [];
  if (articles.items.length) entries.push({ path: '/news/' });
  if (notices.items.length) entries.push({ path: '/notices/' });
  for (const item of articles.items.filter(i=>i.distribution!=='shared')) entries.push({ path: `/news/${item.slug}/`, lastmod: item.updatedAt });
  for (const item of notices.items.filter(i=>i.distribution!=='shared')) entries.push({ path: `/notices/${item.slug}/`, lastmod: item.updatedAt });
  const body = entries.map(({path,lastmod}) => `<url><loc>${xml(new URL(path, canonical ?? site.url).href)}</loc>${lastmod ? `<lastmod>${xml(lastmod)}</lastmod>` : ''}</url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`, { headers });
};
