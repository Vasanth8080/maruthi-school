/** Runtime only: no credentials or HTML injection. A successful empty response replaces the cache. */
import { parseContacts, readCachedContacts, contactDestination, displayContact, resolveContact, emptyContacts } from './contact-directory-model.mjs';

function applyContacts(snapshot) {
  for (const node of document.querySelectorAll('[data-contact-key]')) {
    const row = resolveContact(snapshot, node.dataset.contactKey);
    const mode = node.dataset.contactMode;
    if (!row) { node.removeAttribute('href'); node.removeAttribute('data-contact-available'); continue; }
    if (mode !== 'text') {
      const next = contactDestination(mode, row.value, node.dataset.contactWaText);
      if (!next) { node.removeAttribute('href'); node.removeAttribute('data-contact-available'); continue; }
      node.setAttribute('href', next);
    }
    const fallback = node.dataset.contactFallback;
    if (fallback) {
      const replacement = displayContact(row.value, row.channel);
      // Replace only a known static value; keep the surrounding accessible label/icons.
      const tree = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
      for (let text = tree.nextNode(); text; text = tree.nextNode()) {
        if (text.nodeValue?.includes(fallback)) text.nodeValue = text.nodeValue.split(fallback).join(replacement);
      }
      const label = node.getAttribute('aria-label');
      if (label?.includes(fallback)) node.setAttribute('aria-label', label.split(fallback).join(replacement));
      node.dataset.contactFallback = replacement;
    }
    if (node.hasAttribute('data-contact-only-value')) node.textContent = displayContact(row.value, row.channel);
    if (node.hasAttribute('data-contact-whatsapp-number')) {
      const common = resolveContact(snapshot, 'group-general');
      node.textContent = common?.value === row.value ? 'WhatsApp' : 'WhatsApp: ' + displayContact(row.value, row.channel);
    }
    node.setAttribute('data-contact-available', '');
  }
  for (const group of document.querySelectorAll('[data-contact-group]')) {
    const hasContacts = Boolean(group.querySelector('[data-contact-available]'));
    group.hidden = !hasContacts;
    group.toggleAttribute('data-contact-group-ready', hasContacts);
  }
  const admissions = resolveContact(snapshot, 'school-admissions');
  for (const note of document.querySelectorAll('[data-admissions-source]')) {
    note.textContent = admissions?.key === 'school-admissions' ? 'School admissions' : admissions ? 'Shared group admissions' : '';
  }
  const wa = resolveContact(snapshot, 'group-whatsapp');
  for (const form of document.querySelectorAll('[data-contact-form]')) {
    if (wa) {
      form.dataset.whatsapp = wa.value.slice(1);
      form.setAttribute('data-contact-available', '');
    } else {
      delete form.dataset.whatsapp;
      form.removeAttribute('data-contact-available');
    }
  }
  for (const element of document.querySelectorAll('[data-contact-form-unavailable]')) element.hidden = Boolean(wa);
  const visibleContacts = document.querySelectorAll('main [data-contact-key][data-contact-available]').length;
  for (const element of document.querySelectorAll('[data-contact-feedback]')) element.hidden = visibleContacts > 0;
  document.dispatchEvent(new Event('maruthi:contacts-updated'));
}
export async function refreshContacts() {
  const body = document.body;
  if (!body.hasAttribute('data-contact-directory-active')) return;
  const endpoint = body.dataset.contactDirectoryUrl;
  if (!endpoint) { applyContacts(emptyContacts()); return; }
  const storageKey = 'maruthi-contacts-v1:' + endpoint;
  let snapshot;
  try {
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), 5000);
    let payload;
    try {
      const response = await fetch(endpoint, { signal: abort.signal, cache: 'no-store', credentials: 'omit', redirect: 'error', headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('Contact directory unavailable');
      payload = await response.json();
    } finally { clearTimeout(timer); }
    snapshot = parseContacts(payload);
    try { localStorage.removeItem(storageKey); localStorage.setItem(storageKey, JSON.stringify({ savedAt: Date.now(), payload: { version: 1, ready: true, items: [...snapshot.items.values()], retiredKeys: [...snapshot.retiredKeys] } })); } catch { /* storage may be unavailable */ }
  } catch {
    try { snapshot = readCachedContacts(localStorage.getItem(storageKey)); } catch { snapshot = emptyContacts(); }
  }
  applyContacts(snapshot);
}
