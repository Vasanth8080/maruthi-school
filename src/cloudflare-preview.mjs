// Isolated preview entrypoint; never used by the existing Vercel deployment.
import { handle } from '@astrojs/cloudflare/handler';
import vercel from '../vercel.json';

const noindex = 'noindex, nofollow, noarchive';
const redirects = new Map(vercel.redirects.map(({source, destination}) => [source, destination]));

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/robots.txt') {
      return new Response('User-agent: *\nDisallow: /\n', {
        headers: {'content-type': 'text/plain; charset=utf-8', 'X-Robots-Tag': noindex},
      });
    }

    // Preserve the existing legacy-route behavior, without any production domain redirect.
    const destination = redirects.get(url.pathname);
    if (destination) {
      const target = new URL(destination, url);
      target.search = url.search;
      return new Response(null, {status: 308, headers: {Location: target.href, 'X-Robots-Tag': noindex}});
    }

    const response = await handle(request, env, ctx);
    const headers = new Headers(response.headers);
    headers.set('X-Robots-Tag', noindex);
    return new Response(response.body, {status: response.status, statusText: response.statusText, headers});
  },
};
