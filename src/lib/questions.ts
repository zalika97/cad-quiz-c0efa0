export type CategoryId = 'science' | 'geography' | 'history' | 'arts' | 'mixed'

export interface Question {
  id: string
  category: Exclude<CategoryId, 'mixed'>
  prompt: string
  /** The first option is always the correct one. Options are shuffled per round. */
  options: [string, string, string, string]
  fact: string
}

export interface Category {
  id: CategoryId
  name: string
  blurb: string
  emoji: string
  /** Tailwind background class for the category tile. */
  tone: string
}

export const CATEGORIES: Category[] = [
  {
    id: 'mixed',
    name: 'Mixed Bag',
    blurb: 'Ten questions from every topic',
    emoji: '🎲',
    tone: 'bg-primary text-primary-foreground',
  },
  {
    id: 'science',
    name: 'Science',
    blurb: 'Atoms, planets, and the human body',
    emoji: '🔬',
    tone: 'bg-accent text-accent-foreground',
  },
  {
    id: 'geography',
    name: 'Geography',
    blurb: 'Capitals, oceans, and landmarks',
    emoji: '🌍',
    tone: 'bg-success text-success-foreground',
  },
  {
    id: 'history',
    name: 'History',
    blurb: 'Moments that changed the world',
    emoji: '🏛️',
    tone: 'bg-secondary text-secondary-foreground',
  },
  {
    id: 'arts',
    name: 'Arts & Words',
    blurb: 'Painters, poets, and music',
    emoji: '🎨',
    tone: 'bg-card text-card-foreground',
  },
]

export const ROUND_LENGTH: Record<CategoryId, number> = {
  mixed: 10,
  science: 8,
  geography: 8,
  history: 8,
  arts: 8,
}

export const QUESTIONS: Question[] = [
  // Science
  {
    id: 'sci-1',
    category: 'science',
    prompt: 'Which gas do plants take in from the air to make food?',
    options: ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Helium'],
    fact: 'During photosynthesis, plants turn carbon dioxide and water into sugar, releasing oxygen as a by-product.',
  },
  {
    id: 'sci-2',
    category: 'science',
    prompt: 'What is the hardest natural substance on Earth?',
    options: ['Diamond', 'Quartz', 'Granite', 'Iron'],
    fact: 'Diamond is pure carbon arranged in a rigid crystal lattice, scoring a perfect 10 on the Mohs hardness scale.',
  },
  {
    id: 'sci-3',
    category: 'science',
    prompt: 'How many bones are in the adult human body?',
    options: ['206', '186', '226', '256'],
    fact: 'Babies are born with around 300 bones; many fuse together as we grow, leaving 206.',
  },
  {
    id: 'sci-4',
    category: 'science',
    prompt: 'Which planet is known as the Red Planet?',
    options: ['Mars', 'Venus', 'Jupiter', 'Mercury'],
    fact: 'Iron oxide (rust) in the Martian soil gives the planet its reddish color.',
  },
  {
    id: 'sci-5',
    category: 'science',
    prompt: 'What is the chemical symbol for gold?',
    options: ['Au', 'Ag', 'Gd', 'Go'],
    fact: '"Au" comes from the Latin word for gold, aurum. Ag is silver.',
  },
  {
    id: 'sci-6',
    category: 'science',
    prompt: 'Roughly how fast does light travel in a vacuum?',
    options: [
      '300,000 km per second',
      '30,000 km per second',
      '3,000 km per second',
      '3,000,000 km per second',
    ],
    fact: 'Light from the Sun takes about 8 minutes and 20 seconds to reach Earth.',
  },
  {
    id: 'sci-7',
    category: 'science',
    prompt: 'Which part of an animal cell holds most of its DNA?',
    options: ['Nucleus', 'Ribosome', 'Cell membrane', 'Cytoplasm'],
    fact: 'The nucleus acts as the cell’s control center, storing DNA packed into chromosomes.',
  },
  {
    id: 'sci-8',
    category: 'science',
    prompt: 'What is the largest planet in our solar system?',
    options: ['Jupiter', 'Saturn', 'Neptune', 'Earth'],
    fact: 'Jupiter is so big that more than 1,300 Earths could fit inside it.',
  },

  // Geography
  {
    id: 'geo-1',
    category: 'geography',
    prompt: 'What is the capital city of Australia?',
    options: ['Canberra', 'Sydney', 'Melbourne', 'Perth'],
    fact: 'Canberra was purpose-built as a compromise between rivals Sydney and Melbourne.',
  },
  {
    id: 'geo-2',
    category: 'geography',
    prompt: 'Which is the largest ocean on Earth?',
    options: ['Pacific', 'Atlantic', 'Indian', 'Arctic'],
    fact: 'The Pacific covers about a third of the planet’s surface — more than all land combined.',
  },
  {
    id: 'geo-3',
    category: 'geography',
    prompt: 'Which city stretches across two continents?',
    options: ['Istanbul', 'Cairo', 'Athens', 'Rome'],
    fact: 'The Bosphorus Strait splits Istanbul between Europe and Asia.',
  },
  {
    id: 'geo-4',
    category: 'geography',
    prompt: 'What is the smallest country in the world by area?',
    options: ['Vatican City', 'Monaco', 'San Marino', 'Liechtenstein'],
    fact: 'Vatican City covers about 0.44 km² — smaller than many city parks.',
  },
  {
    id: 'geo-5',
    category: 'geography',
    prompt: 'In which country would you find Machu Picchu?',
    options: ['Peru', 'Mexico', 'Chile', 'Colombia'],
    fact: 'The 15th-century Inca citadel sits high in the Andes, about 2,430 m above sea level.',
  },
  {
    id: 'geo-6',
    category: 'geography',
    prompt: 'What is the largest hot desert in the world?',
    options: ['Sahara', 'Gobi', 'Kalahari', 'Mojave'],
    fact: 'The Sahara is roughly the size of the United States. Antarctica is the largest desert overall — a cold one.',
  },
  {
    id: 'geo-7',
    category: 'geography',
    prompt:
      'Mount Everest sits on the border of Nepal and which other country?',
    options: ['China', 'India', 'Bhutan', 'Pakistan'],
    fact: 'The summit lies on the border between Nepal and the Tibet region of China.',
  },
  {
    id: 'geo-8',
    category: 'geography',
    prompt: 'Which river flows through Paris?',
    options: ['Seine', 'Thames', 'Danube', 'Rhine'],
    fact: 'Paris has 37 bridges crossing the Seine, the oldest standing one ironically called the Pont Neuf — the "New Bridge".',
  },

  // History
  {
    id: 'his-1',
    category: 'history',
    prompt: 'In what year did humans first walk on the Moon?',
    options: ['1969', '1965', '1972', '1959'],
    fact: 'Neil Armstrong and Buzz Aldrin landed with Apollo 11 on 20 July 1969.',
  },
  {
    id: 'his-2',
    category: 'history',
    prompt: 'Who was the first President of the United States?',
    options: [
      'George Washington',
      'Thomas Jefferson',
      'Abraham Lincoln',
      'John Adams',
    ],
    fact: 'Washington took office in 1789 and served two terms.',
  },
  {
    id: 'his-3',
    category: 'history',
    prompt: 'In which year did the Berlin Wall fall?',
    options: ['1989', '1991', '1985', '1961'],
    fact: 'The wall opened on 9 November 1989; Germany reunified less than a year later.',
  },
  {
    id: 'his-4',
    category: 'history',
    prompt: 'In which year did the Titanic sink?',
    options: ['1912', '1905', '1921', '1898'],
    fact: 'The ship struck an iceberg on its maiden voyage from Southampton to New York.',
  },
  {
    id: 'his-5',
    category: 'history',
    prompt: 'Who was the first woman to win a Nobel Prize?',
    options: [
      'Marie Curie',
      'Rosalind Franklin',
      'Ada Lovelace',
      'Florence Nightingale',
    ],
    fact: 'Marie Curie won in Physics in 1903 and again in Chemistry in 1911.',
  },
  {
    id: 'his-6',
    category: 'history',
    prompt:
      'The Magna Carta, sealed in 1215, mainly limited the power of whom?',
    options: [
      'The English king',
      'The Pope',
      'French merchants',
      'The Roman emperor',
    ],
    fact: 'It established that the king was subject to the law — an idea that shaped later constitutions.',
  },
  {
    id: 'his-7',
    category: 'history',
    prompt: 'Who introduced movable-type printing to Europe around 1440?',
    options: [
      'Johannes Gutenberg',
      'Leonardo da Vinci',
      'Galileo Galilei',
      'Martin Luther',
    ],
    fact: 'Gutenberg’s press made books far cheaper, helping spread literacy across Europe.',
  },
  {
    id: 'his-8',
    category: 'history',
    prompt: 'Which Wonder of the Ancient World stood in Alexandria, Egypt?',
    options: [
      'The Lighthouse',
      'The Hanging Gardens',
      'The Colossus',
      'The Temple of Artemis',
    ],
    fact: 'The Pharos lighthouse guided ships for over 1,500 years before earthquakes toppled it.',
  },

  // Arts & Words
  {
    id: 'art-1',
    category: 'arts',
    prompt: 'Who painted the Mona Lisa?',
    options: [
      'Leonardo da Vinci',
      'Michelangelo',
      'Raphael',
      'Vincent van Gogh',
    ],
    fact: 'Leonardo worked on the portrait for years; it now hangs behind glass in the Louvre.',
  },
  {
    id: 'art-2',
    category: 'arts',
    prompt: 'How many strings does a standard guitar have?',
    options: ['6', '4', '5', '8'],
    fact: 'Standard tuning, low to high, is E–A–D–G–B–E.',
  },
  {
    id: 'art-3',
    category: 'arts',
    prompt: 'Who wrote "Romeo and Juliet"?',
    options: [
      'William Shakespeare',
      'Charles Dickens',
      'Jane Austen',
      'Geoffrey Chaucer',
    ],
    fact: 'Shakespeare wrote it in the mid-1590s, borrowing the plot from an earlier poem.',
  },
  {
    id: 'art-4',
    category: 'arts',
    prompt:
      'Which composer kept writing masterpieces after losing his hearing?',
    options: [
      'Ludwig van Beethoven',
      'Wolfgang Amadeus Mozart',
      'Johann Sebastian Bach',
      'Frédéric Chopin',
    ],
    fact: 'Beethoven was almost completely deaf when he completed his Ninth Symphony.',
  },
  {
    id: 'art-5',
    category: 'arts',
    prompt: 'In which city is the Louvre museum?',
    options: ['Paris', 'Rome', 'Madrid', 'Vienna'],
    fact: 'The Louvre began life as a royal fortress in the late 12th century.',
  },
  {
    id: 'art-6',
    category: 'arts',
    prompt: 'The haiku form of poetry comes from which country?',
    options: ['Japan', 'China', 'Korea', 'India'],
    fact: 'A traditional haiku has three lines of 5, 7, and 5 syllables.',
  },
  {
    id: 'art-7',
    category: 'arts',
    prompt:
      'What do you call a word that reads the same backwards, like "level"?',
    options: ['Palindrome', 'Anagram', 'Homonym', 'Acronym'],
    fact: 'The word comes from Greek, meaning "running back again".',
  },
  {
    id: 'art-8',
    category: 'arts',
    prompt: 'Which instrument usually has 88 keys?',
    options: ['Piano', 'Accordion', 'Harpsichord', 'Organ'],
    fact: 'A modern piano has 52 white keys and 36 black keys.',
  },
]

export interface RoundQuestion {
  id: string
  prompt: string
  options: string[]
  correctIndex: number
  fact: string
  category: Question['category']
}

function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/** Builds a fresh, shuffled round. Call from an event handler, never during render. */
export function buildRound(category: CategoryId): RoundQuestion[] {
  const pool =
    category === 'mixed'
      ? QUESTIONS
      : QUESTIONS.filter((q) => q.category === category)

  return shuffle(pool)
    .slice(0, ROUND_LENGTH[category])
    .map((q) => {
      const options = shuffle(q.options)
      return {
        id: q.id,
        prompt: q.prompt,
        options,
        correctIndex: options.indexOf(q.options[0]),
        fact: q.fact,
        category: q.category,
      }
    })
}

export function getCategory(id: CategoryId): Category {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0]
}

export function verdict(score: number, total: number) {
  const ratio = total === 0 ? 0 : score / total
  if (ratio === 1)
    return { title: 'Flawless!', note: 'Every single one. Take a bow.' }
  if (ratio >= 0.8)
    return { title: 'Sharp as a tack', note: 'Just a whisker off perfect.' }
  if (ratio >= 0.6)
    return {
      title: 'Nicely done',
      note: 'A solid round — you know your stuff.',
    }
  if (ratio >= 0.4)
    return { title: 'Not bad at all', note: 'Halfway there. Another round?' }
  return { title: 'Warm-up round', note: 'Every quiz master starts somewhere.' }
}
