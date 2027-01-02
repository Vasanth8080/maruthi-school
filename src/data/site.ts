/**
 * School-level identity, contact and navigation for Maruthi Matriculation Higher Secondary School.
 */
import type { InstitutionId } from './types';

type PhoneContact = { display: string; tel: string; whatsapp: string };
// Trust office data sheet, 30 Dec 2026: separate admission calls and general enquiries/WhatsApp.
const WHATSAPP = '919843808104';
const commonContact: PhoneContact = { display: '+91 98438 08104', tel: '+919843808104', whatsapp: WHATSAPP };
const admissionsContact: PhoneContact = { display: '+91 97511 33133', tel: '+919751133133', whatsapp: WHATSAPP };

export const contacts = {
  general: commonContact,
  admissions: {
    school: { ...admissionsContact },
    polytechnic: { ...admissionsContact },
    'college-of-education': { ...admissionsContact },
    'hotel-management': { ...admissionsContact },
  } satisfies Record<InstitutionId, PhoneContact>,
  management: { display: '+91 84894 30400', tel: '+918489430400' },
};

export const admissionContact = (institution?: InstitutionId): PhoneContact =>
  institution ? contacts.admissions[institution] : contacts.general;

export const institutionFromPath = (_path: string): InstitutionId | undefined => 'school';
export const enquiryInstitution = (_path: string): InstitutionId | undefined => 'school';
export const contextualContact = (_path: string): PhoneContact => contacts.admissions.school;
export const admissionEnquiryHref = (_path: string): string => '/admissions/#enquire';

export const groupSite = {
  name: 'Maruthi Institutions',
  url: 'https://maruthiinstitutions.org',
  trustName: 'Maruthi Educational Trust',
  heritageSince: '1996',
};

export const site = {
  name: 'Maruthi Matriculation Higher Secondary School',
  shortName: 'Maruthi School',
  descriptor:
    'Matriculation education from Pre-KG to Class 12 near Attur, Salem, with curriculum-integrated STEM, small classes and personal attention.',
  url: 'https://maruthischool.org',
  address: {
    lines: ['NH 79, Manivizhundan South (PO)', 'Thalaivasal Taluk', 'Salem, Tamil Nadu 636 121'],
    geo: { lat: 11.5853293, lng: 78.7198755 },
    placeId: 'ChIJ8VIb9-h3qzsRd3va8maATks',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Maruthi%20Group%20of%20Institutions&query_place_id=ChIJ8VIb9-h3qzsRd3va8maATks',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Maruthi%20Group%20of%20Institutions&destination_place_id=ChIJ8VIb9-h3qzsRd3va8maATks',
    mapEmbed: 'https://maps.google.com/maps?q=11.5853293,78.7198755&z=16&t=m&output=embed',
  },
  // Admissions call line from the Trust sheet, school's own numbers from the school team (Dec 2026).
  phones: [
    { label: 'Admissions phone', display: contacts.admissions.school.display, tel: contacts.admissions.school.tel },
    { label: 'School office', display: '+91 98438 00102', tel: '+919843800102' },
    { label: 'School office', display: '+91 98438 08107', tel: '+919843808107' },
  ],
  schoolOffice: { display: '+91 98438 00102', tel: '+919843800102' },
  /** Transport desk for all Maruthi buses (Trust office data sheet, 30 Dec 2026; same as the group site). */
  transportDesk: { display: '+91 96552 19493', tel: '+919655219493' },
  primaryPhone: contacts.admissions.school,
  whatsapp: contacts.general.whatsapp,
  email: 'maruthiedutrust1995@gmail.com',
  /** The school office's own email, from the school team (Dec 2026). */
  schoolEmail: 'maruthimatric20@gmail.com',
  officeHours: 'Call the school office before you visit, and they will suggest a time.',
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/maruthigroupofinstitution' },
    { label: 'Instagram', href: 'https://www.instagram.com/maruthiinstitutions/' },
    { label: 'YouTube', href: 'https://www.youtube.com/@maruthigroupofinstitutions/' },
  ],
} as const;

/** Route quick calls by the visitor's task without changing the admission enquiry target. */
export const contextualCall = (path: string) => {
  const route = path.replace(/\/?$/, '/');
  if (route === '/transport/') {
    return { ...site.transportDesk, label: 'Transport desk', shortLabel: 'Transport' };
  }
  if (['/parents/', '/student-support/', '/contact/', '/news/', '/notices/', '/mandatory-disclosure/', '/privacy/'].includes(route) || /^(\/news\/|\/notices\/)/.test(route)) {
    return { ...site.schoolOffice, label: 'School office', shortLabel: 'School office' };
  }
  return { ...contacts.admissions.school, label: 'Admissions', shortLabel: 'Admissions' };
};

export const whatsappUrl = (
  text = 'Hello, I have an enquiry about Maruthi Matriculation Higher Secondary School.',
  institution?: InstitutionId,
) => `https://wa.me/${admissionContact(institution ?? 'school').whatsapp}?text=${encodeURIComponent(text)}`;

export interface NavLink {
  label: string;
  href: string;
  note?: string;
}
export interface NavGroup {
  heading?: string;
  links: NavLink[];
}
export interface NavItem {
  label: string;
  href: string;
  groups?: NavGroup[];
}

export const primaryNav: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    href: '/about/',
    groups: [
      {
        links: [
          { label: 'Why Maruthi School', href: '/about/' },
          { label: 'For Parents', href: '/parents/' },
          { label: 'Beyond Marks', href: '/student-development/' },
          { label: 'Activities & Sports', href: '/activities-sports/' },
          { label: 'News & Events', href: '/news/' },
          { label: 'Notices & Circulars', href: '/notices/' },
          { label: 'Student Support', href: '/student-support/' },
        ],
      },
    ],
  },
  {
    label: 'Academics',
    href: '/academics/',
    groups: [
      {
        heading: 'Curriculum & Approach',
        links: [
          { label: 'The Maruthi Learning Experience', href: '/academics/' },
          { label: 'STEM Lab & Practical Learning', href: '/facilities/#stem-lab' },
        ],
      },
      {
        heading: 'Learning Stages',
        links: [
          { label: 'Kindergarten (Pre-KG, LKG, UKG)', href: '/kindergarten/' },
          { label: 'Primary (Classes 1–5)', href: '/primary/' },
          { label: 'Middle & Secondary (Classes 6–10)', href: '/middle-secondary/' },
          { label: 'Higher Secondary (Classes 11–12)', href: '/higher-secondary/' },
        ],
      },
    ],
  },
  { label: 'Admissions', href: '/admissions/' },
  {
    label: 'Campus',
    href: '/facilities/',
    groups: [
      {
        links: [
          { label: 'Facilities & STEM Lab', href: '/facilities/' },
          { label: 'School Transport', href: '/transport/' },
        ],
      },
    ],
  },
  { label: 'Mandatory Disclosures', href: '/mandatory-disclosure/' },
  { label: 'Contact', href: '/contact/' },
];

export const mobilePriority = ['Home', 'Academics', 'Admissions', 'Mandatory Disclosures'];
export const mobileSecondary = ['About', 'Campus', 'Contact'];

export const footerColumns: { heading: string; links: NavLink[]; soon?: string[] }[] = [
  {
    heading: 'Stages',
    links: [
      { label: 'Kindergarten (Pre-KG–UKG)', href: '/kindergarten/' },
      { label: 'Primary (Classes 1–5)', href: '/primary/' },
      { label: 'Middle & Secondary (6–10)', href: '/middle-secondary/' },
      { label: 'Higher Secondary (11–12)', href: '/higher-secondary/' },
    ],
  },
  {
    heading: 'School Life',
    links: [
      { label: 'Academics & STEM', href: '/academics/' },
      { label: 'Why Maruthi', href: '/about/' },
      { label: 'Beyond Marks', href: '/student-development/' },
      { label: 'Activities & Sports', href: '/activities-sports/' },
      { label: 'News & Events', href: '/news/' },
      { label: 'Notices & Circulars', href: '/notices/' },
      { label: 'For Parents', href: '/parents/' },
      { label: 'Student Support', href: '/student-support/' },
    ],
  },
  {
    heading: 'Admissions & Campus',
    links: [
      { label: 'Admissions', href: '/admissions/' },
      { label: 'Facilities & Hostel', href: '/facilities/' },
      { label: 'School Transport', href: '/transport/' },
      { label: 'Mandatory Disclosures', href: '/mandatory-disclosure/' },
      { label: 'Contact & Directions', href: '/contact/' },
    ],
  },
  {
    heading: 'Maruthi Group',
    links: [
      { label: 'Maruthi Institutions', href: 'https://maruthiinstitutions.org/' },
      { label: 'Polytechnic College', href: 'https://www.maruthipolytechnic.com/' },
      { label: 'College of Education', href: 'https://maruthicollegeedu.org/' },
      { label: 'Hotel Management', href: 'https://maruthiinstitutions.org/maruthi-institute-of-hotel-management/' },
    ],
  },
];
