// Default web transport for the existing Vercel deployment and local fixtures.
export async function publicFetch(url: URL, init: RequestInit): Promise<Response> {
  return fetch(url, init);
}
