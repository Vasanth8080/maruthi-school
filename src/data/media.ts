export interface Photo {
  src: string;
  alt: string;
  srcset?: string;
}

const p = (src: string, alt: string): Photo => ({ src: `/images/${src}`, alt });

export const photos = {
  campusAerialFront: p('campus/aerial-front.webp', 'Aerial view of the Maruthi campus buildings and grounds, with hills in the background'),
  campusMain: p('campus/main-building.webp', 'Maruthi campus building with palm trees and lawns'),
  campusAerialWide: p('campus/aerial-wide.webp', 'Aerial view of the Maruthi campus on NH 79 near Attur'),
  campusAerialBuses: p('campus/aerial-buses.webp', 'Aerial view of the campus with the Maruthi school and college buses'),
  buses: p('campus/buses.webp', 'Row of Maruthi school and college buses on campus'),
  lobby: p('campus/lobby.webp', 'Reception lobby in a Maruthi campus building'),
  corridor: p('campus/corridor.webp', 'Covered walkway beside a garden on the Maruthi campus'),
  entrance: p('campus/entrance-road.webp', 'Campus entrance from the highway'),

  schoolBuilding: p('campus/aerial-front.webp', 'Aerial view of Maruthi Matriculation Higher Secondary School building and grounds'),
  schoolStudents: p('school/students-group.webp', 'Maruthi school students in uniform'),
  schoolStudentsHero: p('school/students-group-hero.webp', 'Five Maruthi school students in uniform, smiling with arms folded'),
  schoolReading: p('school/students-reading.webp', 'School students reading together at a desk'),
  schoolStudentCorridor: p('school/student-corridor.webp', 'A smiling school student giving a thumbs-up in a corridor'),
  parentsMeeting: p('school/parents-meeting.webp', 'Parents attending a meeting at Maruthi'),

  lifePongal: p('life/pongal.webp', 'Students and staff celebrating Pongal on campus'),
  lifeKabaddi: p('life/kabaddi.webp', 'Maruthi kabaddi team receiving a trophy'),
  lifeFest: p('life/fest.webp', 'Large crowd of students at a Maruthi campus festival'),

  treePlanting: p('campus/tree-planting.webp', 'Staff and guests planting a tree on the Maruthi campus'),
  campusGround: p('campus/aerial-ground.webp', 'Aerial view of the campus sports ground and main building, with hills behind'),
  nurseryBuilding: p('school/nursery-building.webp', 'The Maruthi nursery school building'),
  founders: p('about/founders.webp', 'Portraits of the founders of Maruthi Educational Trust'),
} as const;

export const logos = {
  group: '/images/logos/group-240.png',
  groupMark: '/images/logos/group-mark.webp',
  groupOnDark: '/images/logos/group-on-dark-240.png',
  school: '/images/logos/school-200.webp',
} as const;

export const ogImage = '/images/og/maruthi-school.jpg';
export const ogImageAlt = 'Four Maruthi School pupils in uniform reading together at a desk';
