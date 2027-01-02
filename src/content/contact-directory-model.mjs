/** Public Contact Desk contract, deliberately limited to approved contact fields. */
export const CONTACT_SCHEMA = Object.freeze({
  'group-general': ['group', 'phone'],
  'group-admissions': ['group', 'phone'],
  'group-transport': ['group', 'phone'],
  'group-management': ['group', 'phone'],
  'group-email': ['group', 'email'],
  'school-office-1': ['school', 'phone'],
  'school-office-2': ['school', 'phone'],
  'school-email': ['school', 'email'],
  'coe-email': ['college-of-education', 'email'],
  'coe-admin-email': ['college-of-education', 'email'],
});
export const isPhone = value => typeof value === 'string' && /^\+91\d{10}$/.test(value);
export const isEmail = value => typeof value === 'string' && value.length <= 254 && /^[A-Za-z0-9._%+-]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+$/.test(value) && !value.includes('..') && !value.startsWith('.') && !value.includes('.@');
export function parseContacts(payload) {
  if (!payload || payload.version !== 1 || payload.ready !== true || !Array.isArray(payload.items) || payload.items.length > 50) throw new Error('Invalid contacts');
  const map = new Map();
  for (const row of payload.items) {
    if (!row || typeof row.key !== 'string' || !Object.hasOwn(CONTACT_SCHEMA, row.key) || map.has(row.key)) throw new Error('Invalid contact key');
    const [institution, channel] = CONTACT_SCHEMA[row.key];
    if (row.institution !== institution || row.channel !== channel || typeof row.label !== 'string' || !row.label.trim() || row.label.length > 200 ||
      !(channel === 'phone' ? isPhone(row.value) : isEmail(row.value))) throw new Error('Invalid contact value');
    map.set(row.key, { key: row.key, institution, channel, label: row.label, value: row.value });
  }
  return map;
}
export const displayContact = (value, channel) => channel === 'phone' && isPhone(value)
  ? value.slice(0,3) + ' ' + value.slice(3,8) + ' ' + value.slice(8) : value;
export function contactDestination(mode, value, text) {
  if (mode === 'tel' && isPhone(value)) return 'tel:' + value;
  if (mode === 'email' && isEmail(value)) return 'mailto:' + value;
  if (mode === 'wa' && isPhone(value)) {
    const url = new URL('https://wa.me/' + value.slice(1));
    if (text) url.searchParams.set('text', text);
    return url.href;
  }
  return undefined;
}
export const CACHE_TTL = 24 * 60 * 60 * 1000;
export function readCachedContacts(raw, now = Date.now()) {
  const cached = JSON.parse(raw);
  if (!cached || !Number.isFinite(cached.savedAt) || cached.savedAt > now || now - cached.savedAt > CACHE_TTL) throw new Error('Expired contact cache');
  return parseContacts(cached.payload);
}
