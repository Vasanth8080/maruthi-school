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
    intro: 'Ask us about seats in your child’s class. Admission opens in April, and for Class 11 after the SSLC results.',
    eligibility: [
      { route: 'Pre-KG, LKG and UKG', detail: 'For LKG, children must have completed 3 years of age by 31 July. For Pre-KG or UKG, tell us your child’s age in years and months and the office will guide you.' },
      { route: 'Classes 1 to 10', detail: 'Ask the office whether there is a seat in your child’s class this year.' },
      { route: 'Class 11', detail: 'After the Class 10 (SSLC) results. Maruthi offers four groups: Biology, Computer Science, Science and Arts.' },
    ],
    documents: [
      'The office gives you the list of papers for your child’s class with the application form.',
    ],
    steps: [
      { title: 'Enquire or visit', detail: 'Call, WhatsApp or visit the school office to ask about a seat.' },
      { title: 'Get the application form', detail: 'Collect the application form from the school office. A form is issued in your child’s name and cannot be transferred.' },
      { title: 'Submit the form and papers', detail: 'Hand in the filled form and the papers the office asks for.' },
      { title: 'Confirm admission', detail: 'Complete the admission formalities and fee payment to confirm admission. The school then shares the start date, uniform and book lists.' },
    ],
    note: 'Admission is subject to seat availability and the rules of the School Education Department, Government of Tamil Nadu.',
  },
};
