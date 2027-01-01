/**
 * Mirrored from the group site (Vasanth8080/maruthi-website src/data/busRoutes.ts, main a1d2f6e).
 * Keep both copies the same when the office sends a new list.
 *
 * Maruthi bus routes, from the Trust office's bus route list ("bus stage1.pdf", sent 30 Dec 2026).
 * Stops are in the order the list gives them, the first stop in bold on the sheet.
 * Spellings follow the list, except Manivizhndan -> Manivizhundan (as in the campus address)
 * and Attur Bye Pass -> Attur Bypass. Bus 22's column repeats Bus 23's stops under a stray
 * "BUS NO.23" line. Preserve the supplied data below, but do not expose Bus 22 or 23 until the transport desk resolves the duplicated stops. Bus 32 lists Keeripatti twice; shown once.
 * Bus numbers are not consecutive on the list (no 5-8, 10-13, 16-18, 30-31, 34, 37).
 */
export const transportPhoneNote = 'The office supplied 25 routes. The list shows 23; for Bus 22 or 23, or to confirm pickup times and stops, call the transport desk.';

export interface BusRoute {
  bus: number;
  stops: string[];
}

const listedBusRoutes: BusRoute[] = [
  { bus: 1, stops: ['Kondayampalli', 'Sentharappatti', 'Koodamalai', '74 Krishnapuram', 'Anayampatti', 'Gangavalli', 'Pallakkadu', 'Manjini', 'Valkaradu', 'Attur'] },
  { bus: 2, stops: ['Kallanatham', 'Unathur', 'Siruvachur', 'Anna Nagar', 'Navakkurichi', 'Pattuthurai', 'Thalaivasal'] },
  { bus: 3, stops: ['Elavur', 'Melur', 'Varathappanur', 'Thorasalur', 'Ulagiyanallur', 'Amankalathur', 'Esanthai', 'Pethanur', 'Chinnasalem', 'Ammaiyagaram'] },
  { bus: 4, stops: ['Kadambur', 'Pungavadi', 'Paithur', 'Kudagu', 'Attur Gandhi Park', 'Attur'] },
  { bus: 9, stops: ['Manmalai', 'Sellampattu', 'Kosappadi', 'Arasampattu', 'Poottai', 'Sankarapuram', 'Moorarpalayam', 'Alathur', 'Mamanthur', 'Kallakurichi', 'Thatchur', 'Indhili', 'Ulagankathan', 'Kaniyamoor'] },
  { bus: 14, stops: ['Maravanatham', 'Thodankulam', 'Thagarai', 'Nagakuppam', 'Pandiyankuppam', 'Elavadi', 'Moongilpadi', 'Poosappadi', 'Melnariyappanur', 'Thenponparappi', 'Selliyampalayam', 'Puthur'] },
  { bus: 15, stops: ['Pallakkadu', 'Elango Nagar', 'Uthamedu', 'Sivagangaipuram', 'Vanniyapuram', 'Kalpaganur', 'Ramanaickenpalayam', 'Thannankudipalayam', 'Ammasamuthiram', 'Attur Bypass', 'Ammampalayam', 'Gandhipuram'] },
  { bus: 19, stops: ['Muttal', 'Poomarathupatti', 'Kallathumedu', 'Puthupalam', 'Manivizhundan North Puthur', 'Kumarapalayam', 'Manivizhundan South Puthur', 'Samiyarkinaru', 'Sarvoy'] },
  { bus: 20, stops: ['Govindhampalayam', 'Kambalimedu', 'Ayyanarpalayam', 'Odaikadu', 'Veppampoondi', 'Agaram', 'Thalaivasal'] },
  { bus: 21, stops: ['M. Puthur', 'Kothanur', 'Pattakurichi', 'V. Mottur', 'Vallimathuram', 'Karunthalakurichi', 'V. Mamanthur', 'Velluvadi', 'Kariyanur', 'Googaiyur', 'Pakkampadi', 'Periyeri', 'Nathakkarai'] },
  { bus: 22, stops: ['Sivasankarapuram', 'Vasanthapuram', 'Manivizhundan Colony', 'Malliyapadi', 'Parigam', 'Eduthavainattham', 'Maathur', 'Karadisithur', 'Sivagangai', 'Madhavacherri', 'Kachirayapalayam', 'Akkarayapalayam', 'Kadathur', 'Thengiyanatham', 'Eliyathur', 'Thottiyam', 'Namachivayapuram', 'Kaniyamoor'] },
  { bus: 23, stops: ['Malliyapadi', 'Parigam', 'Eduthavainatham', 'Maathur', 'Karadisithur', 'Sivagangai', 'Madhavacherri', 'Katchirayapalayam', 'Akkarapalayam', 'Kadathur', 'Thangiyanatham', 'Eliyathur'] },
  { bus: 24, stops: ['Idaya College', 'Thottapadi', 'Alambalam', 'Veerapayangaram', 'Kural', 'Kalasamuthiram', 'Thagamtheerthapuram', 'Vasudevanur', 'V. Kootroad'] },
  { bus: 25, stops: ['Navalur', 'Periyapunalvasal', 'Thenkumarai', 'Vadakumarai', 'Sarvoy'] },
  { bus: 26, stops: ['Ariyapalayam', 'Kalarampatti', 'Thennampillaiyur', 'Thalavaipatti', 'Palaniyapuri', 'Narasingapuram', 'Vinayagapuram', 'Gandhi Silai', 'Manthaveli', 'Kollampattarai', 'Leigh Bazaar'] },
  { bus: 27, stops: ['Uppu Odai', 'Kallanatham', 'Settlement', 'Muttal', 'N.K. Colony', 'Ayarpadi', 'Muyalkaradu', 'Periyar Nagar', 'Kattukottai', 'Ajish Nagar'] },
  { bus: 28, stops: ['Manjini', 'Valayamadevi', 'Vadachennimalai', 'Sadhasivapuram', 'Sarvoy', 'Sarvoy Pudhur', 'Samiyarkinaru'] },
  { bus: 29, stops: ['Deviyakurichi', 'Deviyakurichi Erikkarai'] },
  { bus: 32, stops: ['Thammampatti', 'Nayakkenpatti', 'Somampatti', 'Keeripatti', 'Arasanatham', 'Malliyakarai', 'Eachampatti', 'Mottur', 'Thandavarayapuram', 'Housing Board'] },
  { bus: 33, stops: ['Thumbal', 'Edayappati', 'Thandanur', 'Ramanathapuram', 'Belur', 'Thukkiyampalayam', 'Valappadi', 'Periyakrishnapuram', 'P.G. Palayam', 'Manakkadu', 'Gandhi Nagar', 'P.N. Palayam', 'Kalichettiyur', 'Kothampadi', 'Mullaivadi'] },
  { bus: 35, stops: ['Nallur Colony', 'Rajagopalapuram', 'Nathakkadu', 'Kilakkurajapalayam', 'Noothappoor', 'Pagadapadi', 'Vellaiyur', 'Puliyankurichi', 'Sitheri', 'Aragalur', 'T. Puthur', 'Union Office'] },
  { bus: 36, stops: ['Poolambadi', 'Kallappatti', 'Udumpiyam', 'Nallur', 'Veeraganur', 'Ramanathapuram', 'Eluppanatham', 'Odaikadu', 'Kamakkapalayam'] },
  { bus: 38, stops: ['Deviyakurichi'] },
  { bus: 39, stops: ['Eriyur', 'Orathur', 'Asakalathur', 'Adari', 'Vinayanthal', 'Mangalur', 'Kudikadu', 'Siruppakkam', 'Arasangudi', 'Keelkuppam', 'Nainarapalayam', 'V. Alambalam', 'V. Kootroad'] },
  { bus: 40, stops: ['Othiyathur', 'Naduvalur', 'Thedavur', 'Anayampatti Pudhur', 'Chinnapunalvasal', 'Periyapunalvasal', 'Sathappadi', 'Thenkumarai', 'Vadakumarai', 'Sarvoy', 'Sarvoy Pudhur'] },
];

export const busRoutes = listedBusRoutes.filter(({ bus }) => bus !== 22 && bus !== 23);
