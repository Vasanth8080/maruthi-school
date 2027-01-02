import test from 'node:test';
import assert from 'node:assert/strict';
import { refreshContacts } from '../src/content/contact-directory-client.mjs';
const api = 'https://fixture.invalid/api/v1/contacts';
const value = (key='group-general', phone='+919000000001') => ({key, institution:'group',label:'Test contact',channel:'phone',value:phone});
const fixture = items => ({ready:true,version:1,items});
class Element {
  constructor(dataset={}, text='') { this.dataset=dataset; this.text={nodeValue:text}; this.attrs=new Map(); this.hidden=false; }
  setAttribute(k,v) {this.attrs.set(k,v)}
  removeAttribute(k) {this.attrs.delete(k)}
  getAttribute(k) {return this.attrs.get(k)??null}
  hasAttribute(k) {return this.attrs.has(k)}
}
test('runtime refresh: mock endpoint, changed link and WA prefill, withdrawal, then outage', async () => {
  const body = new Element({contactDirectoryUrl:api});
  const link = new Element({contactKey:'group-general',contactMode:'tel',contactFallback:'+91 98438 08104'},'General: +91 98438 08104');
  const wa = new Element({contactKey:'group-general',contactMode:'wa',contactWaText:'Class 11 & Science'});
  const form = new Element({});
  const feedback = new Element();
  const unavailable = new Element();
  const selectors = {
    '[data-contact-key]':[link,wa],
    '[data-contact-group]':[],
    '[data-contact-form]':[form],
    '[data-contact-form-unavailable]':[unavailable],
    '[data-contact-feedback]':[feedback]
  };
  const store = new Map();
  globalThis.localStorage={setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k),getItem:k=>store.get(k)??null};
  globalThis.NodeFilter={SHOW_TEXT:4};
  globalThis.document={body,querySelectorAll:selector=>selector.startsWith('main ')?[link,wa].filter(n=>n.hasAttribute('data-contact-available')):selectors[selector]??[],createTreeWalker: el=>{let i=0; return {nextNode:()=>i++===0?el.text:null}},dispatchEvent:()=>{}};
  let calls=0, payload=fixture([value()]), offline=false;
  globalThis.fetch=async (url, options) => {
    calls++;
    assert.equal(url,api);
    assert.equal(options.credentials,'omit');
    if (offline) throw new Error('outage');
    return {ok:true,json:async()=>payload};
  };
  await refreshContacts();
  assert.equal(calls,0);
  body.setAttribute('data-contact-directory-active','');
  await refreshContacts();
  assert.equal(link.getAttribute('href'),'tel:+919000000001');
  assert.equal(link.text.nodeValue,'General: +91 90000 00001');
  assert.equal(new URL(wa.getAttribute('href')).searchParams.get('text'),'Class 11 & Science');
  assert.equal(form.dataset.whatsapp,'919000000001');
  offline=true; await refreshContacts();
  assert.equal(link.getAttribute('href'),'tel:+919000000001');
  offline=false; payload=fixture([]); await refreshContacts();
  assert.equal(link.hasAttribute('href'),false);
  assert.equal(form.dataset.whatsapp,undefined);
  assert.equal(unavailable.hidden,false);
  offline=true; await refreshContacts();
  assert.equal(link.hasAttribute('href'),false,'withdrawal persists through outage');
  store.clear(); await refreshContacts();
  assert.equal(link.hasAttribute('href'),false,'no cached contact means no static resurrection');
  offline=false; payload=fixture([value()]); await refreshContacts();
  assert.equal(link.getAttribute('href'),'tel:+919000000001');
  localStorage.setItem=()=>{throw new Error('quota')};
  payload=fixture([]); await refreshContacts();
  offline=true; await refreshContacts();
  assert.equal(link.hasAttribute('href'),false,'an old cache cannot reappear when withdrawal cache write fails');
});
