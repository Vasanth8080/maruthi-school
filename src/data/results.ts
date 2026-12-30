/**
 * Class 10 (SSLC) public exam results, from the school team's mock website
 * (shared by Vasanth on 30 Dec 2026). Parents agreed to the toppers' photos
 * (Vasanth, 30 Dec 2026). Portraits are cropped from the team's screenshot,
 * so they are small; replace with the original photos when the team sends them.
 */
export interface Topper {
  rank: number;
  name: string;
  score: string;
  note?: string;
  photo: string;
}

export interface ResultYear {
  year: string;
  toppers: Topper[];
  totals?: { label: string; value: string }[];
}

const img = (slug: string) => `/images/school/toppers/${slug}.webp`;

export const classTenResults: ResultYear[] = [
  {
    year: '2025–26',
    toppers: [
      { rank: 1, name: 'J.N. Aghil', score: '97%', note: '100/100 in Science', photo: img('aghil') },
      { rank: 2, name: 'B.S. Teja Sri', score: '96%', note: '100/100 in Science', photo: img('teja-sri') },
      { rank: 3, name: 'R. Manisha', score: '93%', photo: img('manisha') },
    ],
  },
  {
    year: '2024–25',
    toppers: [
      { rank: 1, name: 'A. Mohammed Raseen', score: '493/500', note: '100/100 in Maths and Social Science', photo: img('mohammed-raseen') },
      { rank: 2, name: 'S. Vijesh', score: '489/500', note: '100/100 in Maths and Social Science', photo: img('vijesh') },
      { rank: 3, name: 'P. Karthikeyan', score: '486/500', note: '100/100 in Maths and Social Science', photo: img('karthikeyan') },
      { rank: 4, name: 'S. Janavi', score: '484/500', photo: img('janavi') },
      { rank: 5, name: 'N. Miruthula', score: '483/500', photo: img('miruthula') },
    ],
    totals: [
      { label: 'Full marks in Maths', value: '3' },
      { label: 'Full marks in Social Science', value: '4' },
      { label: 'Above 480', value: '5' },
      { label: 'Above 450', value: '8' },
      { label: 'Above 400', value: '15' },
    ],
  },
];
