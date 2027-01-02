import test from 'node:test';
import assert from 'node:assert/strict';
import { parseContacts, resolveContact, contactDestination, displayContact, readCachedContacts, CACHE_TTL } from '../src/content/contact-directory-model.mjs';
const row = {key:'group-general',institution:'group',channel:'phone',label:'General',value:'+919000000001'};
const payload = (items, retiredKeys=[]) => ({version:1,ready:true,items,retiredKeys});
test('authoritative snapshot accepts only ready version 1, including empty withdrawals', () => {
  assert.equal(parseContacts(payload([row])).items.get(row.key).value,row.value);
  assert.equal(parseContacts(payload([])).items.size,0);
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
  assert.equal(readCachedContacts(JSON.stringify({savedAt:now,payload:payload([])}),now).items.size,0);
  assert.equal(readCachedContacts(JSON.stringify({savedAt:now,payload:payload([row])}),now).items.get(row.key).value,row.value);
  assert.throws(()=>readCachedContacts(JSON.stringify({savedAt:now,payload:payload([row])}),now+CACHE_TTL+1));
  assert.throws(()=>readCachedContacts(JSON.stringify({savedAt:now,payload:{...payload([row]),ready:false}}),now));
});

test('school admissions and WhatsApp overrides inherit only before first publication', () => {
  const sharedAdmissions={...row,key:'group-admissions',value:'+919000000002'};
  const schoolAdmissions={...row,key:'school-admissions',institution:'school',value:'+919000000003'};
  const dedicatedWhatsApp={...row,key:'group-whatsapp',value:'+919000000004'};
  let snapshot=parseContacts(payload([row,sharedAdmissions]));
  assert.equal(resolveContact(snapshot,'school-admissions').value, sharedAdmissions.value);
  assert.equal(resolveContact(snapshot,'group-whatsapp').value, row.value);
  snapshot=parseContacts(payload([row,sharedAdmissions,schoolAdmissions,dedicatedWhatsApp]));
  assert.equal(resolveContact(snapshot,'school-admissions').value,schoolAdmissions.value);
  assert.equal(resolveContact(snapshot,'group-whatsapp').value,dedicatedWhatsApp.value);
  snapshot=parseContacts(payload([row,sharedAdmissions],['school-admissions','group-whatsapp']));
  assert.equal(resolveContact(snapshot,'school-admissions'),undefined);
  assert.equal(resolveContact(snapshot,'group-whatsapp'),undefined);
  assert.equal(resolveContact(snapshot,'group-admissions').value,sharedAdmissions.value);
  assert.throws(()=>parseContacts(payload([schoolAdmissions],['school-admissions'])));
  assert.throws(()=>parseContacts(payload([],['__proto__'])));
  assert.throws(()=>parseContacts(payload([],['school-admissions','school-admissions'])));
  assert.throws(()=>parseContacts({...payload([]),retiredKeys:undefined}));
});
