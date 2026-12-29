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
      value: `It depends on your child’s age on the date set for the school year. Tell us your child’s age in years and months and the class you are considering, or call ${admissionContact('school').display}. The office will guide you on the class and age requirements. Bring the birth certificate when applying.`,
      status: 'VERIFIED',
      source: 'Kindergarten page; entry ages confirmed by school office',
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
        'Your child’s birth certificate, Aadhaar cards of the child and a parent, four passport-size photos, and the community certificate if you have one. From Class 1, also bring the transfer certificate and the latest report card.',
      status: 'VERIFIED',
      source: 'src/data/admissions.ts (school documents)',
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
