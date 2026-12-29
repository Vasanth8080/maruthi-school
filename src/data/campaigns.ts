import type { Cta, InstitutionId } from './types';

export interface Campaign {
  id: string;
  institution: InstitutionId;
  label: string;
  title: string;
  text: string;
  until: string; // ISO date, inclusive
  primary: Cta;
}

export const campaigns: Campaign[] = [
  {
    id: 'school-vijayadashami-2026',
    institution: 'school',
    label: 'Pre-KG & LKG admissions',
    title: 'Begin your child’s schooling this Vijayadashami',
    text: 'Many families start their child’s learning on Vijayadashami. Visit the school, meet the teachers and see the Pre-KG and LKG classrooms.',
    until: '2026-10-31',
    primary: { label: 'Book a school visit', href: '/admissions/' },
  },
];

export const activeCampaign = (institution: InstitutionId, today = new Date()): Campaign | undefined =>
  campaigns.find((c) => c.institution === institution && new Date(`${c.until}T23:59:59+05:30`) >= today);
