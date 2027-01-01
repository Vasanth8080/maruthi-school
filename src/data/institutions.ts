import type { Institution, InstitutionId } from './types';
import { site, admissionContact } from './site';
import { logos, photos } from './media';

export const institutions: Institution[] = [
  {
    id: 'school',
    officialName: 'Maruthi Matriculation Higher Secondary School',
    shortName: 'School',
    category: 'School Education',
    active: true,
    proposition: 'Pre-KG to Class 12, with curriculum-integrated STEM and individual attention.',
    summary:
      'The Tamil Nadu Matriculation curriculum from Pre-KG to Class 12, in classes of about 30, with Maruthi’s own STEM lab built into lessons.',
    url: '/',
    admissionsUrl: '/admissions/',
    accent: 'var(--c-school)',
    image: photos.schoolBuilding.src,
    imageAlt: photos.schoolBuilding.alt,
    logo: logos.school,
    headName: { value: 'Mrs. M. Suganthi, M.A., B.Ed.', status: 'VERIFIED', source: "School team's mock website, shared by Vasanth on 30 Dec 2026" },
    headTitle: 'Principal',
    phones: [admissionContact('school').display],
    email: site.schoolEmail,
  },
];

export const institutionById = (id: InstitutionId): Institution => {
  const found = institutions.find((i) => i.id === id) ?? institutions[0];
  if (!found) throw new Error(`Unknown institution: ${id}`);
  return found;
};
