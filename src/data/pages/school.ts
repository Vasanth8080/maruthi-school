/**
 * Maruthi Matriculation Higher Secondary School — Content pages.
 */
import type { PageContent } from './types';
import { hostelFacilityBlock } from '../hostel';
import { photos } from '../media';
import { schoolHistory } from '../schoolStatus';
import { site } from '../site';

// Published cross-site pathway links use working production aliases until the
// group custom-domain cutover. Recheck destinations then.
const inst = 'school' as const;
const enquiry = { label: 'Admission Enquiry', href: '/admissions/#enquire' };
const visit = { label: 'Visit the school', href: '/contact/' };

export const schoolPages: Record<string, PageContent> = {
  about: {
    path: '/about/',
    title: 'Why Maruthi School',
    description:
      'Why families around Attur choose Maruthi School: classes of about 30, the Tamil Nadu Matriculation curriculum, Maruthi’s own STEM lab and one school from Pre-KG to Class 12.',
    heading: 'A school where your child is known',
    lede: 'Strong Matriculation fundamentals, our own curriculum-integrated STEM lab and personal attention in classes of about 30, from a child’s first school day to Class 12.',
    photo: photos.schoolStudentsHero,
    photoPos: '50% 18%',
    institution: inst,
    primary: enquiry,
    secondary: visit,
    blocks: [
      {
        kind: 'cards',
        title: 'What makes Maruthi different',
        cols: 3,
        items: [
          {
            title: 'Our own STEM lab',
            text: 'Maruthi built its own STEM lab and uses it in regular lessons, so children try out ideas in science and mathematics, not only read about them.',
            href: '/facilities/#stem-lab',
          },
          {
            title: 'A broader learning experience',
            text: 'Children learn to understand ideas, communicate clearly, solve problems and relate subjects to their lives while following the Tamil Nadu Matriculation curriculum.',
            href: '/academics/',
          },
          {
            title: 'Teachers who keep learning',
            text: 'Teachers plan each lesson around a clear goal, ask questions to check understanding and give feedback that shows the next step.',
            href: '/academics/#teacher-development',
          },
        ],
      },
      { kind: 'admissionBanner' },
      {
        kind: 'cards',
        title: 'What you can expect',
        cols: 3,
        items: [
          { title: 'About 30 children in a class', text: 'Teachers have more opportunity to check notebooks and listen to children read.' },
          { title: 'Good habits', text: 'Punctuality, a neat uniform, respect for teachers and friends, and finishing work on time.' },
          { title: 'Learning by doing', text: 'Young children learn through rhymes, stories, play and hands-on work, not only by copying from the board.' },
          { title: 'Confidence in English', text: 'Listening, speaking, reading and writing develop together, with opportunities to express ideas in their own words.' },
          { title: 'Steady academic progress', text: 'Regular written work, assessment, feedback and revision help teachers identify where a child needs more practice.' },
          { title: 'Preparation for what comes next', text: 'Life skills, values and age-appropriate digital awareness complement subject learning and public-exam preparation.' },
        ],
      },
      {
        kind: 'split',
        title: 'Teaching children from around Attur since 2001',
        paras: [
          schoolHistory,
          'Maruthi Matriculation Higher Secondary School is part of <a href="https://maruthiinstitutions.org/" target="_blank" rel="noopener">Maruthi Institutions</a>, run by Maruthi Educational Trust, founded in 1995.',
        ],
        photo: photos.schoolBuilding,
        link: { label: 'Mandatory Disclosures', href: '/mandatory-disclosure/' },
        variant: 'alt',
      },
      {
        kind: 'prose',
        title: 'From the Principal’s Desk',
        paras: [
          '“Every morning at Maruthi brings a new opportunity, not just to complete a syllabus, but to spark a question, encourage an experiment and help a young mind grow with confidence. While strong academics give students direction, it is curiosity, character and real-world experience that stay with them for life.”',
          '“Behind every successful student is a dedicated mentor. That is why we build our teaching team carefully, looking for educators who genuinely love to learn themselves and know how to pass that enthusiasm on to children. We view discipline not as strictness, but as guiding a child’s natural energy toward focus, responsibility and achievement.”',
          'Mrs. M. Suganthi, M.A., B.Ed., Principal',
        ],
      },
      {
        kind: 'cards',
        title: 'What we stand for',
        intro: 'Our motto is Empathy, Emulate, Excel. The school emblem shows a student climbing the steps in front of the globe, with the words “For better tomorrow”.',
        cols: 3,
        items: [
          { title: 'Vision', text: 'A community where all children feel loved, respected and encouraged to develop to their fullest potential.' },
          { title: 'Mission', text: 'High quality education and childcare in a safe, respectful and inclusive environment that builds a foundation for lifelong learning.' },
          { title: 'Values', text: 'Leadership, moral responsibility, excellence, innovation, partnership and hospitality.' },
        ],
      },
    ],
    cta: { headline: 'Ask about a seat for your child', text: 'Admission opens in April, and for Class 11 after the SSLC results.', primary: enquiry, secondary: visit },
  },

  kindergarten: {
    path: '/kindergarten/',
    title: 'Kindergarten (Pre-KG, LKG, UKG)',
    description:
      'Pre-KG, LKG and UKG at Maruthi Matriculation Higher Secondary School near Attur: play, stories, counting and early handwriting, in classes of about 30.',
    heading: 'A happy, gentle start to school',
    lede: 'Our early-years programme introduces language, number sense, curiosity, play and good habits together, in a class of about 30 children.',
    photo: photos.kgRoom,
    photoFrame: 'wide',
    photoPos: '50% 42%',
    institution: inst,
    primary: { label: 'Enquire about Pre-KG / LKG', href: '/admissions/#enquire' },
    secondary: visit,
    blocks: [
      {
        kind: 'split',
        title: 'Play, stories and counting',
        paras: [
          'In an illustrative activity, a child might sort objects by colour and size, describe a picture, count seeds or retell a story. Alongside early letters, numbers and handwriting, guided play builds language, number sense and coordination.',
          'Progress shows in small steps: a shy child starts to tell a story, or a child who counted by rote starts matching numbers to objects.',
        ],
        photo: photos.blueDay2,
      },
      { kind: 'admissionBanner' },
      {
        kind: 'cards',
        title: 'What your child learns in kindergarten',
        cols: 3,
        items: [
          { title: 'Talking and listening', text: 'Rhymes, stories and conversation help children speak up and listen carefully.' },
          { title: 'Letters and early reading', text: 'Children learn letters and sounds step by step, then read simple words.' },
          { title: 'Numbers', text: 'Counting, comparing and simple number work with objects, pictures and games.' },
          { title: 'Early handwriting', text: 'Holding the pencil, drawing lines and shapes, then forming letters and numbers.' },
          { title: 'Play and movement', text: 'Outdoor play and action songs build coordination and friendships.' },
          { title: 'Good habits', text: 'Greeting, sharing, waiting for a turn, keeping things tidy, and eating and washing on their own.' },
        ],
        variant: 'alt',
      },
      {
        kind: 'faq',
        title: 'Questions parents ask about Pre-KG and LKG',
        items: [
          { q: 'Which class should my child join?', a: 'For LKG, children must have completed 3 years of age by 31 July. For Pre-KG or UKG, tell us your child’s age and whether they have attended preschool, and the office will guide you.' },
          { q: 'My child has never been away from home. Will they cope?', a: 'Most children feel shy in the first few days. Teachers help them settle gently, and you can talk to the teacher about how your child is doing.' },
          { q: 'Can we visit before deciding?', a: 'Yes. Arrange a visit with the office to see the kindergarten classrooms and meet the teachers.' },
          { q: 'Is there a school bus near us?', a: 'Maruthi runs school buses to nearby towns and villages. Use the School Transport route finder, then call the transport desk to confirm your pickup stop.' },
        ],
        needs: ['school-kg-age', 'school-timings'],
      },
      {
        kind: 'sources',
        title: 'Learning in the early years',
        intro: 'For families interested in why learning through play matters.',
        items: [{ label: 'National Curriculum Framework for the Foundational Stage (2022)', href: 'https://www.education.gov.in/sites/upload_files/mhrd/files/NCF_for_Foundational_Stage_20_October_2022.pdf' }],
      },
      {
        kind: 'contact',
        title: 'Talk to us about your child',
        text: 'Call or WhatsApp with your child’s age in years and months and the class you are thinking of. The office will guide you and can arrange a visit.',
        whatsappText: 'Hello, I would like to know about Pre-KG / LKG admission at Maruthi School. My child’s age in years and months is ___; the class we are considering is ___.',
        variant: 'alt',
      },
    ],
  },

  primary: {
    path: '/primary/',
    title: 'Primary (Classes 1–5)',
    description: 'Classes 1–5 at Maruthi Matriculation Higher Secondary School: reading, writing, arithmetic, science and study habits, in classes of about 30.',
    heading: 'Strong basics that last a lifetime',
    lede: 'Classes 1 to 5 build confident English, conceptual mathematics, scientific curiosity and independent study habits alongside strong reading and handwriting.',
    photo: photos.schoolReading,
    institution: inst,
    primary: enquiry,
    secondary: visit,
    blocks: [
      {
        kind: 'cards',
        title: 'How the primary years build understanding',
        intro: 'Each year builds on what the child learnt the year before.',
        cols: 3,
        items: [
          { title: 'Reading with understanding', text: 'A child reads a story, then explains it in their own words or answers a question about it.' },
          { title: 'Neat, correct writing', text: 'Regular handwriting, spelling and sentence practice in the languages they study.' },
          { title: 'Numbers that make sense', text: 'Children work a problem with objects or pictures first, then with sums, such as the cost of a few familiar items.' },
          { title: 'Science and the world around', text: 'Observe plants, animals and familiar surroundings, ask questions and compare results. Our curriculum-integrated STEM lab supports practical exploration.', href: '/facilities/#stem-lab' },
          { title: 'Culture and community', text: 'Connect social learning with Indian heritage, everyday communities and shared responsibility.' },
          { title: 'Technology and logical thinking', text: 'Build age-appropriate digital awareness, follow instructions and think step by step.' },
          { title: 'Study habits', text: 'A daily routine of homework and revision. Children learn to organise their books and check their work.' },
          { title: 'Speaking up', text: 'Reciting, answering in class and taking part in programmes.' },
        ],
      },
      {
        kind: 'split',
        title: 'Learning that becomes visible',
        paras: [
          'A child who reads a story and can explain it in their own words shows understanding. A child who works out a familiar price problem using objects, a drawing or a calculation is connecting numbers with life. These are examples of the skills we aim to build.',
          'Teachers use questions, regular written work and feedback to see what a child understands and where further practice will help.',
        ],
        photo: photos.schoolStudentCorridor,
        link: { label: 'The Maruthi learning experience', href: '/academics/' },
        variant: 'alt',
      },
      {
        kind: 'links',
        title: 'Also useful',
        items: [
          { label: 'How the school works with parents', href: '/parents/', text: 'Talking to teachers and following your child’s progress.' },
          { label: 'Beyond marks', href: '/student-development/', text: 'Confidence and good habits.' },
          { label: 'School transport', href: '/transport/', text: 'Find your village or town in the routes shown online.' },
        ],
        variant: 'alt',
      },
    ],
    cta: { headline: 'Joining in Classes 1–5?', text: 'Ask us about a seat in your child’s class. Admission opens in April.', primary: enquiry, secondary: visit },
  },

  'middle-secondary': {
    path: '/middle-secondary/',
    title: 'Middle & Secondary (Classes 6–10)',
    description: 'Classes 6–10 at Maruthi Matriculation Higher Secondary School: subject depth in Classes 6–8, then steady preparation for the Class 10 (SSLC) public exam.',
    heading: 'Deeper subjects, steady preparation',
    lede: 'From Class 6 children learn to explain ideas, investigate problems and develop life skills. Classes 9 and 10 build the understanding and revision habits needed for the SSLC public exam.',
    photo: photos.schoolStudentCorridor,
    institution: inst,
    primary: enquiry,
    secondary: visit,
    blocks: [
      {
        kind: 'cards',
        title: 'Classes 6 to 8',
        cols: 3,
        items: [
          { title: 'Concepts and communication', text: 'Students learn to explain a science idea with an example, choose a method for a new maths problem and organise ideas clearly in English.' },
          { title: 'STEM in lessons', text: 'In the STEM lab a student might compare two solutions, test one and explain the result.', href: '/facilities/#stem-lab' },
          { title: 'Life skills', text: 'Giving an opinion politely, working towards a shared goal, planning study time and using phones and the internet sensibly.' },
          { title: 'Responsible independence', text: 'Students practise checking their own work, discussing different viewpoints and connecting social learning to Indian heritage and daily life.' },
        ],
      },
      {
        kind: 'cards',
        title: 'Classes 9 and 10',
        cols: 3,
        items: [
          { title: 'A steady revision routine', text: 'Unit tests and term exams show where each student is strong and what needs more practice.' },
          { title: 'Writing good answers', text: 'Students practise clear, well set-out answers for the public exam.' },
          { title: 'The SSLC public exam', text: 'Class 10 ends with the Tamil Nadu SSLC public exam. The school reports a 100% pass in 2024–25 and in 2025–26.' },
        ],
        needs: ['school-results'],
        variant: 'alt',
      },
      {
        kind: 'links',
        title: 'After Class 10',
        intro: 'In Class 10 we help students and parents choose the next step.',
        items: [
          { label: 'Higher Secondary at Maruthi', href: '/higher-secondary/', text: 'Continue to Classes 11–12 in the same school.' },
          { label: 'Diploma after Class 10', href: 'https://maruthi-polytechnic.vercel.app/after-10th/', text: 'A three-year engineering diploma at Maruthi Polytechnic College.' },
          { label: 'Diploma or Class 11?', href: 'https://maruthi-polytechnic.vercel.app/why-diploma/', text: 'Compare the routes after Class 10 before choosing.' },
          { label: 'Class 10 results', href: '/#results', text: 'See the school’s reported SSLC results and dated top scorers.' },
          { label: 'All pathways at Maruthi Group', href: 'https://maruthi-website.vercel.app/pathways/' },
        ],
      },
      {
        kind: 'sources',
        items: [
          { label: 'Directorate of Government Examinations, Tamil Nadu', href: 'https://dge.tn.gov.in/', note: 'SSLC and HSC public examinations' },
          { label: 'Tamil Nadu School Education Department', href: 'https://tnschools.gov.in/', note: 'syllabus and textbooks' },
        ],
      },
    ],
    cta: { headline: 'Joining in Classes 6–10?', text: 'Ask us about a seat in your child’s class. Admission opens in April.', primary: enquiry, secondary: visit },
  },

  'higher-secondary': {
    path: '/higher-secondary/',
    title: 'Higher Secondary (Classes 11–12)',
    description: 'Classes 11 and 12 at Maruthi Matriculation Higher Secondary School: four subject groups, the HSC public exam and the routes after school.',
    heading: 'Two years that shape what comes next',
    lede: 'Choose a Class 11 subject group with your next course in mind, build independent study habits and prepare steadily for the Class 12 HSC public examination.',
    photo: photos.schoolStudentsHero,
    photoFrame: 'wide',
    photoPos: '50% 0%',
    institution: inst,
    primary: enquiry,
    secondary: visit,
    blocks: [
      {
        kind: 'prose',
        title: 'Choosing a group',
        id: 'subject-groups',
        paras: [
          'Maruthi offers four groups in Classes 11 and 12.',
          'Tell us what your child enjoys, what they are good at and what they hope to study next. We will explain which groups fit.',
        ],
        needs: ['school-hsc-groups'],
      },
      {
        kind: 'cards',
        title: 'Think about the course after school',
        cols: 3,
        items: [
          { title: 'Engineering and technology', text: 'If your child enjoys maths and solving problems, compare Class 11 with a three-year diploma after Class 10.' },
          { title: 'Health and life sciences', text: 'Check which science subjects are required for the courses your child is considering.' },
          { title: 'Arts and other degrees', text: 'If your child leans towards languages, social subjects or teaching, ask the office what the Arts group covers.' },
        ],
        variant: 'alt',
      },
      {
        kind: 'cards',
        title: 'Class 11 and 12: subjects and exam preparation',
        cols: 3,
        items: [
          { title: 'Regular tests and revision', text: 'Students identify topics that need more practice, work through model questions and learn from feedback.' },
          { title: 'Independent study and application', text: 'Organise notes and revision, connect concepts with problems, and practise explaining answers clearly in writing.' },
          { title: 'Class 11 examinations', text: 'The 2026–27 public examination timetable includes Class 11 only for arrear candidates from earlier years. Regular Class 11 pupils do not sit that public examination.' },
          { title: 'Class 12 public exam', text: 'Higher Secondary ends with the Tamil Nadu HSC public exam in Class 12.' },
        ],
      },
      {
        kind: 'links',
        title: 'Routes after Class 12 at Maruthi Group',
        items: [
          { label: 'Direct second-year diploma', href: 'https://maruthi-polytechnic.vercel.app/after-12th/', text: 'Some Class 12 students can join the second year of a diploma, depending on the subjects they studied and DoTE rules. The Polytechnic office will check.' },
          { label: 'All pathways', href: 'https://maruthi-website.vercel.app/pathways/', text: 'See every route across the Maruthi Group.' },
        ],
        variant: 'alt',
      },
      {
        kind: 'sources',
        items: [
          { label: 'Directorate of Government Examinations, Tamil Nadu', href: 'https://dge.tn.gov.in/timetable.html', note: 'Current HSC and SSLC public examination timetable' },
          { label: 'Directorate of Technical Education, Tamil Nadu', href: 'https://dte.tn.gov.in/', note: 'diploma lateral entry rules' },
        ],
      },
    ],
    cta: { headline: 'Joining Class 11?', text: 'Bring your Class 10 mark sheet and we will talk through the groups with you.', primary: enquiry, secondary: visit },
  },
  academics: {
    path: '/academics/',
    title: 'Academics',
    description: 'How learning works at Maruthi School from Pre-KG to Class 12: the Tamil Nadu Matriculation curriculum, Maruthi’s own STEM lab and steady preparation for public exams.',
    heading: 'The Maruthi learning experience',
    lede: 'Understand the idea, try it out, then explain it. Lessons follow the Tamil Nadu Matriculation curriculum from Pre-KG to Class 12, with Maruthi’s own STEM lab built in.',
    photo: photos.schoolReading,
    institution: inst,
    primary: enquiry,
    secondary: visit,
    blocks: [
      {
        kind: 'steps',
        title: 'From a lesson to a skill',
        intro: 'The following example shows how an idea might be explored in an ordinary mathematics lesson.',
        items: [
          { title: 'Begin with something familiar', text: 'Compare two groups of objects to understand a number relationship.' },
          { title: 'Try a method', text: 'Represent the idea with a drawing, then use a mathematical expression.' },
          { title: 'Explain the answer', text: 'Ask the child why the method works, not only what the result is.' },
          { title: 'Use it again', text: 'Apply the idea to a different problem and check what needs more practice.' },
        ],
      },
      {
        kind: 'prose',
        title: 'Developing teachers as well as students',
        id: 'teacher-development',
        paras: [
          'A good lesson starts with a clear goal. The teacher explains it simply, asks questions to check understanding during the lesson and gives feedback that shows the child the next step.',
          'Resources from i-Matriq, part of <a href="https://discoverlearning.in/" target="_blank" rel="noopener">Discover Learning</a>, give teachers lesson plans, training and help with assessment. They support the Tamil Nadu Matriculation curriculum and do not replace it.',
        ],
      },
      {
        kind: 'cards',
        title: 'Subjects and how they are taught',
        cols: 3,
        items: [
          { title: 'English', text: 'Stories, discussion, reading and writing help children share their ideas clearly.' },
          { title: 'Mathematics', text: 'Children start with objects and pictures, then move to symbols, sums and solving problems on their own.' },
          { title: 'Science and STEM', text: 'In Maruthi’s own STEM lab children observe, test ideas and solve problems as part of their lessons.', href: '/facilities/#stem-lab' },
          { title: 'Social studies', text: 'Linked to India’s heritage, culture and the communities children know.' },
          { title: 'Technology', text: 'Using computers well, thinking step by step and staying safe online.' },
          { title: 'Life skills and exam preparation', text: 'Working together and making decisions in Classes 6–8, then regular revision and exam practice in Classes 9–12.' },
        ],
      },
      {
        kind: 'highlights',
        title: 'What runs through every class',
        items: [
          { title: 'Matriculation curriculum', text: 'The Tamil Nadu Matriculation curriculum, leading to the SSLC and HSC public exams.' },
          { title: 'Class size', text: 'About 30 children in a class, so teachers can check each child’s work.' },
          { title: 'Regular tests', text: 'So you and the teacher know early where your child needs help.' },
        ],
        variant: 'alt',
        needs: ['school-medium', 'school-timings'],
      },
      {
        kind: 'sources',
        title: 'Curriculum and examination information',
        intro: 'Official Tamil Nadu school education and examinations websites.',
        items: [
          { label: 'Tamil Nadu School Education Department', href: 'https://tnschools.gov.in/' },
          { label: 'Directorate of Government Examinations', href: 'https://dge.tn.gov.in/' },
        ],
      },
    ],
    cta: { headline: 'Questions about your child’s class?', primary: enquiry, secondary: visit },
  },

  'student-development': {
    path: '/student-development/',
    title: 'Beyond Marks',
    description: 'Beyond marks at Maruthi School: confidence, communication, discipline, creativity, responsibility and good character.',
    heading: 'Marks matter. So does the kind of person your child becomes.',
    lede: 'Maruthi develops academic understanding alongside confidence, communication, creativity, discipline and responsibility. Children learn to participate, cooperate and care for others.',
    photo: photos.schoolStudentCorridor,
    institution: inst,
    primary: enquiry,
    secondary: visit,
    blocks: [
      {
        kind: 'prose',
        title: 'Skills for school and everyday life',
        paras: [
          'From Classes 6 to 8, children work on study habits, teamwork, clear thinking and sensible use of phones and the internet.',
          'Students learn to listen to different viewpoints, take responsibility in a group, manage disagreements and keep trying when work is difficult.',
          'Our school motto is “Empathy, Emulate, Excel”, and the school emblem carries the words “For better tomorrow”.',
        ],
      },
      {
        kind: 'highlights',
        title: 'What we work on',
        items: [
          { title: 'Confidence', text: 'Speaking in class, reciting, and taking part in school programmes.' },
          { title: 'Communication', text: 'Listening carefully and expressing ideas clearly, in speech and in writing.' },
          { title: 'Discipline', text: 'Punctuality, neatness, finishing work on time and following rules.' },
          { title: 'Creativity', text: 'Drawing, craft, music and activities that let children make things.' },
          { title: 'Responsibility', text: 'Class duties, caring for their things and helping others.' },
          { title: 'Character', text: 'Honesty, respect for elders, teachers and friends, and kindness.' },
        ],
      },
      {
        kind: 'photos',
        title: 'Moments from campus life',
        photos: [
          { photo: photos.fancyDressLeaders, caption: 'Fancy dress: freedom fighters and leaders' },
          { photo: photos.pongalKolam, caption: 'Pongal kolam on the school ground' },
          { photo: photos.traditionalBoys, caption: 'Traditional dress day' },
        ],
        variant: 'alt',
        needs: ['school-activities', 'gallery-photos'],
      },
      { kind: 'links', items: [{ label: 'Activities & Sports', href: '/activities-sports/' }, { label: 'For parents', href: '/parents/' }] },
    ],
    cta: { headline: 'Come and see a school day', primary: visit, secondary: enquiry },
  },

  'activities-sports': {
    path: '/activities-sports/',
    title: 'Activities & Sports',
    description: 'Celebrations, sports and activities at Maruthi Matriculation Higher Secondary School.',
    heading: 'Room to play, perform and take part',
    lede: 'Festivals, sports and school programmes give children the chance to try new things, work as a team and discover what they are good at.',
    photo: photos.yogaDay,
    photoFrame: 'wide',
    photoPos: '50% 50%',
    photoCaption: 'Yoga Day under the open shed',
    institution: inst,
    primary: visit,
    secondary: enquiry,
    blocks: [
      {
        kind: 'photos',
        title: 'Across the Maruthi campus',
        photos: [
          { photo: photos.lifeKabaddi, caption: 'A Maruthi kabaddi team with a trophy' },
          { photo: photos.lifeFest, caption: 'A campus festival' },
        ],
      },
      {
        kind: 'photos',
        title: 'Campus moments',
        photos: [
          { photo: photos.fancyDressDoctors, caption: 'Fancy dress: doctors and scientists' },
          { photo: photos.fancyDressLeaders, caption: 'Fancy dress: freedom fighters and leaders' },
          { photo: photos.fancyDressUniforms, caption: 'Fancy dress: soldiers and police' },
          { photo: photos.blueDay, caption: 'Blue Day in class' },
          { photo: photos.greenDay, caption: 'Green Day in kindergarten' },
          { photo: photos.pongalKolam, caption: 'Pongal kolam on the ground' },
          { photo: photos.traditionalBoys, caption: 'Traditional dress day' },
          { photo: photos.graduationDay, caption: 'Kindergarten Graduation Day' },
          { photo: photos.tripGirls, caption: 'School trip by the sea' },
          { photo: photos.tripBoys, caption: 'School trip by the sea' },
        ],
      },
      {
        kind: 'editorial',
        title: 'Latest from the school',
        institution: inst,
        kinds: ['event', 'achievement', 'news', 'announcement', 'placement'],
        limit: 6,
        emptyText: 'School news and event photos will appear here as they are published.',
      },
    ],
  },

  facilities: {
    path: '/facilities/',
    title: 'Facilities',
    description: 'Classrooms and learning spaces at Maruthi Matriculation Higher Secondary School, on the Maruthi campus on NH 79 near Attur.',
    heading: 'A calm campus, close to home',
    lede: 'The school is part of the Maruthi campus on NH 79 at Manivizhundan South, with spacious buildings, open grounds and its own school buses.',
    photo: photos.schoolBuilding,
    photoFrame: 'wide',
    photoPos: '50% 55%',
    institution: inst,
    primary: visit,
    secondary: enquiry,
    blocks: [
      {
        kind: 'steps',
        id: 'stem-lab',
        title: 'Maruthi’s own STEM lab',
        intro: 'Maruthi built its own STEM lab and uses it in regular lessons, so students understand science and mathematics by trying things out.',
        items: [
          { title: 'Ask a question', text: 'An everyday question leads into the science or maths idea behind it.' },
          { title: 'Build and test', text: 'Students test an idea, watch what happens and think about what to change.' },
          { title: 'Explain and use it', text: 'They explain the result in their own words, then use it on a new problem.' },
        ],
      },
      {
        kind: 'photos',
        title: 'Around the school',
        photos: [
          { photo: photos.nurseryBuilding, caption: 'The nursery school building' },
          { photo: photos.campusGround, caption: 'The campus sports ground' },
          { photo: photos.campusAerialWide, caption: 'The wider Maruthi campus beside NH 79' },
          { photo: photos.buses, caption: 'Maruthi school and college buses' },
        ],
        needs: ['school-facilities'],
      },
      hostelFacilityBlock('school'),
      {
        kind: 'links',
        title: 'Planning the school day',
        items: [
          { label: 'Find your village or town', href: '/transport/#routes', text: 'Search the routes shown online and confirm your stop with the transport desk.' },
          { label: 'Mandatory disclosures', href: '/mandatory-disclosure/', text: 'School information and statutory documents.' },
          { label: 'Admissions', href: '/admissions/', text: 'Ask about class availability, fees and the papers needed before joining.' },
        ],
      },
    ],
    cta: { headline: 'Plan a visit', primary: visit, secondary: enquiry },
  },

  parents: {
    path: '/parents/',
    title: 'For Parents',
    description: 'How Maruthi School works with parents: talking to teachers, following your child’s progress and helping at home.',
    heading: 'You are part of your child’s learning',
    lede: 'Understand what your child is learning, speak with teachers about progress and build practical habits at home. School and family can work together at every stage.',
    photo: photos.parentsMeeting,
    institution: inst,
    primary: enquiry,
    secondary: visit,
    blocks: [
      {
        kind: 'prose',
        title: 'Ask about learning, not just marks',
        paras: [
          'When you visit, ask to see the STEM lab and ask the teachers which skills your child will work on at their stage.',
          'Look beyond the report card. Ask what your child can now explain, what they can do on their own and where they still need practice.',
        ],
      },
      {
        kind: 'list',
        title: 'Make parent-teacher conversations count',
        items: [
          'Which skill has my child improved since the last term?',
          'Where does my child need more practice: understanding, accuracy or confidence?',
          'Does my child participate, ask questions and work well with others?',
          'What is one useful thing we can do together at home before the next meeting?',
        ],
        style: 'bullet',
      },
      {
        kind: 'cards',
        title: 'Staying in touch with the school',
        cols: 3,
        items: [
          { title: 'Meet the teachers', text: 'Parents are welcome to talk to the class teacher about how their child is doing.' },
          { title: 'Follow progress', text: 'Test results and report cards show how your child is doing through the year.' },
          { title: 'Tell us early', text: 'If something is worrying your child, at school or at home, let the teacher know. Small problems are easier to solve early.' },
        ],
        needs: ['school-parent-communication'],
      },
      {
        kind: 'list',
        title: 'How you can help at home',
        style: 'bullet',
        items: [
          'Keep a fixed time each day for homework and reading.',
          'Look at your child’s notebooks and diary regularly.',
          'Make sure your child sleeps on time and comes to school every day, on time.',
          'Talk to your child about their day: what they learnt, and who they played with.',
        ],
        variant: 'alt',
      },
      {
        kind: 'prose',
        title: 'Contact the school office',
        paras: [
          'For questions about a current pupil, call <a href="tel:' + site.schoolOffice.tel + '">' + site.schoolOffice.display + '</a> or email <a href="mailto:' + site.schoolEmail + '">' + site.schoolEmail + '</a>.',
          'For a new admission, use the <a href="/admissions/#enquire">admission enquiry form</a>.',
        ],
      },
    ],
  },

  'student-support': {
    path: '/student-support/',
    title: 'Student Support',
    description: 'What happens when a child needs extra help at Maruthi School.',
    heading: 'When a child needs a little more help',
    lede: 'Every child finds something hard at some point. Smaller classes give teachers more opportunity to notice when a child needs help and suggest additional practice.',
    photo: photos.schoolReading,
    institution: inst,
    primary: enquiry,
    secondary: visit,
    blocks: [
      {
        kind: 'steps',
        title: 'How it usually works',
        items: [
          { title: 'The teacher notices', text: 'A notebook, an answer in class or a test can help identify where a child needs support.' },
          { title: 'Extra practice', text: 'A clearer example, guided practice or feedback can help the child build understanding step by step.' },
          { title: 'Parents are told', text: 'The teacher talks to the parents so school and home can help together.' },
        ],
        needs: ['school-support'],
      },
      { kind: 'contact', text: 'If you are worried about your child’s learning, talk to us before admission. We will be honest about how we can help.', variant: 'alt' },
    ],
  },

  transport: {
    path: '/transport/',
    title: 'School Transport',
    description: 'Maruthi school buses: check whether a bus serves your area near Attur and Thalaivasal.',
    heading: 'Is there a school bus near you?',
    lede: 'Maruthi runs its own buses from nearby towns and villages. Search the published routes for your area, then confirm the pickup stop with the transport desk.',
    photo: photos.buses,
    institution: inst,
    primary: { label: 'Find your stop', href: '#routes' },
    secondary: enquiry,
    blocks: [
      { kind: 'transport', id: 'routes', title: 'Bus routes', needs: ['transport-times', 'transport-fees'] },
      {
        kind: 'prose',
        id: 'route-enquiry',
        title: 'Confirm your pickup stop',
        paras: [
          'Call the transport desk on <a href="tel:' + site.transportDesk.tel + '">' + site.transportDesk.display + '</a> with your area and the class your child is joining. Ask about the pickup time and current transport fee. No name or full address is needed.',
          'For a new admission, use the <a href="/admissions/#enquire">admission enquiry form</a> and include the area you need a bus from.',
        ],
        variant: 'alt',
      },
    ],
  },
};
