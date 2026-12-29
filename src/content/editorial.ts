import type { EditorialItem, PersonRecord } from './types';

/**
 * Local editorial store used by the static site today.
 *
 * Content Desk will replace this module with a database/API adapter. Public
 * pages import the repository functions, not these arrays directly, so the
 * storage layer can change without rewriting page components.
 */
export const editorialItems: EditorialItem[] = [];

/**
 * Heads of institution, taken from each institution's own current website
 * (checked 25 Sep 2026). Replace with Content Desk people records when the
 * offices confirm through the information form.
 */
export const people: PersonRecord[] = [
  {
    id: 'poly-principal-dharmalingam',
    name: 'N. Dharmalingam',
    qualification: 'M.E.',
    role: 'Principal',
    institution: 'polytechnic',
    state: 'published',
    verification: 'VERIFIED',
    source: 'Principal’s Desk, maruthipolytechnic.com (checked 25 Sep 2026)',
  },
  {
    id: 'edu-principal-shanmugaboopathi',
    name: 'Dr. P. S. Shanmugaboopathi',
    qualification: 'M.Sc., M.Ed., M.Phil., Ph.D.',
    role: 'Principal',
    institution: 'college-of-education',
    activeFrom: '2017-01-12',
    state: 'published',
    verification: 'VERIFIED',
    photo: {
      src: '/images/education/principal-shanmugaboopathi.jpg',
      alt: 'Portrait of Dr. P. S. Shanmugaboopathi',
      caption: 'Portrait from the college’s official profile (archival photograph).',
      credit: 'https://maruthicollegeedu.org/images/principal_photo_new.jpg',
    },
    source: 'Principal and Profiles pages, maruthicollegeedu.org (rechecked 25 Dec 2026); the 26 July 2026 convocation report names him as Principal. The official-profile portrait is older (EXIF 2016). Current appointment and updated portrait requested from the office.',
  },
];
