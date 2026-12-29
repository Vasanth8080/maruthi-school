import type { Verified } from './types';
import { hostel } from './hostel';

interface Faq {
  q: string;
  a: Verified<string>;
}
const ok = (value: string, source: string): Verified<string> => ({ value, status: 'VERIFIED', source });

export const faqJsonLd = (items: Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items
    .filter((f) => f.a.status === 'VERIFIED')
    .map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.value } })),
});

export const schoolMarketingFaqs: Faq[] = [
  {
    q: 'Is STEM part of regular learning at Maruthi?',
    a: ok(
      'Yes. Our dedicated STEM lab is integrated into the school curriculum. The aim is to connect mathematics and science concepts with practical exploration, problem-solving and technology. When you visit, ask to see the lab and discuss the activities for your child’s class.',
      'Trust confirmation, 25 December 2026: early STEM investment and curriculum integration',
    ),
  },
  {
    q: 'How is Maruthi’s approach to learning different?',
    a: ok(
      'The Maruthi learning experience combines Matriculation education with curriculum-integrated STEM, conceptual learning, English communication, life skills and structured exam preparation. Our i-Matriq academic partnership supports curriculum resources and teacher development.',
      'Trust confirmation of full programme, 25 December 2026; https://imatriq.com/',
    ),
  },
  {
    q: 'Will practical learning help my child prepare for examinations?',
    a: ok(
      'Understanding an idea, practising it and applying it to a new question can strengthen learning. Alongside practical activities, Maruthi focuses on regular written work, revision and exam-readiness support for the SSLC and HSC years.',
      'Maruthi academic approach; confirmed full partner programme; i-Matriq',
    ),
  },
  {
    q: 'How will my child receive individual attention?',
    a: ok(
      'With about 30 children in a class, teachers have more opportunity to notice how each child reads, writes and understands a lesson. Regular work and tests help identify where they need practice.',
      'schoolStatus.ts; whyMaruthi.ts',
    ),
  },
  {
    q: 'What will my child learn before Class 1?',
    a: ok(
      'Stories, songs, play, letters, numbers and pencil activities help young children develop confidence and readiness for primary school.',
      'School kindergarten page and landing page',
    ),
  },
  {
    q: 'Is hostel accommodation available for school pupils?',
    a: ok(
      `${hostel.school} ${hostel.separate} Ask the school office about availability and arrangements for your child’s class.`,
      hostel.source,
    ),
  },
];
