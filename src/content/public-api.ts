/**
 * Server-only content reader. The configured public API is authoritative:
 * archived/withdrawn content must never reappear from bundled legacy files.
 * No credentials or private CMS data are used by the public site.
 */
import type { EditorialItem, EditorialImage, EditorialSource, PersonRecord } from './types';
import type { InstitutionId } from '../data/types';
import { publicFetch } from './public-transport';

export type Institution = InstitutionId | 'group';
export type ContentResult<T> =
  | { status: 'ok'; value: T }
  | { status: 'disabled' }
  | { status: 'unavailable' };
export type PublicNotice = {
  id: string; slug: string; institution: Institution; distribution?: 'single' | 'shared'; kind: 'notice' | 'circular';
  title: string; summary: string; body: string[];
  publishedAt: string; updatedAt: string; startsAt?: string; endsAt?: string;
  attachments: { src: string; name: string; mimeType: string }[];
  state: 'published'; verification: 'VERIFIED';
};

const INSTITUTIONS = ['school', 'polytechnic', 'college-of-education', 'hotel-management', 'group'] as const;
const KINDS = ['news', 'event', 'achievement', 'placement', 'announcement'] as const;
const ROLES = ['Chairman','Vice Chairman','Secretary','Joint Secretary','Treasurer','Joint Treasurer','Trustee','Correspondent','Principal','Head of Institute','Faculty','Management'] as const;
const SOURCE_KINDS = ['staff-entry','newspaper-clipping','newspaper-online','official-document','photo-set','other'] as const;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ASSET = /^[A-Za-z0-9_-]{1,128}$/;
const isObject = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const check = (condition: unknown): void => { if (!condition) throw new Error('Invalid public content response'); };
function str(v: unknown, max = 20000, blank = false): string {
  if (typeof v !== 'string' || v.length > max || (!blank && !v.trim())) throw new Error('Invalid public content text');
  return v;
}
const optional = (v: unknown, max = 20000) => v == null ? undefined : str(v, max, true);
function oneOf<T extends string>(v: unknown, allowed: readonly T[]): T {
  if (typeof v !== 'string' || !allowed.includes(v as T)) throw new Error('Invalid public content type');
  return v as T;
}
function date(v: unknown): string {
  const s = str(v, 40);
  check(/^\d{4}-\d{2}-\d{2}(?:T.*)?$/.test(s) && Number.isFinite(Date.parse(s)));
  return s;
}
const optDate = (v: unknown) => v == null ? undefined : date(v);
function strings(v: unknown, maxItems: number, maxLength: number): string[] {
  if (!Array.isArray(v) || v.length > maxItems) throw new Error('Invalid public content array');
  return v.map(s => str(s, maxLength, true));
}
function slug(v: unknown): string {
  const s = str(v, 180); check(SLUG.test(s)); return s;
}
function record(v: unknown): Record<string, unknown> {
  if (!isObject(v)) throw new Error('Invalid public content object');
  return v;
}
function approved(o: Record<string, unknown>): void {
  check(o.state === 'published' && o.verification === 'VERIFIED');
}
export function apiOrigin(raw = process.env.MARUTHI_CONTENT_API_URL): URL | undefined {
  if (!raw?.trim()) return undefined;
  const u = new URL(raw);
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(u.hostname) && import.meta.env.DEV;
  check((u.protocol === 'https:' || (u.protocol === 'http:' && local)) &&
    !u.username && !u.password && !u.search && !u.hash && u.pathname === '/');
  return u;
}
function media(v: unknown, origin: URL): string {
  const u = new URL(str(v, 1000));
  const path = u.pathname.split('/');
  check(u.origin === origin.origin && !u.username && !u.password && !u.search && !u.hash &&
    path.length === 5 && path.slice(1,4).join('/') === 'api/v1/media' && ASSET.test(path[4]!));
  return u.href;
}
function safeWebLink(v: unknown): string | undefined {
  if (v == null || v === '') return undefined;
  const u = new URL(str(v, 2000));
  check((u.protocol === 'https:' || u.protocol === 'http:') && !u.username && !u.password);
  return u.href;
}
function image(v: unknown, origin: URL): EditorialImage {
  const o = record(v);
  return { src: media(o.src, origin), alt: str(o.alt, 500, true),
    caption: optional(o.caption, 1000), credit: optional(o.credit, 250), isHero: o.isHero === true };
}
function source(v: unknown): EditorialSource {
  const o = record(v);
  // Deliberate field allowlist; no internal source notes/original files.
  return { kind: oneOf(o.kind, SOURCE_KINDS), label: str(o.label, 500), publication: optional(o.publication, 250),
    publishedDate: optDate(o.publishedDate), url: safeWebLink(o.url) };
}
function listOf<T>(v: unknown, map: (value: unknown) => T, max = 100): T[] {
  if (!Array.isArray(v) || v.length > max) throw new Error('Invalid public content list');
  return v.map(map);
}
export function article(v: unknown, origin: URL): EditorialItem {
  const o = record(v); approved(o);
  return { id: str(o.id, 128), slug: slug(o.slug), institution: o.institution==='group' && o.distribution==='shared' ? 'school' : oneOf(o.institution, INSTITUTIONS), distribution: o.institution==='group' && o.distribution==='shared'?'shared':'single',
    state: 'published', verification: 'VERIFIED', kind: oneOf(o.kind, KINDS),
    title: str(o.title, 500), summary: str(o.summary, 3000, true), body: strings(o.body, 250, 20000),
    eventDate: optDate(o.eventDate), publishedAt: date(o.publishedAt), updatedAt: date(o.updatedAt),
    venue: optional(o.venue, 500), tags: o.tags == null ? undefined : strings(o.tags, 50, 120),
    images: o.images == null ? undefined : listOf(o.images, v => image(v, origin), 50),
    sources: listOf(o.sources, source, 50) };
}
export function person(v: unknown, origin: URL): PersonRecord {
  const o = record(v); approved(o);
  const activeFrom = optDate(o.activeFrom), activeTo = optDate(o.activeTo);
  const today = new Date(Date.now() + 5.5 * 60 * 60 * 1000).toISOString().slice(0,10);
  check(!activeFrom || activeFrom.slice(0,10) <= today);
  check(!activeTo || activeTo.slice(0,10) >= today);
  return { id: str(o.id, 128), name: str(o.name, 500), role: oneOf(o.role, ROLES), institution: oneOf(o.institution, INSTITUTIONS),
    state: 'published', verification: 'VERIFIED', qualification: optional(o.qualification, 1000),
    message: o.message == null ? undefined : strings(o.message, 100, 20000),
    photo: o.photo == null ? undefined : image(o.photo, origin), activeFrom, activeTo };
}
export function notice(v: unknown, origin: URL): PublicNotice {
  const o = record(v); approved(o);
  return { id: str(o.id, 128), slug: slug(o.slug), institution: o.institution==='group' && o.distribution==='shared' ? 'school' : oneOf(o.institution, INSTITUTIONS), distribution: o.institution==='group' && o.distribution==='shared'?'shared':'single',
    kind: oneOf(o.kind, ['notice', 'circular']), title: str(o.title, 500), summary: str(o.summary, 3000, true),
    body: strings(o.body, 250, 20000), publishedAt: date(o.publishedAt), updatedAt: date(o.updatedAt),
    startsAt: optDate(o.startsAt), endsAt: optDate(o.endsAt),
    attachments: listOf(o.attachments, value => { const a = record(value); return { src: media(a.src, origin), name: str(a.name, 500), mimeType: oneOf(a.mimeType, ['image/jpeg','image/png','image/webp','application/pdf']) }; }, 50),
    state: 'published', verification: 'VERIFIED' };
}

const TIMEOUT = 4000;
const PER_PAGE = 100;
const MAX_ITEMS = 10000;
const JSON_LIMIT = 8 * 1024 * 1024;
async function readJson(url: URL, signal: AbortSignal): Promise<unknown> {
  const res = await publicFetch(url, { signal, headers: { Accept: 'application/json' }, cache: 'no-store', redirect: 'error' });
  if (res.status === 404) return null;
  check(res.ok && (res.headers.get('content-type') ?? '').startsWith('application/json'));
  check(Number(res.headers.get('content-length') ?? 0) <= JSON_LIMIT);
  const reader = res.body?.getReader();
  if (!reader) throw new Error('Empty public content response');
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > JSON_LIMIT) { await reader.cancel(); throw new Error('Public content response is too large'); }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size); let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return JSON.parse(new TextDecoder().decode(bytes));
}
async function list<T extends { id: string; institution: Institution }>(endpoint: string, parse: (v: unknown, origin: URL) => T,
  options: { institution?: Institution; limit?: number } = {}): Promise<ContentResult<T[]>> {
  try {
    const origin = apiOrigin();
    if (!origin) return { status: 'disabled' };
    const signal = AbortSignal.timeout(TIMEOUT);
    const items: T[] = [];
    const seen = new Set<string>();
    let total: number | undefined;
    while (total === undefined || items.length < Math.min(total, options.limit ?? MAX_ITEMS)) {
      const pageLimit = Math.min(PER_PAGE, (options.limit ?? MAX_ITEMS) - items.length);
      if (pageLimit <= 0) break;
      const url = new URL('/api/v1/' + endpoint, origin);
      url.searchParams.set('institution', 'school');
      if (endpoint !== 'leadership') url.searchParams.set('includeShared','1');
      url.searchParams.set('limit', String(pageLimit)); url.searchParams.set('offset', String(items.length));
      const page = record(await readJson(url, signal));
      const n = page.total;
      if (typeof n !== 'number' || !Number.isSafeInteger(n) || n < 0 || (total !== undefined && n !== total)) throw new Error('Unstable public content listing');
      total = n;
      if (!options.limit && total > MAX_ITEMS) throw new Error('Public content listing exceeds page limit');
      const next = listOf(page.items, v => parse(v, origin), pageLimit);
      check(page.offset === items.length && page.limit === pageLimit &&
        next.length === Math.min(pageLimit, total - items.length));
      for (const item of next) {
        check(!seen.has(item.id) && item.institution === 'school');
        seen.add(item.id); items.push(item);
      }
      if (total === 0) break;
    }
    return { status: 'ok', value: items };
  } catch { return { status: 'unavailable' }; }
}
async function detail<T extends { slug: string; institution: Institution }>(endpoint: string, requested: string,
  parse: (v: unknown, origin: URL) => T): Promise<ContentResult<T | null>> {
  try {
    const origin = apiOrigin();
    if (!origin) return { status: 'disabled' };
    if (!SLUG.test(requested) || requested.length > 180) return { status: 'ok', value: null };
    const url = new URL('/api/v1/' + endpoint + '/' + requested, origin);
    url.searchParams.set('institution', 'school');
      if (endpoint !== 'leadership') url.searchParams.set('includeShared','1');
    const payload = await readJson(url, AbortSignal.timeout(TIMEOUT));
    if (payload === null) return { status:'ok', value:null };
    const raw = record(record(payload).item);
    if (typeof raw.institution === 'string' && raw.institution !== 'school' && !(raw.institution==='group' && raw.distribution==='shared') && INSTITUTIONS.includes(raw.institution as Institution)) return { status: 'ok', value: null };
    const item = parse(raw, origin);
    check(item.slug === requested);
    return { status: 'ok', value: item.institution === 'school' ? item : null };
  } catch { return { status: 'unavailable' }; }
}
export const readArticles = (limit?: number) => list('articles', article, { institution: 'school', limit });
export const readPeople = () => list('leadership', person, { institution: 'school' });
export const readNotices = () => list('notices', notice, { institution: 'school' });
export const readArticle = (slug: string) => detail('articles', slug, article);
export const readNotice = (slug: string) => detail('notices', slug, notice);

/** Revalidate every page request: no ISR or stale-on-error for withdrawals. */
export function publicHeaders(response: ResponseInit, unavailable = false): void {
  const headers = response.headers as Headers;
  headers.set('Cache-Control', 'no-store');
  if (unavailable) {
    response.status = 503;
    headers.set('Retry-After', '60');
    headers.set('X-Robots-Tag', 'noindex');
  }
}
