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
    intro: 'Admission for Pre-KG to Class 10 starts in April every year. Class 11 admission starts on the day the Class 10 results are published. The office will confirm the available seats.',
    eligibility: [
      { route: 'Pre-KG, LKG, UKG and Class 1', detail: 'Birth certificate. For LKG, your child must have completed 3 years of age as on 31 July. For other classes, tell us your child’s age in years and months and the office will guide you.' },
      { route: 'Classes 2–10', detail: 'Transfer certificate (TC) with the EMIS number, from the previous school.' },
      { route: 'Class 11', detail: 'Class 10 pass. Choose from four groups: Biology, Computer Science, Science and Arts. The application form lists the papers needed.' },
    ],
    documents: [
      'Birth certificate (Pre-KG, LKG, UKG and Class 1)',
      'Transfer certificate (TC) with EMIS number (Classes 2–10)',
      'For Classes 11 and 12, the papers listed on the application form',
      'Any other papers the application form asks for, such as photos or Aadhaar',
    ],
    steps: [
      { title: 'Enquire or visit', detail: 'Call, WhatsApp or visit the school office. We will show you the classrooms and answer your questions.' },
      { title: 'Meet the school', detail: 'A short, friendly interaction with the child and parents so we understand their needs.' },
      { title: 'Get the application form', detail: 'Collect the application form from the school office. A form is issued in your child’s name and cannot be transferred.' },
      { title: 'Submit the form and papers', detail: 'Hand in the filled form with the papers listed here at the school office.' },
      { title: 'Confirm admission', detail: 'Complete the admission formalities and fee payment to confirm admission. The school then shares the start date, uniform and book lists.' },
    ],
    note: 'Admission is subject to seat availability and the rules of the Directorate of Matriculation Schools / Directorate of School Education, Tamil Nadu.',
  },
};
