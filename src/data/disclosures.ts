import type { ContactKey } from '../content/contact-directory-attrs';
import type { Verification } from './types';

export interface DisclosureRow {
  label: string;
  value: string;
  status: Verification;
  note?: string;
  contactKeys?: ContactKey[];
}

export interface StatutoryDocument {
  title: string;
  authority: string;
  reference: string;
  status: Verification;
  availability: string;
}

export interface InfrastructureItem {
  facility: string;
  details: string;
  status: Verification;
}

export const generalInformation: DisclosureRow[] = [
  { label: 'Name of the School', value: 'Maruthi Matriculation Higher Secondary School', status: 'VERIFIED' },
  { label: 'Management / Trust', value: 'Maruthi Educational Trust', status: 'VERIFIED' },
  { label: 'Year of Establishment (School)', value: '2001 (as Maruthi Higher Secondary School; Matriculation since 2020)', status: 'VERIFIED' },
  { label: 'Complete Address', value: 'NH 79, Manivizhundan South (PO), Thalaivasal Taluk, Salem, Tamil Nadu 636 121', status: 'VERIFIED' },
  { label: 'Classes Offered', value: 'Pre-KG, LKG, UKG and Classes 1 to 12', status: 'VERIFIED' },
  { label: 'Medium of Instruction', value: 'English (Tamil Nadu Matriculation curriculum)', status: 'PENDING', note: 'Medium for each stage to be confirmed by the school office (needs: school-medium).' },
  { label: 'Affiliating / Recognising Authority', value: 'Directorate of Private Schools, School Education Department, Government of Tamil Nadu (public exams by DGE, Tamil Nadu)', status: 'VERIFIED' },
  { label: 'Admissions Calls (shared)', contactKeys: ['group-admissions'], value: '+91 97511 33133', status: 'VERIFIED' },
  { label: 'General Enquiries & WhatsApp (shared)', contactKeys: ['group-general'], value: '+91 98438 08104', status: 'VERIFIED' },
  { label: 'School Office Phone', contactKeys: ['school-office-1', 'school-office-2'], value: '+91 98438 00102, +91 98438 08107', status: 'VERIFIED' },
  { label: 'School Office Email', contactKeys: ['school-email'], value: 'maruthimatric20@gmail.com', status: 'VERIFIED' },
  { label: 'Trust Office Email (shared)', contactKeys: ['group-email'], value: 'maruthiedutrust1995@gmail.com', status: 'VERIFIED' },
  { label: 'Principal / Head of School', value: 'Mrs. M. Suganthi, M.A., B.Ed.', status: 'VERIFIED' },
  { label: 'UDISE+ Code & Recognition Number', value: 'Maintained at the school office; published online once verified with office records', status: 'PENDING' },
];

export const statutoryDocuments: StatutoryDocument[] = [
  {
    title: 'Trust Deed / Registration Certificate',
    authority: 'Maruthi Educational Trust',
    reference: 'Registration number and date awaiting office upload',
    status: 'PENDING',
    availability: 'To be confirmed by the Trust office',
  },
  {
    title: 'Matriculation Recognition & Renewal Certificate',
    authority: 'Directorate of Private Schools, Tamil Nadu',
    reference: 'Certificate number & validity period awaiting office upload',
    status: 'PENDING',
    availability: 'To be confirmed by the school office',
  },
  {
    title: 'Building Safety & Structural Stability Certificate',
    authority: 'Competent Public Works / Chartered Engineer Authority',
    reference: 'Certificate number & renewal date awaiting office upload',
    status: 'PENDING',
    availability: 'To be confirmed by the school office',
  },
  {
    title: 'Fire & Rescue Services Safety NOC',
    authority: 'Tamil Nadu Fire & Rescue Services',
    reference: 'NOC number & validity period awaiting office upload',
    status: 'PENDING',
    availability: 'To be confirmed by the school office',
  },
  {
    title: 'Sanitary & Safe Drinking Water Certificate',
    authority: 'Competent Health / Municipal / Block Authority',
    reference: 'Certificate number & inspection date awaiting office upload',
    status: 'PENDING',
    availability: 'To be confirmed by the school office',
  },
  {
    title: 'Fee Structure (Class-wise)',
    authority: 'School Management / Tamil Nadu Fee Regulation',
    reference: 'Current approved class-wise fee schedule required',
    status: 'PENDING',
    availability: 'Written fee information is provided to families; approved schedule not yet verified',
  },
  {
    title: 'Academic Calendar',
    authority: 'School Academic Office',
    reference: 'Annual term & examination schedule',
    status: 'PENDING',
    availability: 'Shared with parents at the start of the academic year and at the office',
  },
  {
    title: 'Parent–Teacher Association (PTA) / School Management Committee (SMC)',
    authority: 'School Administration & Parent Representatives',
    reference: 'Committee roster & meeting records awaiting office upload',
    status: 'PENDING',
    availability: 'To be confirmed by the school office',
  },
];

export const academicOverview: DisclosureRow[] = [
  {
    label: 'Curriculum & Syllabus',
    value: 'Tamil Nadu Matriculation curriculum prescribed by the School Education Department, Government of Tamil Nadu. Teaching is supported by i-Matriq (Discover Learning) resources and by Maruthi’s own STEM lab.',
    status: 'VERIFIED',
  },
  {
    label: 'Public Examinations',
    value: 'Class 10 (SSLC) and Class 12 (HSC) public examinations conducted by the Directorate of Government Examinations (DGE), Tamil Nadu.',
    status: 'VERIFIED',
  },
  {
    label: 'Class Size Norm',
    value: 'About 30 students per class, enabling regular notebook checks and individual attention.',
    status: 'VERIFIED',
  },
  {
    label: 'Class 10 (SSLC) Results',
    value: 'The school reports a 100% pass in 2024–25 and 2025–26.',
    status: 'VERIFIED',
  },
  {
    label: 'Class 10 Candidate Counts & Class 12 (HSC) Results',
    value: 'Student counts and Class 12 results awaiting school office verification.',
    status: 'PENDING',
  },
  {
    label: 'Teaching staff strength',
    value: 'Current aggregate teaching staff count not yet verified.',
    status: 'PENDING',
  },
];

export const infrastructureAndSafety: InfrastructureItem[] = [
  {
    facility: 'Campus & Location',
    details: 'Located on the Maruthi campus along NH 79 at Manivizhundan South, near Thalaivasal and Attur, Salem.',
    status: 'VERIFIED',
  },
  {
    facility: 'Classrooms & Nursery Block',
    details: 'Dedicated school building and separate nursery building for Pre-KG, LKG and UKG, designed for classes of about 30 children.',
    status: 'VERIFIED',
  },
  {
    facility: 'Curriculum-Integrated STEM Lab',
    details: 'Dedicated STEM laboratory integrated into regular lessons for hands-on science, mathematics and technology exploration.',
    status: 'VERIFIED',
  },
  {
    facility: 'Science & Computer Laboratories, Library',
    details: 'Subject laboratories and library facilities supporting Matriculation and Higher Secondary study (list, room details and book counts awaiting office confirmation).',
    status: 'PENDING',
  },
  {
    facility: 'Playground & Sports',
    details: 'Open campus sports ground for outdoor play, athletics and team games.',
    status: 'VERIFIED',
  },
  {
    facility: 'School Buses & Transport',
    details: 'School-operated buses serving surrounding towns and villages around Attur and Thalaivasal.',
    status: 'VERIFIED',
  },
  {
    facility: 'Hostel Accommodation',
    details: 'Separate hostel arrangements for school pupils (distinct from college students), with separate accommodation for boys and girls.',
    status: 'VERIFIED',
  },
  {
    facility: 'Drinking Water & Sanitation',
    details: 'Safe drinking water and separate sanitation facilities for boys and girls (inspection certificate details awaiting office upload).',
    status: 'PENDING',
  },
];
