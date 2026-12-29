import { Domain, YearLevel } from '../types';

export interface YearProfile {
  year: YearLevel;
  ages: string;
  headline: string;
  summary: string;
  highlightBadge: string;
  writingFormat: string;
  focusTopics: string[];
}

export interface StudyGuide {
  id: string;
  year: YearLevel;
  domain: Domain;
  title: string;
  readMinutes: number;
  summary: string;
  keyRules: string[];
  example: {
    label: string;
    content: string;
    note?: string;
  };
  commonTrap: string;
}

export const YEAR_PROFILES: Record<YearLevel, YearProfile> = {
  3: {
    year: 3,
    ages: 'Ages 8–9',
    headline: 'First NAPLAN Adventure',
    summary: 'Gentle practice built around stories, everyday Australian spelling, times tables, and paper-friendly writing.',
    highlightBadge: 'Writing is on paper',
    writingFormat: '40 min on paper',
    focusTopics: ['Homophones (to/too/two)', 'Main idea & clues', 'Place value & time', 'Short story structure'],
  },
  5: {
    year: 5,
    ages: 'Ages 10–11',
    headline: 'Strong Foundations Quest',
    summary: 'Build fluency with persuasive paragraphs, apostrophes, speech marks, fractions, decimals, and timetables.',
    highlightBadge: 'Online (Paper 2028)',
    writingFormat: '42 min online · paper from 2028',
    focusTopics: ['Apostrophes & speech marks', 'Inferring character feelings', 'Fractions & decimals', 'Persuasive reasons'],
  },
  7: {
    year: 7,
    ages: 'Ages 12–13',
    headline: 'High School Launchpad',
    summary: 'Step up with Non-Calculator → Calculator Numeracy, ratios, integers, active/passive voice, and deep inference.',
    highlightBadge: 'Non-Calc + Calculator',
    writingFormat: '42 min online',
    focusTopics: ['Algebra & ratios', 'Non-Calc → Calc switch', 'Semicolons & colons', 'Tone & author purpose'],
  },
  9: {
    year: 9,
    ages: 'Ages 14–15',
    headline: 'Exam Confidence Tier',
    summary: 'Master Pythagoras, index laws, reverse percentages, rhetoric, dangling modifiers, and multi-paragraph essays.',
    highlightBadge: 'Non-Calc + Calculator',
    writingFormat: '42 min online',
    focusTopics: ['Index laws & gradients', 'Pythagoras & % change', 'Embedded clauses', 'Counter-arguments'],
  },
};

export const STUDY_GUIDES: StudyGuide[] = [
  // ─── YEAR 3 ───────────────────────────────────────────────────────────────
  {
    id: 'sg3-reading',
    year: 3,
    domain: 'reading',
    title: 'Reading Detective: Clues & Main Idea',
    readMinutes: 2,
    summary: 'Good readers spot facts right on the page AND look for clues the author hides between the lines.',
    keyRules: [
      'Read the question first so your eyes know what clue to hunt for.',
      'Check the exact words around an unfamiliar word to guess its meaning.',
      'Ask: "What is this whole story or article mostly about?" for main idea questions.',
    ],
    example: {
      label: 'Example clue',
      content: '“Mia peeked through the front window and laughed softly.”',
      note: 'The text never says “Mia was amused”, but “laughed softly” is the clue!',
    },
    commonTrap: 'Don’t pick an answer just because it has one word from the story—check that the whole sentence is true.',
  },
  {
    id: 'sg3-conventions',
    year: 3,
    domain: 'conventions',
    title: 'Homophones & Capital Letter Rules',
    readMinutes: 2,
    summary: 'Words that sound the same can have totally different spellings and meanings.',
    keyRules: [
      'to = direction ("go to school") · too = also/very ("too hot") · two = number 2.',
      'Always capitalise the start of sentences, days (Monday), and place names (Sydney Harbour).',
      'Put commas between items in a list: apples, pears and bananas.',
    ],
    example: {
      label: 'Quick swap check',
      content: '“I packed two apples.” (number) vs “I am coming too!” (also)',
      note: 'Try replacing “too” with “also” — if it still makes sense, use two o’s!',
    },
    commonTrap: 'Don’t add a capital letter to common nouns like “tree”, “dog”, or “school”.',
  },
  {
    id: 'sg3-numeracy',
    year: 3,
    domain: 'numeracy',
    title: 'Place Value, Time & Perimeter',
    readMinutes: 2,
    summary: 'Break bigger numbers into hundreds, tens, and ones to solve problems fast in your head.',
    keyRules: [
      'In 472: 4 is 400 (hundreds), 7 is 70 (tens), 2 is 2 (ones).',
      'Perimeter means the distance ALL the way around the outside of a shape.',
      'Count forward on a clock in 5- or 10-minute hops to find finishing times.',
    ],
    example: {
      label: 'Worked example',
      content: 'Square bed with 5 m sides → Perimeter = 5 + 5 + 5 + 5 = 20 m.',
      note: 'Remember: 4 equal sides on every square!',
    },
    commonTrap: 'In word problems, underline “altogether” (add) vs “how many MORE / left” (subtract).',
  },
  {
    id: 'sg3-writing',
    year: 3,
    domain: 'writing',
    title: '5-30-5 Story Builder (Paper Friendly)',
    readMinutes: 2,
    summary: 'Year 3 Writing is done on paper, so practising a quick 3-box plan helps your ideas flow.',
    keyRules: [
      '5 min Plan: Beginning (Who & Where), Middle (Problem!), End (How it’s fixed).',
      '30 min Write: Leave a blank line or indent to start each new paragraph.',
      '5 min Edit: Check capital letters, full stops, and tricky words like “because” and “excited”.',
    ],
    example: {
      label: 'Strong opener',
      content: '“Click! The tiny wooden door behind the gum tree swung open on its own.”',
      note: 'A sound effect or action hook grabs the marker’s attention straight away.',
    },
    commonTrap: 'Avoid rushing the ending with “and then I woke up and it was a dream”.',
  },

  // ─── YEAR 5 ───────────────────────────────────────────────────────────────
  {
    id: 'sg5-reading',
    year: 5,
    domain: 'reading',
    title: 'Figurative Language & Author Purpose',
    readMinutes: 3,
    summary: 'Year 5 passages test WHY an author chose specific words, similes, or arguments.',
    keyRules: [
      'Ask the author’s goal: Entertain (story), Inform (facts), or Persuade (convince).',
      'Similes compare using “like” or “as”; metaphors say one thing IS another.',
      'When an author mentions an opposite view, they are usually knocking it down to sound convincing.',
    ],
    example: {
      label: 'Spotting imagery',
      content: '“The uneven leg caught the wind like a rudder.”',
      note: 'A rudder steers a boat — so the simile shows the leg steadied the lantern.',
    },
    commonTrap: 'Watch out for literal answers when the question asks what a phrase *suggests* or *implies*.',
  },
  {
    id: 'sg5-conventions',
    year: 5,
    domain: 'conventions',
    title: 'Apostrophes, Speech Marks & Aussie Spelling',
    readMinutes: 3,
    summary: 'Three of the most frequently tested Year 5 grammar traps—master them once and keep the marks!',
    keyRules: [
      'Possession for ONE owner: the student’s bag. Never add an apostrophe to plain plurals (mangoes, cherries).',
      'its = belongs to it (“wagged its tail”). it’s = it is / it has.',
      'Australian English uses -our (colour, favourite) and -ise (organise).',
    ],
    example: {
      label: 'Direct speech punctuation',
      content: '“Wait for me!” called Noah.',
      note: 'The ! sits INSIDE the speech marks, and “called” stays lowercase.',
    },
    commonTrap: 'The “greengrocer’s apostrophe”: “tomatoe’s” and “banana’s” are always wrong for plurals.',
  },
  {
    id: 'sg5-numeracy',
    year: 5,
    domain: 'numeracy',
    title: 'Fractions, Decimals & Area vs Perimeter',
    readMinutes: 3,
    summary: 'Line up place values carefully and keep equivalent fractions balanced top and bottom.',
    keyRules: [
      'Equivalent fractions: multiply top and bottom by the SAME number (3/4 = 9/12).',
      'Comparing decimals: add trailing zeros (3.4 → 3.40) so they are easy to compare to 3.35.',
      'Area = length × width (square metres, m²). Perimeter = add all sides.',
    ],
    example: {
      label: 'Order of operations',
      content: '4 + 6 × 3 → multiply FIRST (6 × 3 = 18), then add → 4 + 18 = 22.',
      note: 'Doing 4 + 6 first gives 30 — a classic NAPLAN trap!',
    },
    commonTrap: 'On bus timetables, count across the hour safely (8:35 → 9:00 is 25 min, + 2 min = 27 min).',
  },
  {
    id: 'sg5-writing',
    year: 5,
    domain: 'writing',
    title: 'Persuasive Paragraph Power (PEEL)',
    readMinutes: 3,
    summary: 'Strong persuasive essays use clear paragraphs so markers can award maximum structure and ideas marks.',
    keyRules: [
      'Point: State one clear reason at the start of the paragraph.',
      'Explain: Tell the reader why that reason matters.',
      'Example: Give a realistic school or everyday Australian example.',
      'Link: Connect back to your main opinion using strong modality (must, vital, clearly).',
    ],
    example: {
      label: 'High-impact sentence',
      content: '“Surely a native garden that saves thousands of litres of water is the smarter choice for our school.”',
      note: 'Combines persuasive adverb (“Surely”) with concrete evidence.',
    },
    commonTrap: 'Don’t sit on the fence — pick ONE clear side and argue it confidently.',
  },

  // ─── YEAR 7 ───────────────────────────────────────────────────────────────
  {
    id: 'sg7-reading',
    year: 7,
    domain: 'reading',
    title: 'Synthesis, Cause & Effect & Tone',
    readMinutes: 3,
    summary: 'Year 7 moves from finding single facts to linking multi-step chains and analysing tone.',
    keyRules: [
      'Trace cause → effect chains using arrows in your head (Currents → Upwelling → Plankton → Whales).',
      'Watch transitions like “far more than”, “yet”, and “instead” — they signal the author’s real point.',
      '“Show, don’t tell” lines reveal emotion through body language (e.g. exhaling a held breath = relief).',
    ],
    example: {
      label: 'Reading between the lines',
      content: 'He set a spare concession stub quietly beside her coins.',
      note: 'Quiet action reveals kindness and tact without using the word “generous”.',
    },
    commonTrap: 'Avoid extreme answers containing “always” or “never” unless the passage truly supports them.',
  },
  {
    id: 'sg7-conventions',
    year: 7,
    domain: 'conventions',
    title: 'Active Voice, Colons & Practice/Practise',
    readMinutes: 3,
    summary: 'Spot sentence-level structure cleanly—these are high-yield marks in Year 7 Language.',
    keyRules: [
      'Active voice: subject DOES the action (“Ava scored the goal”). Passive: action happens TO the subject.',
      'Comma splice fix: join two full sentences with a semicolon (;), full stop, or conjunction — NOT just a comma.',
      'Australian English: practiCe = noun (the ice / noun); practiSe = verb (action).',
    ],
    example: {
      label: 'Colon rule',
      content: 'Pack three items: a torch, spare batteries and a raincoat.',
      note: 'Only place a colon AFTER a complete sentence that can stand on its own.',
    },
    commonTrap: 'After prepositions (“between you and ___”), use “me”, NOT “I”!',
  },
  {
    id: 'sg7-numeracy',
    year: 7,
    domain: 'numeracy',
    title: 'Non-Calc Mastery: Ratios, Integers & Angles',
    readMinutes: 3,
    summary: 'Year 7 Numeracy locks the calculator at the start—mental shortcuts save precious minutes!',
    keyRules: [
      'Ratios scale together: if 2 : 3 has 10 on the left (×5), multiply the right by 5 too → 15.',
      'Angles inside EVERY triangle sum to 180°.',
      'Mental percentages: 25% = ÷4, 10% = move decimal left 1 place, 15% = 10% + half of 10%.',
    ],
    example: {
      label: 'Solving 2-step algebra',
      content: '3x + 4 = 22  →  3x = 18  →  x = 6.',
      note: 'Always undo +/− before multiplying or dividing.',
    },
    commonTrap: 'In percentage discounts, don’t stop at the discount amount ($51) — subtract from the original price ($340 − $51 = $289)!',
  },
  {
    id: 'sg7-writing',
    year: 7,
    domain: 'writing',
    title: 'Rebuttals & Showing Tension',
    readMinutes: 3,
    summary: 'To reach Strong and Exceeding in Year 7, vary your sentence lengths and handle counter-arguments smoothly.',
    keyRules: [
      'Mix short, punchy sentences for drama with longer complex sentences for detail.',
      'Add a rebuttal paragraph: “While some argue X, evidence shows Y…”',
      'Check tense consistency — don’t drift from past (“walked”) to present (“runs”).',
    ],
    example: {
      label: 'Sentence rhythm',
      content: '“Two dollars short. Hannah stared at the damp coins in her palm while rain drummed steadily overhead.”',
      note: 'Short fragment creates immediate tension; longer line paints the scene.',
    },
    commonTrap: 'Don’t spend 12 minutes planning — cap your plan at 5 minutes so you finish the ending cleanly.',
  },

  // ─── YEAR 9 ───────────────────────────────────────────────────────────────
  {
    id: 'sg9-reading',
    year: 9,
    domain: 'reading',
    title: 'Rhetoric, Ethos & Literary Contrast',
    readMinutes: 4,
    summary: 'Year 9 Reading tests how writers structure persuasive arguments and layer symbolism in fiction.',
    keyRules: [
      'Concession + Rebuttal: admitting a real cost (“maintenance is real”) builds credibility before outweighing it.',
      'Watch parallel sentence structures at the end of persuasive pieces—they highlight the core contrast.',
      'In narratives, recurring objects (like an antique clock or watch) often symbolise a deeper theme.',
    ],
    example: {
      label: 'Parallel contrast',
      content: '“A city built for concrete treats shade as a luxury. A resilient city treats canopy cover as infrastructure.”',
      note: 'Matching rhythm makes the argument feel inevitable and memorable.',
    },
    commonTrap: 'Distinguish between what a speaker *claims* as fact versus what the text proves with data.',
  },
  {
    id: 'sg9-conventions',
    year: 9,
    domain: 'conventions',
    title: 'Modifiers, Semicolons & Embedded Clauses',
    readMinutes: 4,
    summary: 'Precision marks separate Strong from Exceeding in Year 9 Conventions of Language.',
    keyRules: [
      'Conjunctive adverbs (“however”, “therefore”) between two full clauses take ; however, .',
      'Non-essential embedded clauses need a MATCHING pair of commas before and after.',
      'Dangling modifier check: the person doing the opening -ing action must appear right after the comma!',
    ],
    example: {
      label: 'Fixing a dangling modifier',
      content: '✓ “Walking through the gardens, we admired the orchids.” (NOT “the orchids smelled sweet” — orchids don’t walk!)',
      note: 'Also remember: fewer = countable (“fewer spectators”); less = uncountable (“less time”).',
    },
    commonTrap: 'Double-letter traps: ac-COM-Modate (2 c, 2 m), oc-cu-RR-ence (2 c, 2 r), con-SEN-sus (s in middle).',
  },
  {
    id: 'sg9-numeracy',
    year: 9,
    domain: 'numeracy',
    title: 'Index Laws, Gradients, Pythagoras & % Change',
    readMinutes: 4,
    summary: 'High-value formulas worth locking into memory for both Non-Calculator and Calculator sections.',
    keyRules: [
      'Index laws (same base): multiply → add powers; divide → subtract powers.',
      'Gradient m = (y₂ − y₁) ÷ (x₂ − x₁).',
      'Pythagoras: a² + b² = c² (watch common triples: 3-4-5, 6-8-10, 9-12-15!).',
      'Reverse %: if $96 is AFTER a 20% discount, $96 = 80%, so Original = 96 ÷ 0.80 = $120.',
    ],
    example: {
      label: 'Simple Interest',
      content: 'I = P × r × t = 1200 × 0.05 × 3 = $180.',
      note: 'Convert percentage rate to decimal first (5% = 0.05).',
    },
    commonTrap: 'For % increase, divide the CHANGE by the ORIGINAL value (not the new value!).',
  },
  {
    id: 'sg9-writing',
    year: 9,
    domain: 'writing',
    title: 'Exceeding-Level Craft & Precision',
    readMinutes: 4,
    summary: 'Markers reward mature control of tone, cohesion, and punctuation accuracy over sheer length.',
    keyRules: [
      'Target 400–500 purposeful words; quality and structure outscore rambling pages.',
      'Deploy advanced punctuation accurately at least twice (colon, semicolon, em dash).',
      'Use cohesive ties across paragraphs (“Equally vital…”, “Beyond immediate cost…”) instead of “Firstly/Secondly”.',
    ],
    example: {
      label: 'Sophisticated cohesion',
      content: '“Convenience is fleeting; climate resilience, by contrast, compounds over decades.”',
      note: 'Concise, authoritative, and demonstrates semicolon mastery.',
    },
    commonTrap: 'Read your opening and closing paragraphs side-by-side during the 5-minute edit to confirm they echo cleanly.',
  },
];

export function getGuidesForYear(year: YearLevel): StudyGuide[] {
  return STUDY_GUIDES.filter((g) => g.year === year);
}
