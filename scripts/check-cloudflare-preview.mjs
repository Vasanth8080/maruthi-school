/** Read-only checks against the isolated Worker. No sign-in or CMS writes. */
import assert from 'node:assert/strict';

const preview = process.env.SCHOOL_PREVIEW_ORIGIN ?? 'https://maruthi-school-preview.maruthi-content-worker.workers.dev';
const cms = 'https://maruthi-content-desk-staging.maruthi-content-worker.workers.dev';
const get = async (path,status=200) => {
  const response = await fetch(new URL(path, preview), {redirect:'manual',signal:AbortSignal.timeout(15000)});
  assert.equal(response.status,status,path);
  assert.match(response.headers.get('X-Robots-Tag') ?? '', /noindex/i, path);
  return {response,html:await response.text()};
};
const listing = async endpoint => {
  const url = new URL('/api/v1/'+endpoint,cms);
  url.searchParams.set('institution','school');
  if (endpoint !== 'leadership') url.searchParams.set('includeShared','1');
  url.searchParams.set('limit','100');
  url.searchParams.set('offset','0');
  const r = await fetch(url, {signal:AbortSignal.timeout(15000)});
  assert.equal(r.status,200,endpoint);
  const body = await r.json();
  assert.ok(Array.isArray(body.items),endpoint);
  return body;
};
const [news,notice,people] = await Promise.all(['articles','notices','leadership'].map(listing));
const home=await get('/');
assert.match(home.html,/Maruthi Matriculation/i);
for (const path of ['/about/','/activities-sports/','/admissions/','/facilities/']) await get(path);
const newsPage=await get('/news/'), noticePage=await get('/notices/');
assert.match(newsPage.response.headers.get('Cache-Control')??'',/no-store/);
assert.match(noticePage.response.headers.get('Cache-Control')??'',/no-store/);
if (!news.total) assert.match(newsPage.html,/School news and event photos will appear here as they are published/);
else for (const article of news.items) assert.ok(newsPage.html.includes('/news/'+article.slug+'/'),article.slug);
if (!notice.total) assert.match(noticePage.html,/Current notices and circulars will appear here as they are published/);
else for (const item of notice.items) assert.ok(noticePage.html.includes('/notices/'+item.slug+'/'),item.slug);
await get('/news/this-is-not-a-published-story-01/',404);
await get('/notices/this-is-not-a-published-notice-01/',404);
const robots=await get('/robots.txt');
assert.match(robots.html,/Disallow: \/$/m);
await get('/sitemap-content.xml');
await get('/favicon.ico');
const legacy=await get('/school/admissions/',308);
assert.equal(new URL(legacy.response.headers.get('Location')).origin,new URL(preview).origin);
assert.equal(new URL(legacy.response.headers.get('Location')).pathname,'/admissions/');
console.log(JSON.stringify({preview,articleTotal:news.total,noticeTotal:notice.total,leadershipTotal:people.total,status:'Read-only smoke checks passed'},null,2));
