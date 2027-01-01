/** Local-only integration test using synthetic content. No secrets or live accounts. */
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';
import { mkdir } from 'node:fs/promises';
import { once } from 'node:events';
import { setTimeout as sleep } from 'node:timers/promises';
let state = 'published';
let revision = 1;
let requests = 0;
let origin;
const stamp = '2026-12-01T09:00:00.000Z';
const base = () => ({ id:'school-test', slug:'fixture-event', state:'published', verification:'VERIFIED', institution:'school',
  kind:'announcement', title:revision === 1 ? 'Synthetic School notice' : 'Updated School notice',
  summary:'Sample summary', body:['Synthetic details. <script>alert("not executable")</script>'],
  publishedAt:stamp, updatedAt:stamp, eventDate:'2026-12-01', sources:[],
  images:[{src:`${origin}/api/v1/media/fixture-photo`,alt:'Synthetic image'}], reviewNote:'PRIVATE_EVIDENCE_SENTINEL' });
const head = () => ({id:'head-fixture',institution:'school',role:'Principal',name:revision === 1 ? 'Synthetic Principal' : 'New Synthetic Principal',state:'published',verification:'VERIFIED',message:['Synthetic principal message.']});
const circular = () => ({ id:'circular-fixture',institution:'school',slug:'fixture-circular',kind:'circular',title:'Synthetic circular',summary:'A school circular',body:['Synthetic PDF notice'],publishedAt:stamp,updatedAt:stamp,state:'published',verification:'VERIFIED',attachments:[{src:`${origin}/api/v1/media/fixture-pdf`,name:'Notice PDF',mimeType:'application/pdf'}]});
const sharedEvent = () => ({...base(),id:'shared-event',slug:'shared-event',institution:'group',distribution:'shared',title:'Shared event across all websites'});
const sharedNotice = () => ({...circular(),id:'shared-notice',slug:'shared-notice',institution:'group',distribution:'shared',title:'Shared notice across all websites'});
const fixture = createServer((req,res) => {
  requests += 1;
  const url = new URL(req.url,origin);
  assert.equal(req.headers.authorization, undefined, 'public reader must not send credentials');
  const send = (status,value) => { res.writeHead(status,{'Content-Type':'application/json'}); res.end(JSON.stringify(value)); };
  if (url.pathname.startsWith('/api/v1/media/')) { res.writeHead(200,{'Content-Type':'image/svg+xml'});return res.end('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240"><rect width="400" height="240" fill="#dce7f2"/></svg>'); }
  if (state === 'outage' || state === 'auth') return send(state === 'auth' ? 401 : 503, { error:'synthetic' });
  if (url.pathname.endsWith('/foreign')) return send(200,{item:{...base(),slug:'foreign',institution:'polytechnic'}});
  if (url.pathname.endsWith('/draft')) return send(200,{item:{...base(),slug:'draft',state:'draft'}});
  if (url.pathname.endsWith('/shared-event')) return state==='withdrawn'?send(404,{}):send(200,{item:sharedEvent()});
  if (url.pathname.endsWith('/shared-notice')) return state==='withdrawn'?send(404,{}):send(200,{item:sharedNotice()});
  if (url.pathname.endsWith('/group-only')) return send(200,{item:{...sharedEvent(),slug:'group-only',distribution:'single'}});
  if (url.pathname.endsWith('/fixture-event')) return state === 'withdrawn' ? send(404,{error:'not found'}) : send(200,{item:base()});
  if (url.pathname.endsWith('/fixture-circular')) return state === 'withdrawn' ? send(404,{error:'not found'}) : send(200,{item:circular()});
  assert.equal(url.searchParams.get('institution'),'school');
  const items = state === 'withdrawn' ? [] : url.pathname.endsWith('articles') ? [state === 'mixed' ? {...base(),institution:'polytechnic'} : base(),...(url.searchParams.get('includeShared')==='1'?[sharedEvent()]:[])] : url.pathname.endsWith('leadership') ? [head()] : [circular(),...(url.searchParams.get('includeShared')==='1'?[sharedNotice()]:[])];
  return send(200,{items,total:items.length,offset:Number(url.searchParams.get('offset')),limit:Number(url.searchParams.get('limit'))});
});
fixture.listen(0,'127.0.0.1');
await once(fixture,'listening');
origin = `http://127.0.0.1:${fixture.address().port}`;
const port = Number(process.env.SCHOOL_READER_TEST_PORT ?? 4591);
const siteOrigin = `http://127.0.0.1:${port}`;
const env = {...process.env}; delete env.MARUTHI_CONTENT_API_URL;
let app;
let log = '';
const start = async (connected) => {
  app = spawn(process.execPath, ['node_modules/astro/bin/astro.mjs','dev','--ignore-lock','--host','127.0.0.1','--port', String(port)],{
    env: {...env, ...(connected ? {MARUTHI_CONTENT_API_URL:origin} : {})}, stdio:['ignore','pipe','pipe'],
  });
  app.stdout.on('data',chunk => {log += chunk});
  app.stderr.on('data',chunk => {log += chunk});
  for(let i=0;i<160;i++) {
    if(app.exitCode !== null) throw new Error(log);
    try { const r=await fetch(siteOrigin+'/',{signal:AbortSignal.timeout(3000)}); if(r.ok)return; } catch {}
    await sleep(500);
  }
  throw new Error('Astro fixture did not start: '+log);
};
const stop=async()=> { if(app && app.exitCode === null) { app.kill(); await once(app,'exit'); } };
const get=async(path, status=200) => {
  const res=await fetch(siteOrigin+path,{redirect:'manual'});
  assert.equal(res.status,status,path);
  const html=await res.text();
  return {html, headers:res.headers};
};
const contains = (html, text) => assert.ok(html.includes(text), `missing ${text}`);
const missing = (html, text) => assert.ok(!html.includes(text), `unexpected ${text}`);
let passes=0;
async function browserChecks() {
  const directory = process.env.SCHOOL_READER_BROWSER_MODULES;
  if (!directory) return;
  const { chromium } = await import(pathToFileURL(join(directory,'playwright/index.mjs')).href);
  const browser = await chromium.launch({ executablePath: process.env.SCHOOL_READER_CHROMIUM ?? '/tmp/chromium', args:['--no-sandbox','--disable-dev-shm-usage'] });
  let count = 0;
  const output = process.env.SCHOOL_READER_SCREENSHOTS;
  if (output) await mkdir(output, { recursive:true });
  try {
    for (const width of [390,1440]) {
      const page = await browser.newPage({viewport:{width,height:width===390?844:900}});
      const errors = [];
      page.on('pageerror',error=>errors.push(String(error)));
      for (const path of ['/','/about/','/activities-sports/','/news/','/news/fixture-event/','/notices/','/notices/fixture-circular/']) {
        const r = await page.goto(siteOrigin+path,{waitUntil:'domcontentloaded'});
        assert.equal(r.status(),200,path);
        assert.equal(await page.locator('html').getAttribute('lang'),'en-IN');
        assert.equal(await page.locator('#main h1').count(),1);
        const overflow = await page.evaluate(()=>document.documentElement.scrollWidth > innerWidth + 1);
        assert.equal(overflow,false,path+' horizontal overflow at '+width);
        await page.addScriptTag({path:join(directory,'axe-core/axe.min.js')});
        const result = await page.evaluate(async()=>window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}}));
        assert.deepEqual(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),[],path+' accessibility at '+width);
        if (output && ['/','/news/','/news/fixture-event/','/notices/fixture-circular/'].includes(path)) {
          await page.screenshot({path:join(output,`school-${width}-${path.replaceAll('/','-')||'home'}.png`), animations:'disabled'});
        }
        count++;
      }
      assert.deepEqual(errors,[],width+' page errors');
      await page.close();
    }
    console.log(`PASS ${count} actual browser page/viewport tests, no page errors, overflow or axe violations`);
  } finally { await browser.close(); }
}
try {
  await start(false);
  contains((await get('/')).html,'Mrs. M. Suganthi'); contains((await get('/about/')).html,'Mrs. M. Suganthi');
  contains((await get('/activities-sports/')).html,'Room to play');
  missing((await get('/news/')).html,'Synthetic School notice');
  await get('/news/fixture-event/',404);
  assert.equal(requests,0); passes++;
  await stop(); await start(true);
  for (const path of ['/','/activities-sports/','/news/']) contains((await get(path)).html,'Synthetic School notice');
  for (const path of ['/','/about/']) { const html=(await get(path)).html; contains(html,'Synthetic Principal'); missing(html,'Mrs. M. Suganthi'); }
  let article = await get('/news/fixture-event/');
  contains(article.html,'Synthetic details'); missing(article.html,'<script>alert("not executable")</script>'); missing(article.html,'PRIVATE_EVIDENCE_SENTINEL');
  contains(article.html,'https://maruthischool.org/news/fixture-event/'); assert.equal(article.headers.get('cache-control'),'no-store');
  contains((await get('/notices/')).html,'Synthetic circular');
  contains((await get('/notices/fixture-circular/')).html,'Notice PDF');
  contains((await get('/sitemap-content.xml')).html,'/news/fixture-event/');
  contains((await get('/sitemap-content.xml')).html,'/notices/fixture-circular/');
  contains((await get('/news/')).html,'Shared event across all websites');contains((await get('/notices/')).html,'Shared notice across all websites');contains((await get('/news/shared-event/')).html,'https://maruthiinstitutions.org/news/shared-event/');contains((await get('/notices/shared-notice/')).html,'https://maruthiinstitutions.org/notices/shared-notice/');missing((await get('/sitemap-content.xml')).html,'shared-event');await get('/news/group-only/',404);passes++;
  await browserChecks();
  revision=2;
  contains((await get('/news/fixture-event/')).html,'Updated School notice');
  contains((await get('/')).html,'New Synthetic Principal'); passes++;
  await get('/news/foreign/',404); missing((await get('/news/draft/',503)).html,'Synthetic School notice'); passes++;
  state='withdrawn';await get('/news/shared-event/',404);await get('/notices/shared-notice/',404);
  for (const path of ['/','/about/','/activities-sports/','/news/','/notices/']) { const html=(await get(path)).html; missing(html,'Updated School notice'); missing(html,'Mrs. M. Suganthi'); }
  await get('/news/fixture-event/',404); await get('/notices/fixture-circular/',404);
  missing((await get('/sitemap-content.xml')).html,'fixture-event'); passes++;
  for (const fail of ['outage','auth']) {
    state=fail; await get('/'); await get('/about/'); await get('/activities-sports/');
    const unavailable=await get('/news/',503); assert.equal(unavailable.headers.get('x-robots-tag'),'noindex');
    missing(unavailable.html,'Updated School notice');
    await get('/news/fixture-event/',503); await get('/notices/',503); await get('/sitemap-content.xml',503);
    passes++;
  }
  state='mixed'; missing((await get('/news/',503)).html,'Updated School notice'); passes++;
  console.log(`PASS ${passes} School reader scenarios (no env, publication, revision, foreign/draft, withdrawal, outage, auth, mixed-institution), ${requests} synthetic API requests`);
} finally { await stop(); fixture.close(); }
