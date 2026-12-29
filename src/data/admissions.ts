import type { InstitutionId } from './types';

export interface AdmissionInfo {
  intro: string;
  eligibility: { route: string; detail: string }[];
  documents: string[];
  steps: { title: string; detail: string }[];
  note: string;
}

export const admissions: Partial<Record<InstitutionId, AdmissionInfo>> & { school: AdmissionInfo } = {
  school: {
    intro: 'Enquire about joining Pre-KG to Class 9 or Class 11. The office will confirm the available classes and seats.',
    eligibility: [
      { route: 'Pre-KG / LKG / UKG', detail: 'Tell us your child’s age in years and months and the class you are considering. The office will guide you; bring the birth certificate when applying.' },
      { route: 'Classes 1–9', detail: 'Transfer certificate and report card from the previous school.' },
      { route: 'Class 11', detail: 'Class 10 pass. Subject group allotted based on marks and preference.' },
    ],
    documents: [
      'Birth certificate',
      'Transfer certificate and latest report card (Class 1 onwards)',
      'Aadhaar card (student and parent)',
      'Community certificate (where applicable)',
      'Four passport-size photographs',
    ],
    steps: [
      { title: 'Enquire or visit', detail: 'Call, WhatsApp or visit the school office. We will show you the classrooms and answer your questions.' },
      { title: 'Meet the school', detail: 'A short, friendly interaction with the child and parents so we understand their needs.' },
      { title: 'Submit documents', detail: 'Complete the application form and hand over the documents listed here.' },
      { title: 'Confirm admission', detail: 'Complete the admission formalities and fee payment to confirm admission. The school then shares the start date, uniform and book lists.' },
    ],
    note: 'Admission is subject to seat availability and the rules of the Directorate of Matriculation Schools / Directorate of School Education, Tamil Nadu.',
  },
};
