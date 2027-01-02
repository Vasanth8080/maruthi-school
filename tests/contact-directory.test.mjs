import test from 'node:test';
import assert from 'node:assert/strict';
import { parseContacts, contactDestination, displayContact, readCachedContacts, CACHE_TTL } from '../src/content/contact-directory-model.mjs';
const row = {key:'group-general',institution:'group',channel:'phone',label:'General',value:'+919000000001'};
const payload = items => ({version:1,ready:true,items});
test('authoritative snapshot accepts only ready version 1, including empty withdrawals', () => {
  assert.equal(parseContacts(payload([row])).get(row.key).value,row.value);
  assert.equal(parseContacts(payload([])).size,0);
  assert.throws(()=>parseContacts({...payload([row]),ready:false}));
  assert.throws(()=>parseContacts({...payload([row]),version:2}));
});
test('reject duplicate, cross-institute, unknown keys and unsafe values', () => {
  for (const value of [null, 'javascript:alert(1)', '+911', '+91 9000000001']) assert.throws(()=>parseContacts(payload([{...row,value}])));
  assert.throws(()=>parseContacts(payload([row,row])));
  assert.throws(()=>parseContacts(payload([{...row,institution:'school'}])));
  assert.throws(()=>parseContacts(payload([{...row,key:'__proto__'}])));
  assert.throws(()=>parseContacts(payload([{key:'school-email',institution:'school',channel:'email',label:'Office',value:'a@example.org?bcc=bad'}])));
});
test('validated phone/email formatting and WhatsApp query preservation', () => {
  assert.equal(displayContact(row.value,'phone'),'+91 90000 00001');
  assert.equal(contactDestination('tel',row.value),'tel:'+row.value);
  assert.equal(contactDestination('email','office@example.org'),'mailto:office@example.org');
  assert.equal(contactDestination('email','javascript:alert(1)'),undefined);
  assert.equal(contactDestination('email','x?bcc=bad@example.org'),undefined);
  const wa = new URL(contactDestination('wa',row.value,'hello & Class 11'));
  assert.equal(wa.pathname,'/919000000001');
  assert.equal(wa.searchParams.get('text'),'hello & Class 11');
});
test('cache preserves latest valid response including withdrawal; age or malformed data fails closed', () => {
  const now=123456789;
  assert.equal(readCachedContacts(JSON.stringify({savedAt:now,payload:payload([])}),now).size,0);
  assert.equal(readCachedContacts(JSON.stringify({savedAt:now,payload:payload([row])}),now).get(row.key).value,row.value);
  assert.throws(()=>readCachedContacts(JSON.stringify({savedAt:now,payload:payload([row])}),now+CACHE_TTL+1));
  assert.throws(()=>readCachedContacts(JSON.stringify({savedAt:now,payload:{...payload([row]),ready:false}}),now));
});
