/**
 * Maruthi Matriculation Higher Secondary School — Content pages.
 */
import type { PageContent } from './types';
import { hostelFacilityBlock } from '../hostel';
import { photos } from '../media';
import { schoolHistory } from '../schoolStatus';

const inst = 'school' as const;
const enquiry = { label: 'Admission Enquiry', href: '/admissions/#enquire' };
const visit = { label: 'Visit the school', href: '/contact/' };

export const schoolPages: Record<string, PageContent> = {
  about: {
    path: '/about/',
    title: 'Why Maruthi School',
    description:
      'Why families around Attur choose Maruthi School: classes of about 30, individual care, strong basics, good handwriting, discipline and learning by doing.',
    heading: 'A school where your child is known',
    lede: 'From a child’s first steps in Pre-KG to the choices they make after Class 10 and 12, the aim is the same: strong fundamentals, personal attention and the confidence to move forward.',
    photo: photos.schoolReading,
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
            title: 'STEM is part of the curriculum',
            text: 'We made an early investment in our own STEM lab so practical exploration would be part of school learning, not simply an occasional demonstration.',
            href: '/facilities/#stem-lab',
          },
          {
            title: 'A broader academic approach',
            text: 'Children learn to communicate, reason, solve problems and connect ideas to daily life. Internationally informed methods and Indian knowledge enrich their Matriculation education.',
            href: '/academics/',
          },
          {
            title: 'Teaching that keeps improving',
            text: 'Teacher development brings lesson-planning resources, purposeful questions, active learning and feedback into focus. The aim is a child who participates, understands and grows.',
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
          { title: 'About 30 children in a class', text: 'We keep classes to about 30 at most, so the teacher can see every child’s notebook and hear every child read.' },
          { title: 'Care for each child', text: 'Teachers get to know each child (who is shy, who needs more time, who is ready for more) and guide them accordingly.' },
          { title: 'Strong basics', text: 'Reading, writing, numbers and understanding come first. Everything later is built on them.' },
          { title: 'Good handwriting', text: 'Children practise forming letters and numbers neatly from the early years. Clear handwriting helps in every exam.' },
          { title: 'Discipline and good habits', text: 'Punctuality, neat uniforms, respect for teachers and friends, and finishing work on time. These habits last.' },
          { title: 'Learning by doing', text: 'Young children learn through activities, rhymes, stories, play and hands-on work, not only by copying from the board.' },
        ],
      },
      {
        kind: 'split',
        title: 'Teaching children from around Attur since 2001',
        paras: [
          schoolHistory,
          'For families around Attur and Thalaivasal, a school close to home makes regular teacher conversations and participation in school life easier. Maruthi Matriculation Higher Secondary School is part of <a href="https://maruthiinstitutions.org/" target="_blank" rel="noopener">Maruthi Institutions</a>, established by Maruthi Educational Trust (est. 1996).',
        ],
        photo: photos.schoolBuilding,
        link: { label: 'Mandatory Disclosures', href: '/mandatory-disclosure/' },
        variant: 'alt',
      },
      {
        kind: 'cards',
        title: 'What we stand for',
        intro: 'Our motto is Empathy, Emulate, Excel. The school emblem shows a student climbing the steps in front of the globe, with the words “For better tomorrow”.',
        cols: 3,
        items: [
          { title: 'Vision', text: 'A community where all children feel loved, respected and encouraged to develop to their fullest potential.' },
          { title: 'Mission', text: 'High quality education and care in a safe, respectful and inclusive place that builds a foundation for lifelong learning.' },
          { title: 'Values', text: 'Leadership, moral responsibility, excellence, innovation, partnership and hospitality.' },
        ],
      },
      {
        kind: 'cards',
        title: 'From the first day of Pre-KG to Class 12',
        cols: 4,
        items: [
          { title: 'Kindergarten', text: 'Pre-KG, LKG and UKG: play, language, numbers and early handwriting.', href: '/kindergarten/' },
          { title: 'Primary', text: 'Classes 1–5: reading, writing, arithmetic and good study habits.', href: '/primary/' },
          { title: 'Middle & Secondary', text: 'Classes 6–10: subject depth and preparation for the Class 10 public exam.', href: '/middle-secondary/' },
          { title: 'Higher Secondary', text: 'Classes 11–12: subject groups for the path after school.', href: '/higher-secondary/' },
        ],
      },
      {
        kind: 'contact',
        title: 'See it for yourself',
        text: 'The best way to decide is to visit. Come with your child, see the classrooms, meet the teachers and ask anything you want.',
        whatsappText: 'Hello, I would like to visit Maruthi School with my child. When can we come?',
        variant: 'alt',
      },
    ],
    cta: { headline: 'Ask about admission', text: 'Pre-KG and LKG are the best time to join. Talk to us about your child.', primary: enquiry, secondary: visit },
  },

  kindergarten: {
    path: '/kindergarten/',
    title: 'Kindergarten (Pre-KG, LKG, UKG)',
    description:
      'Pre-KG, LKG and UKG at Maruthi Matriculation Higher Secondary School near Attur: small classes, caring teachers, activity-based learning and early handwriting.',
    heading: 'A happy, gentle start to school',
    lede: 'In kindergarten your child learns to love coming to school through songs, stories, play and activities, with caring teachers and a class of about 30 children at most.',
    photo: photos.nurseryBuilding,
    photoFrame: 'wide',
    photoPos: '50% 42%',
    institution: inst,
    primary: { label: 'Enquire about Pre-KG / LKG', href: '/admissions/#enquire' },
    secondary: visit,
    blocks: [
      {
        kind: 'prose',
        title: 'Build curiosity through play',
        paras: [
          'The early-years programme uses skill-based learning resources to connect hands-on activities with everyday lessons. Think of a child sorting objects by colour and size, describing a picture, counting seeds or retelling a story. The child is building language, number sense and coordination while discovering something new.',
          'The goal is a child who can try an activity, express a thought, enjoy being with classmates and gradually become more independent — alongside early reading, numbers and handwriting.',
        ],
      },
      {
        kind: 'prose',
        title: 'What progress looks like',
        paras: [
          'Look for growing independence: a child who was hesitant to speak begins telling a story, or a child who counted by memory starts matching numbers to objects. These are illustrative signs of early learning alongside letters and handwriting.',
        ],
      },
      { kind: 'admissionBanner' },
      {
        kind: 'cards',
        title: 'What your child learns in kindergarten',
        cols: 3,
        items: [
          { title: 'Talking and listening', text: 'Rhymes, stories and conversation help children speak with confidence and listen carefully.' },
          { title: 'Letters and early reading', text: 'Children learn letters and sounds step by step, then begin reading simple words.' },
          { title: 'Numbers', text: 'Counting, comparing and simple number work using objects, pictures and games.' },
          { title: 'Early handwriting', text: 'Holding the pencil correctly, drawing lines and shapes, then forming letters and numbers neatly.' },
          { title: 'Play and movement', text: 'Outdoor play, action songs and activities that build coordination and friendships.' },
          { title: 'Good habits', text: 'Greeting, sharing, waiting for a turn, keeping things tidy, and eating and washing independently.' },
        ],
      },
      {
        kind: 'split',
        title: 'Young children learn by doing',
        paras: [
          'The examples above show why play matters. At this age, guided activities help children discover patterns, build vocabulary and feel comfortable trying something new.',
          'Because classes are kept to about 30, the teacher can sit with each child, guide their pencil and notice early if something needs more practice.',
        ],
        photo: photos.kgRoom,
        variant: 'alt',
      },
      {
        kind: 'faq',
        title: 'Questions parents ask about Pre-KG and LKG',
        items: [
          { q: 'Which class should my child join?', a: 'For LKG, your child must have completed 3 years of age as on 31 July. For Pre-KG and UKG, tell us your child’s age in years and months and whether they have attended preschool, and the office will guide you. Bring the birth certificate when applying.' },
          { q: 'My child has never been away from home. Will they cope?', a: 'Most children feel shy in the first few days. Teachers help them settle gently, and you can talk to the teacher about how your child is doing.' },
          { q: 'Can we visit before deciding?', a: 'Yes. Arrange a visit with the office to see the kindergarten classrooms and meet the teachers.' },
          { q: 'Is there a school bus near us?', a: 'Maruthi runs its own buses. Tell us your area and your child’s class to ask about current routes.' },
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
        text: 'Call or WhatsApp with your child’s age in years and months and the class you are considering. The office can guide you and help arrange a visit. Bring the birth certificate when applying.',
        whatsappText: 'Hello, I would like to know about Pre-KG / LKG admission at Maruthi School. My child’s age in years and months is ___; the class we are considering is ___.',
      },
    ],
    cta: { headline: 'Ask about Pre-KG and LKG admission', text: 'Visit with your child and see where they will learn.', primary: enquiry, secondary: visit },
  },

  primary: {
    path: '/primary/',
    title: 'Primary (Classes 1–5)',
    description: 'Classes 1–5 at Maruthi Matriculation Higher Secondary School: reading, writing, arithmetic, handwriting and good study habits, with classes of about 30.',
    heading: 'Strong basics that last a lifetime',
    lede: 'In primary school your child learns to read fluently, write neatly, do arithmetic with confidence and take care of their own work.',
    photo: photos.schoolReading,
    institution: inst,
    primary: enquiry,
    secondary: visit,
    blocks: [
      {
        kind: 'cards',
        title: 'Learning that makes sense',
        cols: 3,
        intro: 'Our enhanced primary curriculum complements the prescribed Matriculation syllabus.',
        items: [
          {
            title: 'English as communication',
            text: 'Listen to a story, discuss its meaning, read independently and write an answer in your own words. These skills work together.',
          },
          {
            title: 'Mathematics through understanding',
            text: 'Explore a number problem using objects or pictures, then move towards calculations and symbols. This Singapore-informed approach helps children connect the method with its meaning.',
          },
          {
            title: 'Science, culture and technology',
            text: 'Observe, ask questions and compare results in science. Relate social learning to Indian culture, communities and everyday experience; explore age-appropriate technology.',
          },
        ],
      },
      {
        kind: 'cards',
        title: 'What growing confidence looks like',
        cols: 3,
        intro: 'Examples of how learning can become visible in Classes 1–5.',
        items: [
          {
            title: 'Read to understand',
            text: 'Instead of only reading a sentence aloud, a child can explain it in their own words or answer a question about the story.',
          },
          {
            title: 'Apply numbers',
            text: 'A child uses addition and multiplication to work out the cost of familiar items, not just complete a page of sums.',
          },
          {
            title: 'Work independently',
            text: 'A child starts organising their books, attempting questions and checking work before asking for help.',
          },
        ],
      },
      {
        kind: 'cards',
        title: 'What we focus on',
        cols: 3,
        items: [
          { title: 'Reading with understanding', text: 'Children read aloud and on their own, and learn to answer questions about what they read.' },
          { title: 'Neat, correct writing', text: 'Regular handwriting practice, spelling and sentence writing in the languages they study.' },
          { title: 'Numbers and arithmetic', text: 'Tables, the four operations and problem-solving, practised until they become easy.' },
          { title: 'Environmental studies and science', text: 'Children learn about plants, animals, their body and their surroundings through observation and simple activities.' },
          { title: 'Homework and study habits', text: 'A regular routine of homework and revision, so children learn to organise their own work.' },
          { title: 'Confidence', text: 'Reciting, speaking in class and taking part in activities help children grow in confidence.' },
        ],
      },
      {
        kind: 'prose',
        title: 'Why class size matters here',
        paras: [
          'In the primary years, small problems are easy to fix if someone notices them early: a letter written the wrong way, a table not learnt, a child too shy to ask. With about 30 children in a class, the teacher can check each child’s notebook and help early.',
        ],
        variant: 'alt',
      },
      {
        kind: 'links',
        title: 'Also useful',
        items: [
          { label: 'How the school works with parents', href: '/parents/' },
          { label: 'Beyond marks', href: '/student-development/', text: 'Discipline, confidence and good habits.' },
          { label: 'School transport', href: '/transport/' },
        ],
      },
    ],
    cta: { headline: 'Joining in Classes 1–5?', text: 'Bring the previous school’s report card and transfer certificate.', primary: enquiry, secondary: visit },
  },

  'middle-secondary': {
    path: '/middle-secondary/',
    title: 'Middle & Secondary (Classes 6–10)',
    description: 'Classes 6–10 at Maruthi Matriculation Higher Secondary School: Matriculation education, regular practice and preparation for the Class 10 (SSLC) public exam.',
    heading: 'Deeper subjects, steady preparation',
    lede: 'From Class 6 children study each subject in more depth. By Class 10 they are ready for the SSLC public examination, step by step, not in a last-minute rush.',
    photo: photos.schoolStudentCorridor,
    institution: inst,
    primary: enquiry,
    secondary: visit,
    blocks: [
      {
        kind: 'cards',
        title: 'Develop the skills that carry students forward',
        cols: 3,
        items: [
          {
            title: 'Classes 6–8: life readiness',
            text: 'Practise expressing an opinion respectfully, working towards a shared goal, planning study time and making responsible digital choices. Structured life-skills sessions help students build independence.',
          },
          {
            title: 'STEM across learning',
            text: 'Use the STEM lab to explore scientific and mathematical thinking as part of the curriculum. A student might compare possible solutions, test an idea and explain the result; the emphasis is on understanding through doing.',
            href: '/facilities/#stem-lab',
          },
          {
            title: 'Classes 9–10: exam readiness',
            text: 'Build a steady revision routine, practise subject-specific questions and learn to recognise errors. The aim is stronger understanding and confidence before SSLC.',
          },
        ],
      },
      {
        kind: 'prose',
        title: 'Build understanding before the public exam',
        paras: [
          'A science concept becomes easier to remember when a student can explain it with an example. Mathematics becomes more useful when they can choose the method for an unfamiliar problem. Written answers improve when students learn to organise their ideas.',
          'The aim is to turn regular practice into understanding, so the student is better placed to choose their next path after SSLC.',
        ],
      },
      {
        kind: 'cards',
        title: 'How we prepare students',
        cols: 3,
        items: [
          { title: 'Matriculation education', text: 'Build subject understanding through the prescribed curriculum, practical STEM learning and structured exam preparation.' },
          { title: 'Regular tests', text: 'Unit tests and term exams show where each student is strong and where they need more practice.' },
          { title: 'Writing answers well', text: 'Students practise writing clear, well-presented answers, because neat handwriting matters in a public exam.' },
          { title: 'Help before it’s too late', text: 'With classes of about 30, teachers can spot a student who is falling behind and help early.' },
          { title: 'SSLC public exam', text: 'Class 10 ends with the Tamil Nadu SSLC public examination. Every Maruthi student passed it in 2024–25 and again in 2025–26.' },
          { title: 'Choosing what comes next', text: 'In Class 10 we help students and parents choose between Class 11 groups, a diploma, or other routes.' },
        ],
        needs: ['school-results'],
      },
      {
        kind: 'links',
        title: 'After Class 10',
        items: [
          { label: 'Higher Secondary at Maruthi', href: '/higher-secondary/', text: 'Continue to Classes 11–12 in the same school.' },
          { label: 'Diploma after Class 10', href: 'https://maruthiinstitutions.org/polytechnic/after-10th/', text: 'A three-year engineering diploma at Maruthi Polytechnic College.' },
          { label: 'All pathways at Maruthi Group', href: 'https://maruthiinstitutions.org/pathways/' },
        ],
        variant: 'alt',
      },
      {
        kind: 'sources',
        items: [
          { label: 'Directorate of Government Examinations, Tamil Nadu', href: 'https://dge.tn.gov.in/', note: 'SSLC and HSC public examinations' },
          { label: 'Tamil Nadu School Education Department', href: 'https://tnschools.gov.in/', note: 'syllabus and textbooks' },
        ],
      },
    ],
    cta: { headline: 'Joining in Classes 6–10?', text: 'Talk to us about seats in your child’s class.', primary: enquiry, secondary: visit },
  },

  'higher-secondary': {
    path: '/higher-secondary/',
    title: 'Higher Secondary (Classes 11–12)',
    description: 'Classes 11 and 12 at Maruthi Matriculation Higher Secondary School: choosing a subject group, the HSC public exam and the routes that open after school.',
    heading: 'Two years that shape what comes next',
    lede: 'The subject group your child chooses in Class 11 decides which courses they can apply for after school. We help you choose carefully.',
    photo: photos.schoolStudentsHero,
    photoFrame: 'wide',
    photoPos: '50% 0%',
    institution: inst,
    primary: enquiry,
    secondary: visit,
    blocks: [
      {
        kind: 'prose',
        title: 'Aim high with structured preparation',
        paras: [
          'The final two years bring subject depth and important academic choices. Structured study techniques, subject-specific revision and exam-readiness workshops help students organise their preparation and work towards their best performance.',
          'The aim is to help each student identify weaker topics, review concepts, practise model questions and learn from errors. That builds the habits needed for the HSC examination and higher studies.',
        ],
      },
      {
        kind: 'cards',
        title: 'Choose for the future, not just the next exam',
        cols: 3,
        intro: 'Start with interests and intended higher-study options, then confirm the subjects offered.',
        items: [
          {
            title: 'Science and engineering',
            text: 'Consider whether your child enjoys mathematical reasoning, experiments and solving problems. Compare Class 11 science with a technical diploma if engineering is the goal.',
          },
          {
            title: 'Health and life sciences',
            text: 'If your child is interested in biology and healthcare, check the science subjects required by the courses they hope to pursue.',
          },
          {
            title: 'Business and commerce',
            text: 'If they enjoy accounts, numbers, business and organisation, compare commerce-related degrees and professional routes.',
          },
        ],
      },
      {
        kind: 'prose',
        title: 'Choosing a group',
        paras: [
          'Maruthi offers four groups in Classes 11 and 12: Biology, Computer Science, Science and Arts. Each group opens different doors: engineering, medicine and allied health, commerce and accounts, arts and teaching, and many others.',
          'Tell us what your child enjoys and is good at, and what they hope to do. We will explain which groups fit and what each one leads to.',
        ],
        needs: ['school-hsc-groups'],
      },
      {
        kind: 'cards',
        title: 'What the usual groups keep open',
        intro: 'These are the usual subject groups in Tamil Nadu. Ask the office which subjects make up each of Maruthi’s four groups.',
        cols: 2,
        items: [
          { title: 'Physics, Chemistry, Maths, Biology', text: 'Keeps both engineering and medical courses open. It requires commitment across both Mathematics and Biology.' },
          { title: 'Physics, Chemistry, Maths, Computer Science', text: 'Suits engineering, computer science and pure science degrees. Not medicine.' },
          { title: 'Economics, Commerce, Accountancy, Computer Applications', text: 'Suits B.Com, BBA, accounts, banking and business.' },
          { title: 'Economics, Commerce, Accountancy, Business Maths', text: 'As above, with more maths. Useful for chartered accountancy and statistics.' },
        ],
      },
      {
        kind: 'cards',
        title: 'Good to know',
        cols: 3,
        items: [
          { title: 'Class 12 public exam', text: 'Higher Secondary ends with the Tamil Nadu HSC public examination in Class 12.' },
          { title: 'No Class 11 public exam', text: 'From 2025–26 the Tamil Nadu government has stopped the Class 11 public exam; the HSC certificate carries Class 12 marks.' },
          { title: 'Steady preparation', text: 'Regular tests and revision across both years, so the Class 12 exam is not a last-minute rush.' },
        ],
        variant: 'alt',
      },
      {
        kind: 'links',
        title: 'Routes after Class 12 at Maruthi Group',
        items: [
          { label: 'Direct second-year diploma', href: 'https://maruthiinstitutions.org/polytechnic/after-12th/', text: 'With a pass in any three subjects on the State’s list, which includes Computer Science, Biology and Business Studies.' },
          { label: 'Diploma or Class 11?', href: 'https://maruthiinstitutions.org/polytechnic/why-diploma/', text: 'Compare the routes if your child is interested in engineering.' },
          { label: 'All pathways', href: 'https://maruthiinstitutions.org/pathways/', text: 'See every route across the Maruthi Group.' },
        ],
      },
      {
        kind: 'sources',
        items: [
          { label: 'Directorate of Government Examinations, Tamil Nadu', href: 'https://dge.tn.gov.in/', note: 'HSC public examination and the list of subject groups' },
        ],
      },
    ],
    cta: { headline: 'Joining Class 11?', text: 'Bring your Class 10 mark sheet and we will talk through the groups with you.', primary: enquiry, secondary: visit },
  },

  academics: {
    path: '/academics/',
    title: 'Academics',
    description: 'How learning grows at Maruthi School from Pre-KG to Class 12: Matriculation syllabus, STEM built into lessons and steady preparation for public exams.',
    heading: 'The Maruthi learning experience',
    lede: 'Understand the idea, put it into practice and explain what you have learnt. Maruthi brings skill-based resources, practical STEM learning and individual attention into a strong Matriculation education from Pre-KG to Class 12.',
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
          'Quality teaching begins with planning a clear learning goal, explaining it in a way children can understand, asking purposeful questions and checking progress during the lesson. When a child misunderstands, constructive feedback can help identify the next step rather than discourage them.',
          'Our academic partnership supports teachers and leaders with lesson resources, professional development, classroom feedback and assessment support. The focus is on teaching that encourages participation and builds understanding over time.',
        ],
      },
      {
        kind: 'cards',
        title: 'Modern approaches within Matriculation education',
        cols: 3,
        items: [
          { title: 'English', text: 'Stories, discussion, reading comprehension and writing help children communicate ideas with confidence.' },
          { title: 'Mathematics', text: 'Objects and visual models provide a bridge towards mathematical symbols, calculation and independent reasoning.' },
          { title: 'Science and STEM', text: 'Practical exploration in the curriculum-integrated STEM lab complements classroom teaching, encouraging observation and problem-solving.', href: '/facilities/#stem-lab' },
          { title: 'Indian Knowledge Systems', text: 'Connect social learning with India’s heritage, culture and values.' },
          { title: 'Technology', text: 'Build digital literacy, logical thinking and an awareness of emerging technology.' },
          { title: 'Life skills and exam preparation', text: 'From decision-making and collaboration in Classes 6–8 to structured revision and exam techniques in Classes 9–12, students build skills for their next stage.' },
        ],
      },
      {
        kind: 'cards',
        title: 'Four stages',
        cols: 4,
        items: [
          { title: 'Kindergarten', text: 'Language, numbers, early handwriting and good habits, learnt through activities.', href: '/kindergarten/' },
          { title: 'Primary (1–5)', text: 'Fluent reading, neat writing, arithmetic and study habits.', href: '/primary/' },
          { title: 'Middle & Secondary (6–10)', text: 'Subject depth and steady preparation for the SSLC public exam.', href: '/middle-secondary/' },
          { title: 'Higher Secondary (11–12)', text: 'Subject groups and the HSC public exam.', href: '/higher-secondary/' },
        ],
      },
      {
        kind: 'highlights',
        title: 'What runs through every class',
        items: [
          { title: 'Matriculation curriculum', text: 'The prescribed syllabus is complemented by academic enrichment, practical learning and preparation for SSLC and HSC examinations.' },
          { title: 'Class size', text: 'About 30 children at most, so teachers can check each child’s work.' },
          { title: 'Handwriting', text: 'Clear written work supports communication and examination preparation; see the stage pages for age-appropriate practice.' },
          { title: 'Regular tests', text: 'So you and the teacher know early where your child needs help.' },
        ],
        variant: 'alt',
        needs: ['school-medium', 'school-timings'],
      },
      {
        kind: 'prose',
        title: 'Academic partnership',
        paras: [
          'Maruthi’s full KG–Class 12 enrichment programme is supported by <a href="https://imatriq.com/" target="_blank" rel="noopener">i-Matriq</a>, part of the <a href="https://discoverlearning.in/" target="_blank" rel="noopener">Discover Learning</a> education ecosystem. The partnership provides curriculum resources, student programmes, teacher development and academic support. At Maruthi, these are brought together with our own STEM lab, personal attention and Matriculation education.',
        ],
        variant: 'alt',
      },
      {
        kind: 'sources',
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
    lede: 'Alongside lessons, we help children grow in confidence, speak up, work with others and build habits that serve them for life.',
    photo: photos.schoolStudentCorridor,
    institution: inst,
    primary: enquiry,
    secondary: visit,
    blocks: [
      {
        kind: 'prose',
        title: 'Life readiness is learned step by step',
        paras: [
          'In Classes 6–8, the structured life-readiness programme supports study skills, teamwork, emotional awareness, critical thinking, responsible digital behaviour and leadership.',
          'Life skills become meaningful when students can listen to a different viewpoint, take responsibility in a group, manage a disagreement or try again when work is difficult. These are capabilities that matter at school, at home and in future study.',
          'Our school motto, “Love, Learn and Serve”, reflects the connection between learning, kindness, responsibility and service to others.',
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
          { photo: photos.lifePongal, caption: 'Pongal celebrations on campus' },
          { photo: photos.lifeFest, caption: 'A campus festival' },
          { photo: photos.lifeKabaddi, caption: 'Sport and teamwork' },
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
    photo: photos.lifePongal,
    institution: inst,
    primary: visit,
    secondary: enquiry,
    blocks: [
      {
        kind: 'photos',
        title: 'Across the Maruthi campus',
        photos: [
          { photo: photos.lifePongal, caption: 'Pongal celebrations' },
          { photo: photos.lifeKabaddi, caption: 'A Maruthi kabaddi team with a trophy' },
          { photo: photos.lifeFest, caption: 'A campus festival' },
        ],
      },
      {
        kind: 'photos',
        title: 'A year at the school',
        photos: [
          { photo: photos.yogaDay, caption: 'Yoga Day under the open shed' },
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
        kind: 'prose',
        title: 'Why it matters',
        paras: [
          'Children who take part in sports and programmes learn to practise, to win and lose well, and to stand in front of others with confidence. These are lessons no textbook can teach.',
          'Ask us which activities and sports are running this year when you visit.',
        ],
        variant: 'alt',
        needs: ['school-activities'],
      },
      {
        kind: 'editorial',
        title: 'Latest from the school',
        institution: inst,
        kinds: ['event', 'achievement', 'news'],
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
    lede: 'The school is part of the Maruthi campus on NH 79 at Manivizhundhan South, with spacious buildings, open grounds and its own school buses.',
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
        title: 'Our STEM lab: a classroom beyond the textbook',
        intro: 'Maruthi made an early investment in a dedicated STEM lab and integrated it into the curriculum. The purpose is to give students more ways to understand science and mathematics, explore technology and learn to approach a problem thoughtfully — as a regular part of school learning.',
        items: [
          { title: 'Ask and investigate', text: 'A question about an everyday phenomenon can help students see the scientific or mathematical idea behind it.' },
          { title: 'Build and test', text: 'Test an idea, observe a result and consider what could be changed. The process is as important as the answer.' },
          { title: 'Explain and apply', text: 'Explain what was discovered in your own words, then use that understanding to approach a different problem.' },
        ],
      },
      {
        kind: 'photos',
        title: 'Around the school',
        photos: [
          { photo: photos.schoolBuilding, caption: 'The school building' },
          { photo: photos.nurseryBuilding, caption: 'The nursery school building' },
          { photo: photos.campusGround, caption: 'The campus sports ground' },
          { photo: photos.campusAerialWide, caption: 'The wider Maruthi campus beside NH 79' },
          { photo: photos.buses, caption: 'Maruthi school and college buses' },
        ],
        needs: ['school-facilities'],
      },
      {
        kind: 'prose',
        title: 'See the classrooms yourself',
        paras: ['Arrange a visit with the office to see the STEM lab and your child’s classrooms and meet the teachers.'],
        variant: 'alt',
      },
      hostelFacilityBlock('school'),
    ],
    cta: { headline: 'Plan a visit', primary: visit, secondary: enquiry },
  },

  parents: {
    path: '/parents/',
    title: 'For Parents',
    description: 'How Maruthi School works with parents: talking to teachers, following your child’s progress and helping at home.',
    heading: 'You are part of your child’s learning',
    lede: 'When school and home work together, children do better. Here is how you can stay close to your child’s progress.',
    photo: photos.parentsMeeting,
    institution: inst,
    primary: enquiry,
    secondary: visit,
    blocks: [
      {
        kind: 'prose',
        title: 'Ask about learning, not just marks',
        paras: [
          'During a school visit, explore the STEM lab, see the learning resources and ask how the activities connect to the subjects your child will study. Talk with teachers about the skills being developed at your child’s stage.',
          'Look beyond the report card: ask what your child can now explain, which tasks they can do independently and where practice is still needed. A conversation about progress is more useful than a comparison with another child.',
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
        kind: 'contact',
        title: 'Questions?',
        text: 'Call or WhatsApp the school office. We are glad to help.',
        whatsappText: 'Hello, I am a parent and have a question for Maruthi School.',
      },
    ],
  },

  'student-support': {
    path: '/student-support/',
    title: 'Student Support',
    description: 'What happens when a child needs extra help at Maruthi School.',
    heading: 'When a child needs a little more help',
    lede: 'Every child finds something hard at some point. With classes of about 30, teachers can notice early and give the child the time and practice they need.',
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
    lede: 'Maruthi runs its own buses from nearby towns and villages. Tell us your area and your child’s class to ask about current routes.',
    photo: photos.buses,
    institution: inst,
    primary: { label: 'Ask about the bus', href: '#route-enquiry' },
    secondary: enquiry,
    blocks: [
      { kind: 'transport', title: 'Routes this year', needs: ['transport-routes', 'transport-fees'] },
      {
        kind: 'contact',
        id: 'route-enquiry',
        title: 'Route enquiry',
        text: 'Tell us your area and your child’s class to ask about current stops and approximate pickup times. No name or full address is needed for this initial enquiry.',
        whatsappText: 'Hello, is there a Maruthi school bus near ___ (area)? My child will be in class ___.',
        variant: 'alt',
      },
    ],
  },
};
