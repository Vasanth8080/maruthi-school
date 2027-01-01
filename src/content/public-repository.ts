// No-env mode uses the bundled site snapshot. Once configured, the API is
// authoritative, including empty lists and 404s. Never resurrect withdrawn
// records or expired appointments from the bundled snapshot on an outage.
import { getPublishedEditorial, getCurrentPeople, getEditorialBySlug } from './repository';
import { readArticles, readPeople, readNotices, readArticle, readNotice, type PublicNotice } from './public-api';
import type { EditorialItem, PersonRecord, PersonRole } from './types';
export type Snapshot<T> = { items: T[]; unavailable: boolean; source: 'legacy' | 'api' };

export function selectArticles(items: EditorialItem[], kinds?: EditorialItem['kind'][], limit?: number) {
  const filtered = items.filter(item => item.institution === 'school' && (!kinds?.length || kinds.includes(item.kind)));
  return typeof limit === 'number' ? filtered.slice(0, limit) : filtered;
}
export function selectPeople(items: PersonRecord[], roles?: PersonRole[], limit?: number) {
  const filtered = items.filter(item => item.institution === 'school' && (!roles?.length || roles.includes(item.role)));
  return typeof limit === 'number' ? filtered.slice(0, limit) : filtered;
}
export async function publicArticles(limit?: number): Promise<Snapshot<EditorialItem>> {
  const r = await readArticles(limit);
  if (r.status === 'disabled') return { items: getPublishedEditorial({ institution: 'school', limit }), unavailable: false, source: 'legacy' };
  return { items: r.status === 'ok' ? r.value : [], unavailable: r.status !== 'ok', source: 'api' };
}
export async function publicPeople(): Promise<Snapshot<PersonRecord>> {
  const r = await readPeople();
  if (r.status === 'disabled') return { items: getCurrentPeople({ institution: 'school' }), unavailable: false, source: 'legacy' };
  return { items: r.status === 'ok' ? r.value : [], unavailable: r.status !== 'ok', source: 'api' };
}
export async function publicNotices(): Promise<Snapshot<PublicNotice>> {
  const r = await readNotices();
  return { items: r.status === 'ok' ? r.value : [], unavailable: r.status === 'unavailable', source: r.status === 'disabled' ? 'legacy' : 'api' };
}
export async function publicArticle(slug: string) {
  const r = await readArticle(slug);
  const legacy = r.status === 'disabled' ? getEditorialBySlug(slug) : undefined;
  return { item: r.status === 'ok' ? r.value : legacy?.institution === 'school' ? legacy : null,
    unavailable: r.status === 'unavailable' };
}
export async function publicNotice(slug: string) {
  const r = await readNotice(slug);
  return { item: r.status === 'ok' ? r.value : null, unavailable: r.status === 'unavailable' };
}
