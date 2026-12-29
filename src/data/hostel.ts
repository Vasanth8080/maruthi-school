import type { InstitutionId } from './types';
import type { Block } from './pages/types';

export const hostel = {
  href: '/facilities/#hostel',
  source: 'Trust confirmation, 25 December 2026',
  separate: 'Boys and girls have separate hostel accommodation.',
  school: 'School pupils have hostel arrangements separate from students of the colleges and institute.',
} as const;

export const hostelFor = (_institution?: InstitutionId) =>
  'Hostel arrangements are provided for school pupils.';

export const hostelFacilityBlock = (institution: InstitutionId = 'school'): Block => ({
  kind: 'prose',
  id: 'hostel',
  title: 'Hostel accommodation',
  paras: [
    `${hostelFor(institution)} ${hostel.school} ${hostel.separate} Ask the school admissions office about room availability, supervision, fees and arrangements for your child’s class.`,
  ],
});
