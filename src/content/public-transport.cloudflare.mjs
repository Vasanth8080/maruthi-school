// Cloudflare preview only: same-account Worker calls use a service binding.
// Keep the HTTPS URL in the Request so the CMS generates public media URLs.
// Import lazily so the Node prerenderer can load shared selection helpers.
const PUBLIC_READ_PATH = /^\/api\/v1\/(?:articles|notices)(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)?$|^\/api\/v1\/leadership$/;
export async function publicFetch(url, init) {
  const { env } = await import('cloudflare:workers');
  if (url.origin !== env.MARUTHI_CONTENT_API_URL ||
      !PUBLIC_READ_PATH.test(url.pathname) ||
      (init.method ?? 'GET') !== 'GET' ||
      url.searchParams.get('institution') !== 'school') {
    throw new Error('Unexpected Content Desk public request');
  }
  const headers = new Headers(init.headers);
  if (headers.has('Authorization') || headers.has('Cookie')) throw new Error('Public reader cannot send credentials');
  if (!env.CONTENT_DESK) throw new Error('Missing Content Desk service binding');
  return env.CONTENT_DESK.fetch(new Request(url, {...init, method:'GET', headers}));
}
