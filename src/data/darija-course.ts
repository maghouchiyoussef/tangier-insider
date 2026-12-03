// "Learn Darija" mini-course. All words come from the Darija guide, which was
// checked by a native speaker from Tangier. Add new lessons here only after review.

export type Word = { en: string; darija: string; say?: string };
export type Lesson = {
  id: string;
  title: string;
  goal: string;
  words: Word[];
  tip?: string;
};

export const lessons: Lesson[] = [
  {
    id: 'greetings',
    title: 'Greetings and basics',
    goal: 'Say hello, thank you, please and goodbye.',
    words: [
      { en: 'Hello', darija: 'Salam / Salam alaykum', say: 'sa-LAM a-LAY-kum' },
      { en: 'Thank you', darija: 'Shukran', say: 'SHOO-kran' },
      { en: 'Please', darija: 'Afak', say: 'a-FAK' },
      { en: 'Yes / No', darija: 'Iyeh / La', say: 'EE-yeh / la' },
      { en: 'OK', darija: 'Wakha', say: 'WA-kha' },
      { en: 'Excuse me / sorry', darija: 'Smeh li', say: 'SMEH-lee' },
      { en: 'Goodbye', darija: 'Bslama', say: 'b-sla-MA' },
      { en: 'Good / great', darija: 'Mzyan', say: 'm-ZYAN' },
    ],
    tip: 'Start every conversation with "Salam". It opens doors in Tangier.',
  },
  {
    id: 'saying-no',
    title: 'Saying no politely',
    goal: 'Turn down offers without being rude.',
    words: [
      { en: 'No, thank you', darija: 'La, shukran' },
      { en: "I don't need anything", darija: 'Ma bghit walou' },
      { en: "I don't understand", darija: 'Ma fhemtsh' },
    ],
    tip: 'A smile, "La, shukran" and walking on is usually all you need.',
  },
  {
    id: 'shopping',
    title: 'Shopping and bargaining',
    goal: 'Ask the price and negotiate in the souk.',
    words: [
      { en: 'How much?', darija: 'Bshhal?' },
      { en: 'Too expensive', darija: 'Ghali bzaf' },
      { en: 'Lower it a little', darija: 'Nqes shwiya' },
      { en: 'A lot / very', darija: 'Bzaf' },
    ],
  },
  {
    id: 'dirhams',
    title: 'Prices in dirhams',
    goal: 'Understand the prices you hear in shops, cafés and taxis.',
    words: [
      { en: '2 dirhams', darija: 'Zouj drahem', say: 'zoozh dra-HEM' },
      { en: '3 dirhams', darija: 'Tlata drahem', say: 'TLA-ta dra-HEM' },
      { en: '5 dirhams', darija: 'Khamsa drahem', say: 'KHAM-sa dra-HEM' },
      { en: '10 dirhams', darija: 'Ashra drahem', say: 'ASH-ra dra-HEM' },
      { en: '11 dirhams', darija: 'Hdash l-derhem', say: 'HDASH l-DER-hem' },
      { en: '12 dirhams', darija: 'Tnash l-derhem', say: 'TNASH l-DER-hem' },
      { en: '20 dirhams', darija: 'Ashrin derhem', say: 'ash-REEN DER-hem' },
      { en: '50 dirhams', darija: 'Khamsin derhem', say: 'kham-SEEN DER-hem' },
    ],
    tip: 'Up to 10 say "drahem", from 11 to 19 "l-derhem", from 20 just "derhem". Locals also count in francs: 100 frank = 1 dirham.',
  },
  {
    id: 'getting-around',
    title: 'Getting around',
    goal: 'Find your way and talk to a taxi driver.',
    words: [
      { en: 'Where is…?', darija: 'Fin kayn…?' },
      { en: 'Stop here, please', darija: 'Wqef hna, afak' },
      { en: 'The port', darija: 'L-mersa' },
      { en: 'The medina', darija: 'L-medina' },
    ],
  },
  {
    id: 'cafe',
    title: 'In a café',
    goal: 'Order a mint tea and ask for the bill.',
    words: [
      { en: 'Mint tea', darija: 'Atay' },
      { en: 'Coffee', darija: 'Qahwa' },
      { en: 'The bill, please', darija: 'L-hsab, afak' },
    ],
    tip: 'Many people in Tangier also speak Spanish and French. Starting with "Salam" and switching language is normal.',
  },
];

// All Darija answers, used to build wrong options for the quizzes.
const allWords = lessons.flatMap((l) => l.words);

// Small deterministic shuffle so quizzes are the same on every build.
function seeded(seed: number) {
  let s = seed;
  return () => ((s = (s * 9301 + 49297) % 233280) / 233280);
}

export function quizFor(lesson: Lesson, lessonIndex: number) {
  const rand = seeded(lessonIndex + 1);
  return lesson.words.map((w, i) => {
    const pool = allWords.filter((o) => o.darija !== w.darija);
    const wrong: string[] = [];
    while (wrong.length < 3) {
      const pick = pool[Math.floor(rand() * pool.length)].darija;
      if (!wrong.includes(pick)) wrong.push(pick);
    }
    const options = [...wrong];
    options.splice(Math.floor(rand() * 4), 0, w.darija);
    return { id: `${lesson.id}-${i}`, question: w.en, options, answer: w.darija };
  });
}
