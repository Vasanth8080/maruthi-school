/**
 * Everything the site still needs from the institutions before it can be
 * called complete and correct. Pages reference these ids; production shows
 * nothing for a missing fact, preview builds show a "Pending" note, and
 * scripts/content-status.mjs turns this list into the checklist handed to
 * the Trust office.
 *
 * When a detail arrives: put the fact in the right data file (records.ts,
 * institutions.ts, programmes.ts, site.ts…) as VERIFIED with its source, then
 * delete the need here.
 */

export type NeedArea = 'Group' | 'School' | 'Polytechnic' | 'College of Education' | 'Hotel Management';
export type NeedPriority = 'Before launch' | 'Soon after launch' | 'When available';

export interface Need {
  id: string;
  area: NeedArea;
  what: string;
  /** Why the site needs it / what goes wrong without it. */
  why: string;
  /** Who can supply it and in what form. */
  from: string;
  priority: NeedPriority;
}

const n = (id: string, area: NeedArea, priority: NeedPriority, what: string, why: string, from: string): Need => ({ id, area, what, why, from, priority });

export const needs: Need[] = [
  // GROUP
  n('contact-phones', 'Group', 'Soon after launch', 'Confirm the common enquiry line, four distinct admission lines and management office number. Historical landlines 04282 230400/230580 are not currently displayed', 'The draft uses the common placeholder for admissions and a non-dialable management placeholder; do not publish unconfirmed numbers.', 'Trust office'),
  n('whatsapp', 'Group', 'Before launch', 'Confirm +91 97511 33133 is WhatsApp-enabled and watched by the admissions team', 'The common number is also the temporary admissions destination; confirm actual monitoring and independently configured WhatsApp destinations for each institute.', 'Admissions office'),
  n('office-hours', 'Group', 'Before launch', 'Confirm current office hours; website now asks visitors to arrange a visit', 'Families plan visits around these hours.', 'Trust office'),
  n('google-listing', 'Group', 'Soon after launch', 'Claim/clean up the Google Maps listings: one "Maruthi Group of Institutions" listing plus one per institution, all with the same PIN 636 121 and phone numbers', 'Google shows PIN 636112 and a different landline on some listings, and one listing name says "Best Polytechnic College in Salem" (a claim the IA forbids).', 'Whoever manages the Google Business Profile'),
  n('trust-leadership', 'Group', 'Before launch', 'Confirm the current Trust office-bearers. The two official sites disagree: maruthicollegeedu.org (Profiles) lists M. Ramasamy (Chairman), S. Sivaprakasam (Vice-Chairman), S. S. Prabu (Secretary), R. Elango (Joint Secretary), S. Rajavel (Treasurer); maruthipolytechnic.com (Management) lists I. Selvam (Chairman), A. Govindasamy (Secretary), P. R. Raja (Treasurer), M. Ramasamy (Vice-Chairman), R. Elango (Joint Secretary). Send the current list, photos and a short message for each', 'Names are not published until the Trust confirms which list is current.', 'Trust office'),
  n('founders-names', 'Group', 'Before launch', 'Names of the founders shown in the "Our honorable founders" photo, and the year each role began', 'The founders photo currently has no names.', 'Trust office'),
  n('vision-mission', 'Group', 'Before launch', 'The Trust\'s approved vision and mission wording (if one exists)', 'We will not write a vision statement on the Trust\'s behalf.', 'Trust office'),
  n('institution-years', 'Group', 'Before launch', 'Year each institution started. Found so far: Polytechnic 1996–97 (maruthipolytechnic.com; AICTE approval order 1996–97), College of Education 2007 with an intake of 100 (maruthicollegeedu.org). Still needed: School, Hotel Management, and the Teacher Training Institute if it existed', 'Needed for the Milestones timeline.', 'Trust office — dates from approval letters'),
  n('closed-institutions', 'Group', 'Before launch', 'Years of operation and current status of Shreemaruthi Polytechnic College, Sri Jay Maruthi Polytechnic College and Maruthi Teacher Training Institute (D.T.Ed)', 'These appear only as history. We must describe them accurately and never send their students to the active polytechnic.', 'Trust office'),
  n('transport-routes', 'Group', 'Before launch', 'Bus routes for 2026–27: route, villages and towns covered, approximate pickup time, which institutions use each bus, transport contact. (maruthipolytechnic.com lists about 40 bus areas — e.g. Attur town, Thammampatti, Chinnasalem, Vazhapadi, Thalaivasal side villages — but the list is undated)', 'Routes are not published until the current list is confirmed.', 'Transport in-charge'),
  n('transport-fees', 'Group', 'When available', 'Whether transport is charged separately, and how fees are communicated (no amounts will be published unless you want them)', 'Parents ask this first.', 'Accounts office'),
  n('hostel', 'Group', 'Before launch', 'Confirm current capacity and vacancies by school/college arrangements and boys/girls; room types, supervision and warden/enquiry contacts, fees and application process, meal arrangements, rules, daily routines, travel arrangements and genuine dated hostel photos', 'The Trust confirmed separate hostel arrangements for school pupils and college/institute students, and separate accommodation for boys and girls on 25 December 2026. Current operational details remain to be confirmed.', 'Trust office'),
  n('scholarship-desk', 'Group', 'Soon after launch', 'Fee concessions are decided case by case (confirmed December 2026). Still needed: who a family should speak to, and which government scholarships the office helps with', 'Families need one person to ask.', 'Accounts / scholarship office'),
  n('student-support-cells', 'Group', 'Before launch', 'Current members and contact for the anti-ragging committee, grievance redressal committee, Internal Complaints Committee and SC/ST committee of each college (maruthipolytechnic.com lists these committees with older student members), plus the student counsellor', 'AICTE and NCTE expect these to be public; parents look for them.', 'Principals'),
  n('events-calendar', 'Group', 'Soon after launch', 'Upcoming events for 2026–27 (date, institution, title, one line, open to parents/public?)', 'The Events page is empty without them.', 'Each institution office'),
  n('news-items', 'Group', 'Soon after launch', 'News from the last 12 months: date, institution, headline, 2–3 sentences, 1–3 photos (placement drives, expos, sports, school events, seminars)', 'The News page and home-page news band stay hidden until at least three verified items exist.', 'Each institution office'),
  n('achievements', 'Group', 'Soon after launch', 'Student and staff achievements with year, level (district/state/national), event name, and written consent to name the student', 'Achievements must be dated and consented before publishing.', 'Each institution office'),
  n('alumni-stories', 'Group', 'When available', '3–6 alumni stories: name, course and passing year, current job/study, a 2–3 sentence quote, photo, written consent', 'The IA requires real, consented stories only.', 'Alumni coordinator'),
  n('gallery-photos', 'Group', 'Soon after launch', 'Recent real photos for each institution (labs, classrooms, kitchens, library, sports, events) with a one-line caption and year', 'Several pages use placeholders or reuse the same few photos.', 'Each institution office'),
  n('prospectus', 'Group', 'Soon after launch', 'Current prospectus / brochure PDFs and application forms (if paper forms are used)', 'The Downloads page only has placement reports today.', 'Admissions office'),
  n('privacy-contact', 'Group', 'Before launch', 'Name and email of the person who handles requests about personal data (for the Privacy Policy)', 'Required by the Digital Personal Data Protection Act, 2023.', 'Trust office'),
  n('enquiry-backend', 'Group', 'Before launch', 'Where web enquiries should go: WhatsApp only (today), email, or a Google Sheet', 'Decides how the enquiry form is wired.', 'Trust office'),
  n('group-stats', 'Group', 'When available', 'Headline numbers you are happy to publish, each with year and source (e.g. students enrolled 2026–27 per institution)', 'The IA forbids any number without its year and source, so the stats row is hidden.', 'Trust office'),

  // SCHOOL
  n('school-medium', 'School', 'Before launch', 'Medium of instruction (English / Tamil / both) for each stage', 'Basic question every parent asks.', 'School office'),
  n('school-hsc-groups', 'School', 'Before launch', 'The four Class 11–12 groups (Biology, Computer Science, Science, Arts) are now shown. Send the subjects in each group and the seats per group for 2026–27', 'Parents compare groups by their subjects.', 'School office'),
  n('school-kg-age', 'School', 'Before launch', 'The LKG rule (3 years completed as on 31 July) is now shown. Send the age rules for Pre-KG, UKG and Class 1', 'Kindergarten parents need this to know if their child is eligible.', 'School office'),
  n('school-timings', 'School', 'Soon after launch', 'School timings per stage and the academic calendar (term dates, exam months)', 'Useful for parents; nothing published yet.', 'School office'),
  n('school-facilities', 'School', 'Before launch', 'List of facilities that exist today (science labs, computer lab, library, playground, smart classrooms, etc.) with photos', 'We only list facilities you confirm.', 'School office'),
  n('school-activities', 'School', 'Soon after launch', 'Activities and sports actually offered (clubs, NCC/NSS/Scouts, sports teams, competitions) with photos', 'The Activities page stays general until confirmed.', 'School office / PE teacher'),
  n('school-parent-communication', 'School', 'Soon after launch', 'How the school communicates with parents: parent–teacher meetings (how often), report cards, diary, app or WhatsApp groups', 'The For Parents page describes only confirmed channels.', 'School office'),
  n('school-support', 'School', 'Soon after launch', 'What happens when a child struggles: remedial classes, counselling, special educator, extra coaching for board exams', 'The Student Support page stays general until confirmed.', 'Principal'),
  n('school-wayfinding', 'School', 'Before launch', 'How a visitor reaches the school from NH 79: which gate or road, landmarks, a photo of the route, and where Maruthi signage stands. Also where the Google Maps pin for the school lands', 'Visitors should reach the school without phoning for directions.', 'School office / Principal'),
  n('school-sample-photos', 'School', 'Before launch', 'Four photos to replace the sample ones on the School page: a Pre-KG child colouring in our classroom; one of our teachers beside one child with a notebook; two primary children in uniform writing; our children playing on the campus. Take them in daylight, with parents\' written permission', 'The page shows stock photos marked "Sample photo" until these arrive (src/data/samplePhotos.ts).', 'School office'),
  n('school-photos-monthly', 'School', 'Soon after launch', 'A few fresh photos of school life each month (classes, assemblies, sports, events), with parents\' permission for any child shown', 'Regular photos and news show a school that is busy and growing.', 'School office'),
  n('school-results', 'School', 'When available', 'The 100% Class 10 result for 2024–25 and 2025–26 is now shown. Send the number of students, the toppers with marks and permission to name them, and the Class 12 results by year', 'Results show best with names, marks and year.', 'School office'),
  n('school-stories', 'School', 'When available', 'Parent and student stories with written consent', 'Stories page is empty until supplied.', 'School office'),
  n('rte-participation', 'School', 'Soon after launch', 'Whether the school admits students under the RTE 25% quota and at which entry class', 'Parents ask; we only describe the government process.', 'School office'),

  // POLYTECHNIC
  n('poly-dote-code', 'Polytechnic', 'Before launch', 'DoTE code 508 is in the official directory; confirm current-session SBTET affiliation and supply its current official record', 'Students search by college code.', 'Polytechnic office'),
  n('poly-lab-photos', 'Polytechnic', 'Before launch', 'Original photos of students using each branch’s labs. Project, visit and internship photos arrived on 28 Dec 2026; still missing: Civil and Computer project photos, a Civil visit photo, and internship photos for EEE, ECE, Computer and Civil', 'The lab photos on the site come from maruthipolytechnic.com and are undated.', 'Heads of department'),
  n('poly-iti-trades', 'Polytechnic', 'Soon after launch', 'Which ITI trades the college accepts for direct second-year entry into each branch', 'ITI students need this to know which branch they can join.', 'Polytechnic office'),
  n('poly-placement-2324', 'Polytechnic', 'Before launch', 'Placement figures: the office checklist (Dec 2026) gives 2023–24: 168 eligible, 138 placed; 2024–25: 250 eligible, 200 placed; 2025–26: 256 eligible, 179 placed, with four employers each year. The published reports say 209 for 2023–24 (a copy of 2022–23) and 215 for 2024–25. Confirm which figures are right, and what "total offers" (6, 4, 4) means', 'Until then 2023–24 stays hidden and the published 2024–25 report stays as it is.', 'Placement cell'),
  n('poly-placement-2122', 'Polytechnic', 'When available', 'Corrected placement report for 2021–22: the table on maruthipolytechnic.com says 338 but its company rows add up to 322. For 2016–17 it says 262 and the rows add up to 264', 'Gap in the year-by-year record.', 'Placement cell'),
  n('poly-higher-study', 'Polytechnic', 'Before launch', 'The office gave B.E./B.Tech counts for three batches at Anna University, PSG Tech, VIT, CIT and Kumaraguru (now on Diploma to Engineering). Still to confirm for the homepage: College of Engineering Guindy and Sri Sairam Engineering College from the Instagram posters, the 1,000+ joined B.E. count, and one student’s quote with name and written permission', 'The homepage shows 2025 counselling examples instead of claiming Maruthi alumni destinations until these are verified.', 'Polytechnic office'),
  n('poly-lateral-entry', 'Polytechnic', 'When available', 'How many of our diploma holders joined B.E./B.Tech through lateral entry each year, with the colleges where possible', 'The homepage shows engineering as an equal road to a job, but has no figure for it until then.', 'Polytechnic office'),
  n('poly-placement-eligible', 'Polytechnic', 'When available', 'Eligible (final-year) students for each year in the published reports. The office checklist gives eligible numbers for 2023–24 to 2025–26, but its placed numbers differ from the reports (see poly-placement-2324)', 'Placed-only counts are less meaningful to parents.', 'Placement cell'),
  n('edu-fire-noc', 'College of Education', 'Before launch', 'Renew and publish the fire certificate: the one on maruthicollegeedu.org was valid until 1 May 2023. The bank deposit receipt there also shows a June 2026 maturity date', 'Statutory documents on the college site should be current.', 'College office'),
  n('hotel-why', 'Hotel Management', 'Before launch', 'What makes the hospitality training programme worth choosing: training kitchen and service room photos, trainers and experience, industry visits or internships, recent graduate outcomes and the exact award issuer', 'The page can only argue from facts we hold.', 'Head of institute'),
  n('poly-principal', 'Polytechnic', 'Soon after launch', 'The 2026–27 staff list confirms N. Dharmalingam, M.E. as Principal (28 years 7 months of experience). Send an updated portrait and a short welcome note when available', 'The portrait on the site is an older official-profile photo.', 'Polytechnic office'),
  n('edu-principal', 'College of Education', 'Soon after launch', 'Principal Dr. P. S. Shanmugaboopathi (in charge since 12 Jan 2017, per maruthicollegeedu.org) is now shown. Confirm he is current, and send a photo and a short welcome note', 'Parents and applicants look for the head of the college.', 'College office'),
  n('school-principal', 'School', 'Before launch', 'Mrs. M. Suganthi, M.A., B.Ed. is now shown as Principal, with lines from her message. Send her portrait as a photo file (the one in the team’s mock site), and the correspondent’s name if there is one', 'A face beside the message builds trust with parents.', 'School office'),
  n('hotel-head', 'Hotel Management', 'Soon after launch', 'Name and qualification of the head of the hotel management institute', 'No public source names the head of the institute.', 'Institute office'),
  n('poly-contacts', 'Polytechnic', 'Soon after launch', 'Confirm the polytechnic mobile (+91 98438 08105) and emails (maruthipolytechnic@gmail.com, maruthipolytechnic@yahoo.com) listed on maruthipolytechnic.com', 'Direct contacts for diploma applicants.', 'Polytechnic office'),
  n('poly-clubs', 'Polytechnic', 'When available', 'Are the NSS, Youth Red Cross and Red Ribbon Club units still active? Recent activities with dates and photos', 'maruthipolytechnic.com describes these units; we only mention what is active.', 'Polytechnic office'),

  // COLLEGE OF EDUCATION
  n('edu-ncte-med', 'College of Education', 'Before launch', 'Current-session approval, TNTEU affiliation and sanctioned intake for B.Ed and M.Ed, separately from seats available. Historical NCTE continuation-order scans (29 Nov 2021) and TNTEU June 2026 exam centre listing are already available; no need to resend them', 'Needed to show seat numbers.', 'College office'),
  n('edu-contacts', 'College of Education', 'Soon after launch', 'Confirm the college’s own phone (04282 230 880) and emails (maruthi.coe@gmail.com, admin@maruthicollegeedu.org) listed on maruthicollegeedu.org are still in use', 'Direct contacts for B.Ed/M.Ed applicants.', 'College office'),
  n('edu-practice-schools', 'College of Education', 'Soon after launch', 'Schools where student-teachers did their actual internship (names, government/private, distance) in the last year; historical Ennum Ezhuthum and NAS stories are already available', 'The Teaching Practice page stays general until confirmed.', 'Principal'),
  n('edu-facilities', 'College of Education', 'Soon after launch', 'Newer photos of the labs with students at work; existing undated facility photographs have already been recovered', 'The Facilities page now uses the photos from the college website, which are undated.', 'College office'),
  n('edu-faculty', 'College of Education', 'Before launch', 'Current faculty list (name, designation, qualification, subject). The college website only has B.Ed and M.Ed staff lists from 2023', 'Faculty page and NCTE compliance.', 'College office'),
  n('edu-optional-subjects', 'College of Education', 'Soon after launch', 'Pedagogy (teaching) subjects offered in B.Ed (e.g. Tamil, English, Maths, Physical Science, Biological Science, History, Geography, Computer Science)', 'Applicants choose based on their degree subject.', 'College office'),
  n('edu-med-research', 'College of Education', 'Soon after launch', 'Actual M.Ed dissertation topics, supervision and recent research colloquia or fieldwork examples with dates and photos; published curriculum is already available', 'Shows how this college delivers M.Ed research and practice beyond the university framework.', 'College office'),
  n('edu-outcomes', 'College of Education', 'When available', 'Where recent graduates went (school appointments, TET passes, higher study) with year and consent', 'The Careers page only describes routes, not results, until then.', 'College office'),

  n('trust-office-bearers', 'Group', 'Before launch', 'Current Chairman, Secretary and Treasurer of the Trust. The college websites show different names', 'The Leadership page names none of them until this is settled.', 'Trust office'),

  // HOTEL MANAGEMENT
  n('hotel-ivsce', 'Hotel Management', 'Before launch', 'Exact programme/award title, awarding body (including what "IVSCE" stands for if applicable), current recognition/affiliation documents if applicable, sample certificate and scope of award', 'The site uses neutral hospitality training programme language until the award and issuer are documented; do not claim recognition or equivalence without proof.', 'Institute office — copy of affiliation/recognition'),
  n('hotel-entry', 'Hotel Management', 'Before launch', 'Class 8 pass or above may enquire with family. Confirm actual admission eligibility, minimum age, duration (institution reports two years), written fees, timetable, supervision and school-continuation arrangements', 'Parents of a Class 8 student will ask how it fits with school.', 'Institute office'),
  n('hotel-facilities', 'Hotel Management', 'Before launch', 'Photos and list of training spaces: kitchen, bakery, restaurant/service area, housekeeping room, front-office desk', 'No training-space photos exist on the old site.', 'Institute office'),
  n('hotel-internships', 'Hotel Management', 'Soon after launch', 'Hotels/restaurants used for internships or industrial exposure in the last two years, with dates', 'Careers and workplace-readiness pages need real examples.', 'Institute office'),
  n('hotel-outcomes', 'Hotel Management', 'When available', 'Where recent students work now (employer, role, year) with consent', 'Student Stories page is empty until supplied.', 'Institute office'),
  n('hotel-sample-photos', 'Hotel Management', 'Before launch', 'Eleven photos to replace the sample ones: (1) a trainer showing a line of students how to plate food; (2) four or five students working at one counter; (3) a student cutting vegetables; (4) a student cooking at a stove; (5) a table laid by students; (6) a student serving; (7) a bed made by students with folded towels; (8) a finished practice room; (9) a student at the practice front desk; (10) students serving food at a function; (11) the whole batch in uniform. Daylight, clean uniforms, permission from every student (and from parents if under 18)', 'The hotel pages show stock photos marked "Sample photo" until these arrive (src/data/samplePhotos.ts).', 'Institute office'),
  n('skill-courses', 'Group', 'Soon after launch', 'The present website lists short skill courses (tailoring, four-wheeler mechanic, basic electrical training). Do they still run? If yes: length, who can join, dates', 'The new site leaves them out until confirmed.', 'Trust office'),
];

export const needById = (id: string): Need => {
  const found = needs.find((x) => x.id === id);
  if (!found) throw new Error(`Unknown need id: ${id}`);
  return found;
};
