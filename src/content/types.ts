import type { InstitutionId, Verification } from '../data/types';

export type EditorialKind = 'news' | 'event' | 'achievement' | 'placement' | 'announcement';
export type EditorialState = 'draft' | 'review' | 'published' | 'archived';
export type SourceKind = 'staff-entry' | 'newspaper-clipping' | 'newspaper-online' | 'official-document' | 'photo-set' | 'other';

export interface EditorialSource {
  kind: SourceKind;
  label: string;
  publication?: string;
  publishedDate?: string;
  url?: string;
  originalAsset?: string;
  note?: string;
}

export interface EditorialImage {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
  isHero?: boolean;
}

export interface EditorialItem {
  id: string;
  slug: string;
  state: EditorialState;
  verification: Verification;
  institution: InstitutionId | 'group';
  distribution?: 'single' | 'shared';
  kind: EditorialKind;
  title: string;
  summary: string;
  body: string[];
  eventDate?: string;
  publishedAt: string;
  updatedAt: string;
  venue?: string;
  people?: string[];
  tags?: string[];
  images?: EditorialImage[];
  sources: EditorialSource[];
  /** Human reviewer, not the AI drafting service. */
  approvedBy?: string;
  /** Short internal note explaining unresolved facts or editorial decisions. */
  reviewNote?: string;
}

export type PersonRole =
  | 'Chairman'
  | 'Vice Chairman'
  | 'Secretary'
  | 'Joint Secretary'
  | 'Treasurer'
  | 'Joint Treasurer'
  | 'Trustee'
  | 'Correspondent'
  | 'Principal'
  | 'Head of Institute'
  | 'Faculty'
  | 'Management';

export interface PersonRecord {
  id: string;
  name: string;
  role: PersonRole;
  institution: InstitutionId | 'group';
  qualification?: string;
  message?: string[];
  photo?: EditorialImage;
  activeFrom?: string;
  activeTo?: string;
  state: EditorialState;
  verification: Verification;
  source?: string;
}

export interface EditorialInboxDraft {
  id: string;
  createdAt: string;
  createdBy: string;
  uploads: string[];
  staffNote?: string;
  detectedKind?: EditorialKind;
  detectedInstitution?: InstitutionId | 'group';
  extractedFacts?: Record<string, string>;
  webSources?: EditorialSource[];
  generatedDraft?: Pick<EditorialItem, 'title' | 'summary' | 'body' | 'tags'>;
  status: 'uploaded' | 'processing' | 'needs-input' | 'ready-for-review' | 'approved' | 'rejected';
}
