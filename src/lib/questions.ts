export type CategoryId = 'cad'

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
    id: 'cad',
    name: 'CAD Exam Prep',
    blurb: 'ServiceNow CAD practice questions',
    emoji: '📘',
    tone: 'bg-primary text-primary-foreground',
  },
]

export const ROUND_LENGTH: Record<CategoryId, number> = {
  cad: 48,
}

export const QUESTIONS: Question[] = [
  {
    id: 'cad-1',
    category: 'cad',
    prompt: 'Which one of the following is NOT a UI Action type?',
    options: [
      'Form choice',
      'Form button',
      'List banner button',
      'List choice',
    ],
    fact: '',
  },

  {
    id: 'cad-2',
    category: 'cad',
    prompt: 'Which objects can be used in Inbound Action scripts?',
    options: [
      'Event',
      'Email',
      'Current',
      'Producer',
    ],
    fact: '',
  },

  {
    id: 'cad-3',
    category: 'cad',
    prompt:
      "Which Report Type(s) can be created by right-clicking on a column header in a table's list?",
    options: [
      'Bar Chart and Pie Chart',
      'Bar Chart',
      'Bar Chart, Pie Chart, and Histogram',
      'Bar Chart, Pie Chart, Histogram, and Line',
    ],
    fact: '',
  },

  {
    id: 'cad-4',
    category: 'cad',
    prompt:
      'What are some of the benefits of extending an existing table such as the Task table when creating a new application?',
    options: [
      'a, b, and c',
      'You can repurpose existing fields by simply changing the label.',
      'Use existing fields with no modifications.',
      'Existing logic from the parent table will be automatically applied to the new table.',
    ],
    fact: '',
  },

  {
    id: 'cad-5',
    category: 'cad',
    prompt: 'Which one of the following is true for GlideUser (g_user) methods?',
    options: [
      'Can be used in Client Scripts, UI Policies, and UI Actions',
      'Can be used in Business Rules, and Scripts Includes',
      'Can be used in Business Rules only',
      'Can be used in Client Scripts and UI Policies only',
    ],
    fact: '',
  },

  {
    id: 'cad-6',
    category: 'cad',
    prompt:
      'What is the maximum number of test cases that can be added to a suite in ATF ?',
    options: [
      'There is no such limit. You can have one suite with many test cases.',
      'The limit depends on the type of application - whether it is in global scope or custom scope',
      'The limit depends on the ServiceNow instance version',
      'The limit depends on the type of application - whether it is in global scope or custom scope and ServiceNow instance version',
    ],
    fact: '',
  },

  {
    id: 'cad-7',
    category: 'cad',
    prompt:
      'Which of the following are true for reports in ServiceNow? (Choose three.)',
    options: [
      'Can be a graphical representation of data.',
      'Can be scheduled to be run and distributed by email.',
      'Can be run on demand by authorized users.',
      'Any user can see any report shared with them',
    ],
    fact: '',
  },

  {
    id: 'cad-8',
    category: 'cad',
    prompt: 'What is a Module?',
    options: [
      'The functionality within an application menu such as opening a page in the content frame or a separate tab or window',
      'A way of helping users quickly access information and services by filtering the items in the Application Navigator',
      'A group of menus, or pages, providing related information and functionality to end-users',
      'A web-based way of providing software to end-users',
    ],
    fact: '',
  },

  {
    id: 'cad-9',
    category: 'cad',
    prompt:
      'Which of the following statements are true for the Form Designer? (Choose three.)',
    options: [
      'To add a field to the form layout, drag the field from the Fields tab to the desired destination on the form.',
      'To remove a field from the form layout, hover over the field to enable the Action buttons, and select the Delete (X) button.',
      "To create a new field on a form's table, drag the appropriate data type from the Field Types tab to the form and then configure the new field",
      'To add a section to the form layout, drag it from the Field Types tab to the desired destination on the form.',
    ],
    fact: '',
  },

  {
    id: 'cad-10',
    category: 'cad',
    prompt:
      'When creating new application files in a scoped application, cross scope access is turned on by default in which of the following?',
    options: [
      'Table',
      'Workflow',
      'Script Include',
      'REST messages',
    ],
    fact: '',
  },
]
export interface RoundQuestion {
  id: string
  prompt: string
  options: string[]
  correctIndexes: number[]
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
