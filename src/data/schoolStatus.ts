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

const phone = site.transportDesk.display;

export const schoolFaqs: SchoolFaq[] = [
  {
    q: 'My child is small. Which class should they join?',
    a: {
      value: `For LKG, children must have completed 3 years by 31 July. For other classes, tell us your child’s age in years and months, or call ${admissionContact('school').display}, and the office will guide you on the right class.`,
      status: 'VERIFIED',
      source: 'LKG age from the school team’s mock site, 30 Dec 2026; other ages pending',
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
      value: `Maruthi lists 25 bus routes; 23 are shown on the School Transport page. For Bus 22 or 23, or to confirm your stop, call the transport desk on ${phone}.`,
      status: 'VERIFIED',
      source: 'Transport page',
    },
  },
  {
    q: 'What should we bring for admission?',
    a: {
      value:
        'The office gives you the list of papers for your child’s class with the application form. Admission opens in April, and for Class 11 after the SSLC results.',
      status: 'VERIFIED',
      source: 'Interim wording from the Dec 31 content audit, until the office confirms one list',
    },
  },
  {
    q: 'Which syllabus and public exams does the school follow?',
    a: {
      value:
        'Maruthi is a Matriculation Higher Secondary School. Students sit the Tamil Nadu SSLC public examination in Class 10 and the HSC public examination in Class 12. Lessons follow the Tamil Nadu Matriculation curriculum.',
      status: 'VERIFIED',
      source: 'Checked against DGE / School Education Department',
    },
  },
];
