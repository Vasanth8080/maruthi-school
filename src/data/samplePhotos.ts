/**
 * Sample photos for design previews ONLY, until Maruthi's own photos arrive.
 * All are free to use under the Unsplash License (https://unsplash.com/license).
 * They do not show Maruthi students or staff: every page that uses one marks it
 * "Sample photo". Replace each with a real Maruthi photo before launch.
 */
export interface SamplePhoto {
  src: string;
  srcset: string;
  alt: string;
  credit: string;
  page: string;
}

const u = (path: string, w: number) => `https://images.unsplash.com/${path}?auto=format&fit=crop&w=${w}&q=72`;
const s = (path: string, page: string, alt: string, credit: string): SamplePhoto => ({
  src: u(path, 1400),
  srcset: [700, 1100, 1600, 2200].map((w) => `${u(path, w)} ${w}w`).join(', '),
  alt,
  credit,
  page,
});

export const samplePhotos = {
  // Shot to take: a crowd of our own school children, laughing at the camera, in daylight.
  schoolKids: s(
    'photo-1524069290683-0457abfe42c3',
    'https://unsplash.com/photos/group-of-children-taking-picture-j9jZSqfH5YI',
    'Sample photo: smiling school children in uniform waving at the camera',
    'Church of the King on Unsplash (Rameswaram)',
  ),
  // Shot to take: a teacher at the front of a full, bright classroom.
  classroom: s(
    'photo-1709290749293-c6152a187b14',
    'https://unsplash.com/photos/a-classroom-full-of-students-sitting-at-desks-I4lLt9g8i3k',
    'Sample photo: a teacher in a saree with a class of students in uniform',
    'CIMT HOOGHLY on Unsplash',
  ),
  // School page. Shot to take: a Pre-KG child colouring at a low table in our own classroom, daylight, upright photo.
  kgColouring: s(
    'photo-1619178786789-8f23e6446dfb',
    'https://unsplash.com/photos/hQikP8zNObE',
    'Sample photo: a small child colouring in a picture book with a crayon',
    'Aritra Roy on Unsplash',
  ),
  // School page. Shot to take: one of our teachers sitting beside one child, both looking at the child's notebook.
  teacherWithChild: s(
    'photo-1589206946274-929e4da3996b',
    'https://unsplash.com/photos/6c86TCPmNRQ',
    'Sample photo: a teacher sitting beside a young child, going through a workbook together',
    'Ronald Felton on Unsplash',
  ),
  // School page. Shot to take: two primary children in our uniform writing in their notebooks, close up.
  // Home page, small classes. Shot to take: one of our own classes, children at their desks, the teacher in view.
  attentiveClass: s(
    'photo-1692269725836-fbd72e98883f',
    'https://unsplash.com/photos/nFx5TuNxz64',
    'Sample photo: young children in school uniform sitting at their desks, listening in class',
    'Swastik Arora on Unsplash',
  ),
  writing: s(
    'photo-1692269725827-699e04a11cdf',
    'https://unsplash.com/photos/xMYq46yAetM',
    'Sample photo: two boys in school uniform working from an open book at their desk',
    'Swastik Arora on Unsplash',
  ),
  // School page. Shot to take: our children playing outdoors on the campus, faces to the camera, in daylight.
  play: s(
    'photo-1569173675610-42c361a86e37',
    'https://unsplash.com/photos/b5UILRPGV_g',
    'Sample photo: a group of laughing school children in uniform outdoors under a tree',
    'Akshar Dave on Unsplash',
  ),
  // Shot to take: a hotel management student in chef whites at a live flame, in our training kitchen.
  chef: s(
    'flagged/photo-1561350117-501b4661f8d4',
    'https://unsplash.com/photos/chef-holding-fry-pan-RKdkETvcYn4',
    'Sample photo: a chef in whites cooking over a high flame in a professional kitchen',
    'Hemant Latawa on Unsplash',
  ),
  // Hotel Management hero. Shot to take: our trainer showing a line of students how to plate a dish, all in chef whites, in our training kitchen.
  hotelKitchen: s(
    'photo-1744413922991-0c2ea966b1fc',
    'https://unsplash.com/photos/yYswgo-Dgqw',
    'Sample photo: a senior chef showing a line of young chefs how to finish plates at a kitchen counter',
    'Meg von Haartman on Unsplash',
  ),
  // Learn by Doing page. Shot to take: four or five students working side by side at one kitchen counter.
  hotelPractice: s(
    'photo-1744413923036-bf36a7f3a2d2',
    'https://unsplash.com/photos/W0-Is6ARWZY',
    'Sample photo: young chefs working side by side at a counter while a senior chef looks on',
    'Meg von Haartman on Unsplash',
  ),
  // Food Production. Shot to take: one student cutting vegetables on a green board, knife and hands clearly seen.
  hotelChopping: s(
    'photo-1622021142947-da7dedc7c39a',
    'https://unsplash.com/photos/y-XZf_TNRms',
    'Sample photo: a chef in a white coat cutting vegetables on a green board',
    'Pylyp Sukhenko on Unsplash',
  ),
  // Food & Beverage Service. Shot to take: a table laid by our students, napkins folded, from a low angle.
  hotelTable: s(
    'photo-1797955393835-1a9891460e4f',
    'https://unsplash.com/photos/XfvTv_AQKhs',
    'Sample photo: a restaurant table laid with folded napkins, cutlery and glasses',
    'Andreas Conrad on Unsplash',
  ),
  // Food & Beverage Service page. Shot to take: a student in service uniform serving or laying a table.
  hotelWaiter: s(
    'photo-1772864462605-529fcae85a53',
    'https://unsplash.com/photos/qNft2DfCHfg',
    'Sample photo: a waiter in a waistcoat behind a long table laid for guests',
    'Viktor Solomonik on Unsplash',
  ),
  // Housekeeping. Shot to take: a bed made by our students, with folded towels.
  hotelTowels: s(
    'photo-1790148574034-1d1756d1fcbf',
    'https://unsplash.com/photos/zWvy2pp-lUw',
    'Sample photo: white towels folded into bows on a neatly made bed',
    'engin akyurt on Unsplash',
  ),
  // Housekeeping page. Shot to take: a finished practice guest room, or two students making the bed.
  hotelRoom: s(
    'photo-1535312800630-1c173409799a',
    'https://unsplash.com/photos/nqZv8jtwLTY',
    'Sample photo: a hotel bed with fresh white pillows under a reading lamp',
    'Julian Hochgesang on Unsplash',
  ),
  // Front Office. Shot to take: a student at our practice reception desk welcoming a guest.
  hotelDesk: s(
    'photo-1573567199032-50a155ba6de1',
    'https://unsplash.com/photos/yIcm3DWRz-c',
    'Sample photo: a guest checking in with a receptionist at a wooden front desk',
    'Helena Lopes on Unsplash',
  ),
  // Skills and Careers. Shot to take: our students serving at a college function or wedding.
  hotelCatering: s(
    'photo-1616734755909-bb016ce64930',
    'https://unsplash.com/photos/9xObRZdEN7g',
    'Sample photo: a chef serving hot food at a catering counter',
    'Charanjeet Dhiman on Unsplash',
  ),
  // Careers. Shot to take: a whole batch of our students in uniform, smiling, in daylight.
  hotelTeam: s(
    'photo-1717756896292-3201089585f6',
    'https://unsplash.com/photos/cyUO1YCAj0k',
    'Sample photo: eight smiling chefs in white coats and aprons in a garden',
    'Sarabjeet Singh on Unsplash',
  ),
} as const;
