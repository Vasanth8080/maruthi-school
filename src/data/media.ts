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

  // Photos from the school team (Dec 2026).
  kgRoom: p('school/team/kg-room.webp', 'Kindergarten children at curved, colourful tables in a bright Maruthi classroom'),
  blueDay: p('school/team/blue-day.webp', 'A Maruthi class in blue for Blue Day, with their teachers, in front of a decorated blackboard'),
  blueDay2: p('school/team/blue-day-2.webp', 'Young Maruthi pupils in blue holding paper fish for Blue Day, with their teacher'),
  greenDay: p('school/team/green-day.webp', 'Kindergarten girls in pale green dresses for Green Day, with their teacher'),
  yogaDay: p('school/team/yoga-day.webp', 'Rows of Maruthi pupils doing yoga on mats under the open shed for Yoga Day'),
  fancyDressDoctors: p('school/team/fancy-dress-doctors.webp', 'Pupils in fancy dress as doctors and scientists, one holding an E=mc² sign'),
  fancyDressLeaders: p('school/team/fancy-dress-leaders.webp', 'Pupils dressed as freedom fighters and national leaders for fancy dress day'),
  fancyDressUniforms: p('school/team/fancy-dress-uniforms.webp', 'Boys dressed as soldiers and police officers for fancy dress day'),
  pongalKolam: p('school/team/pongal-kolam.webp', 'Girls and teachers around a large Pongal kolam drawn on the school ground'),
  traditionalBoys: p('school/team/traditional-day-boys.webp', 'Older boys in veshti and traditional shirts on the school ground'),
  graduationDay: p('school/team/graduation-day.webp', 'Kindergarten graduates on the Graduation Day stage with their certificates'),
  tripGirls: p('school/team/trip-girls.webp', 'Maruthi girls in uniform on a school trip, gathered on steps by the sea'),
  tripBoys: p('school/team/trip-boys.webp', 'Maruthi boys in uniform on a school trip, gathered on steps by the sea'),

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
