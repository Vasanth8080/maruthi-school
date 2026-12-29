/**
 * Shared content types for the Maruthi Institutions site.
 *
 * Every factual field carries a verification label (IA §20). Only VERIFIED
 * content renders in production builds; in `astro dev` PENDING content is
 * shown with a visible badge so editors can see what still needs sign-off.
 */

export type Verification = 'VERIFIED' | 'PENDING' | 'EXPIRED' | 'NOT_FOR_PUBLICATION';

export interface Verified<T> {
  value: T;
  status: Verification;
  /** Where the fact came from — document, office, date checked. */
  source?: string;
}

export type InstitutionId = 'school' | 'polytechnic' | 'college-of-education' | 'hotel-management';

export interface Institution {
  id: InstitutionId;
  officialName: string;
  shortName: string;
  category: 'School Education' | 'Technical Education' | 'Teacher Education' | 'Hospitality & Skill Education';
  active: boolean;
  proposition: string;
  /** One-paragraph summary used on group pages. */
  summary: string;
  url: string;
  admissionsUrl: string;
  accent: string;
  logo?: string;
  image?: string;
  imageAlt?: string;
  headName?: Verified<string>;
  headTitle?: string;
  phones: string[];
  email?: string;
  /** The institution's own website, when it has a working one. */
  website?: { label: string; href: string };
}

export interface Programme {
  id: string;
  institution: InstitutionId;
  officialName: string;
  shortName: string;
  descriptor: string;
  duration: Verified<string>;
  entryLevel: string;
  intake?: Verified<number>;
  approvalStatus: Verified<string>;
  activeYear: string;
  url: string;
  image?: string;
}

export interface Approval {
  institution: InstitutionId;
  authority: string;
  programme?: string;
  recognitionNumber?: string;
  academicYear: string;
  documentDate?: string;
  intake?: number;
  pdf?: string;
  status: Verification;
}

export interface PlacementYear {
  academicYear: string;
  placedStudents: number;
  /** Students who were eligible for placement that year, when the report gives it. */
  eligibleStudents?: number;
  offers?: number;
  recruiters: { name: string; placed: number }[];
  branchBreakdown?: { branch: string; placed: number; eligible: number }[];
  pdf?: string;
  /** Page that carries the figures when there is no PDF report. */
  sourceUrl?: string;
  source: string;
  status: Verification;
  note?: string;
}

export interface Stat {
  number: string;
  label: string;
  /** Required — no stat may display without a year/context (IA §11). */
  context: string;
  source: string;
  status: Verification;
}

export interface NewsItem {
  slug: string;
  date: string; // ISO
  institution: InstitutionId | 'group';
  type: 'Placement drive' | 'Project expo' | 'Sports' | 'School event' | 'Seminar' | 'Achievement' | 'Admissions';
  title: string;
  summary: string;
  image?: string;
  status: Verification;
}

export interface Story {
  name: string;
  relationship: string;
  institution: InstitutionId;
  outcome: string;
  quote: string;
  photo?: string;
  status: Verification;
}

export interface PathwayItem {
  id: string;
  from: string;
  to: string;
  description: string;
  cta: { label: string; href: string };
  institution: InstitutionId;
}

export interface TransportRoute {
  institution: InstitutionId;
  route: string;
  areas: string[];
  contact: string;
  status: Verification;
}

export interface Cta {
  label: string;
  href: string;
}
