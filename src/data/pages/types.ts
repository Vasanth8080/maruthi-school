/**
 * Content model for data-driven pages (Phase 2 and 3). Each page is a list of
 * blocks rendered by src/components/ContentPage.astro through the route
 * registry (src/pages/[...slug].astro). Facts that still need confirming are
 * referenced by id from src/data/needs.ts: they render nothing in production
 * and a visible "Pending" note in preview builds.
 */
import type { Cta, InstitutionId, Verified } from '../types';
import type { Photo } from '../media';
import type { EditorialKind } from '../../content/types';

export type Variant = 'default' | 'alt';

interface BlockBase {
  title?: string;
  intro?: string;
  variant?: Variant;
  id?: string;
  /** Requirement ids from needs.ts, shown (preview only) at the end of the block. */
  needs?: string[];
}

export type Block =
  | (BlockBase & { kind: 'prose'; paras: string[] })
  | (BlockBase & { kind: 'cards'; cols?: 2 | 3 | 4; items: { title: string; text: string; href?: string; photo?: Photo }[] })
  | (BlockBase & { kind: 'highlights'; items: { title: string; text: string }[] })
  | (BlockBase & { kind: 'list'; style?: 'check' | 'bullet'; items: string[]; note?: string })
  | (BlockBase & { kind: 'steps'; items: { title: string; text: string }[] })
  | (BlockBase & { kind: 'split'; paras: string[]; photo: Photo; reverse?: boolean; link?: Cta })
  | (BlockBase & { kind: 'photos'; photos: { photo: Photo; caption?: string }[] })
  | (BlockBase & { kind: 'faq'; items: { q: string; a: string }[] })
  | (BlockBase & { kind: 'facts'; rows: { label: string; value: Verified<string> }[] })
  /** A plain data table; the first column is the row heading. `groups` adds titled row groups after `rows`; `foot` adds a totals row. */
  | (BlockBase & { kind: 'table'; head: string[]; rows?: string[][]; groups?: { title: string; rows: string[][] }[]; foot?: string[]; note?: string })
  | (BlockBase & { kind: 'links'; items: { label: string; href: string; text?: string }[] })
  | (BlockBase & { kind: 'sources'; items: { label: string; href: string; note?: string }[] })
  | (BlockBase & { kind: 'needs' })
  | (BlockBase & { kind: 'contact'; text?: string; whatsappText?: string })
  | (BlockBase & { kind: 'placements'; compact?: boolean })
  | (BlockBase & { kind: 'people'; institution: InstitutionId | 'group'; emptyText: string })
  | (BlockBase & { kind: 'editorial'; institution?: InstitutionId | 'group'; kinds?: EditorialKind[]; limit?: number; emptyText: string })
  | (BlockBase & { kind: 'transport' })
  | (BlockBase & { kind: 'downloads' })
  | (BlockBase & { kind: 'admissionBanner' });

export interface PageContent {
  path: string;
  /** Overrides the registry title (browser tab and breadcrumb). */
  title?: string;
  description: string;
  heading: string;
  lede: string;
  photo?: Photo;
  /** CSS object-position for the photo. */
  photoPos?: string;
  /** Wider framed hero for selected landscape or documentary photographs. */
  photoFrame?: 'wide';
  /** Visible caption where a documentary photo needs context. */
  photoCaption?: string;
  institution?: InstitutionId;
  primary?: Cta;
  secondary?: Cta;
  blocks: Block[];
  cta?: { headline: string; text?: string; primary: Cta; secondary?: Cta };
  /** Keep out of search engines until the facts the page depends on are verified. */
  noindex?: boolean;
}
