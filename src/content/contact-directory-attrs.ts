/** Build-time fallback and explicit semantic annotations for every managed public link. */
import { contacts, site } from '../data/site';
export const CONTACT_DIRECTORY_ENABLED = import.meta.env.PUBLIC_CONTACT_DIRECTORY_ENABLED === 'true';
export const CONTACT_FALLBACKS = {
  'group-general': { value: contacts.general.tel, display: contacts.general.display },
  'school-admissions': { value: contacts.admissions.school.tel, display: contacts.admissions.school.display },
  'group-whatsapp': { value: contacts.general.tel, display: contacts.general.display },
  'group-transport': { value: site.transportDesk.tel, display: site.transportDesk.display },
  'group-email': { value: site.email, display: site.email },
  'school-office-1': { value: site.phones[1].tel, display: site.phones[1].display },
  'school-office-2': { value: site.phones[2].tel, display: site.phones[2].display },
  'school-email': { value: site.schoolEmail, display: site.schoolEmail },
} as const;
export type ContactKey = keyof typeof CONTACT_FALLBACKS;
export function contactAttrs(href: string) {
  let mode: 'tel' | 'email' | 'wa' | undefined;
  let key: ContactKey | undefined;
  let text: string | undefined;
  if (href.startsWith('tel:')) {
    mode = 'tel';
    key = (Object.keys(CONTACT_FALLBACKS) as ContactKey[]).find(k => CONTACT_FALLBACKS[k].value === href.slice(4));
  } else if (href.startsWith('mailto:')) {
    mode = 'email';
    key = (Object.keys(CONTACT_FALLBACKS) as ContactKey[]).find(k => CONTACT_FALLBACKS[k].value === href.slice(7));
  } else if (href.startsWith('https://wa.me/')) {
    mode = 'wa';
    const url = new URL(href);
    if (url.pathname === '/' + contacts.general.whatsapp) {
      key = 'group-whatsapp';
      text = url.searchParams.get('text') ?? undefined;
    }
  }
  if (!key || !mode) {
    // No unmanaged contact destinations are allowed after activation.
    if (mode && CONTACT_DIRECTORY_ENABLED) return { href: undefined, hidden: true };
    return { href };
  }
  return {
    href: CONTACT_DIRECTORY_ENABLED ? undefined : href,
    'data-contact-key': key,
    'data-contact-mode': mode,
    'data-contact-fallback': CONTACT_FALLBACKS[key].display,
    'data-contact-wa-text': text,
  };
}

/** Optional approved values have no static fallback and render only after cutover. */
export function optionalContactAttrs(key: 'school-admissions-email' | 'group-admissions-email' | 'group-transport-email' | 'group-hostel-phone' | 'group-hostel-email', mode: 'email' | 'tel') {
  return { 'data-contact-key': key, 'data-contact-mode': mode, 'data-contact-only-value': '' };
}
