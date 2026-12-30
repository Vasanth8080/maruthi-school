import type { Verified } from './types';
import { site, admissionContact } from './site';

export const schoolHistory =
  'The school began in 2001 as Maruthi Higher Secondary School and became Maruthi Matriculation School in 2020.';

export interface StatusFact {
  label: string;
  value: string;
}

export const schoolStatusFacts: StatusFact[] = [
  { label: 'Classes', value: 'Pre-KG to Class 12' },
  { label: 'Class size', value: 'About 30 children' },
  { label: 'Education', value: 'Matriculation' },
  { label: 'Near Attur since', value: '2001' },
];

export interface SchoolFaq {
  q: string;
  a: Verified<string>;
}

const phone = site.primaryPhone.display;

export const schoolFaqs: SchoolFaq[] = [
  {
    q: 'My child is small. Which class should they join?',
    a: {
      value: `For LKG, your child must have completed 3 years of age as on 31 July. For Pre-KG, UKG and Class 1, tell us your child’s age in years and months, or call ${admissionContact('school').display}, and the office will guide you. Bring the birth certificate when applying.`,
      status: 'VERIFIED',
      source: "School team's mock website, shared by Vasanth on 30 Dec 2026 (LKG age rule)",
    },
  },
  {
    q: 'What if my child cries in the first few days?',
    a: {
      value:
        'Most small children feel shy at first. Teachers help them settle gently, and you can talk to the teacher about how your child is doing.',
      status: 'VERIFIED',
      source: 'Kindergarten page',
    },
  },
  {
    q: 'Is there a school bus near us?',
    a: {
      value: `Maruthi runs its own buses to the towns and villages around. Tell us your area and your child’s class by WhatsApp or on ${phone} to ask about current routes.`,
      status: 'VERIFIED',
      source: 'Transport page',
    },
  },
  {
    q: 'What should we bring for admission?',
    a: {
      value:
        'For Pre-KG to Class 1, your child’s birth certificate. For Classes 2 to 10, the transfer certificate (TC) with the EMIS number. For Classes 11 and 12, the papers listed on the application form, which you collect from the school office.',
      status: 'VERIFIED',
      source: "School team's mock website, shared by Vasanth on 30 Dec 2026 (admission papers)",
    },
  },
  {
    q: 'Which syllabus and public exams does the school follow?',
    a: {
      value:
        'Maruthi is a Matriculation Higher Secondary School. Students sit the Tamil Nadu SSLC public examination in Class 10 and the HSC public examination in Class 12. Our academic enrichment programme complements the prescribed syllabus.',
      status: 'VERIFIED',
      source: 'Checked against DGE / School Education Department',
    },
  },
];
