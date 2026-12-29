import { Domain, ProficiencyLevel, WritingCriterion, YearLevel } from '../types';
import { colors } from '../theme/tokens';

export const YEAR_LEVELS: YearLevel[] = [3, 5, 7, 9];

export interface DomainInfo {
  id: Domain;
  name: string;
  shortName: string;
  subtitle: string;
  color: string;
  darkColor: string;
  lightBg: string;
  officialMinutes: Record<YearLevel, number>;
  notes: string;
}

export const DOMAIN_INFO: Record<Domain, DomainInfo> = {
  writing: {
    id: 'writing',
    name: 'Writing',
    shortName: 'Write',
    subtitle: 'Narrative & persuasive prompts',
    color: colors.writing,
    darkColor: colors.writingDark,
    lightBg: colors.writingLight,
    officialMinutes: { 3: 40, 5: 42, 7: 42, 9: 42 },
    notes: '2027: Year 3 is on paper; Years 5, 7 & 9 are online. From 2028, Year 5 returns to pen & paper.',
  },
  reading: {
    id: 'reading',
    name: 'Reading',
    shortName: 'Reading',
    subtitle: 'Stories, articles & inference',
    color: colors.reading,
    darkColor: colors.readingDark,
    lightBg: colors.readingLight,
    officialMinutes: { 3: 45, 5: 50, 7: 65, 9: 65 },
    notes: 'Tailored/adaptive online test covering literal and inferential skills.',
  },
  conventions: {
    id: 'conventions',
    name: 'Conventions of Language',
    shortName: 'Language',
    subtitle: 'Spelling, grammar & punctuation',
    color: colors.conventions,
    darkColor: colors.conventionsDark,
    lightBg: colors.conventionsLight,
    officialMinutes: { 3: 45, 5: 45, 7: 45, 9: 45 },
    notes: 'Tests Australian spelling, grammar, sentence structure & punctuation.',
  },
  numeracy: {
    id: 'numeracy',
    name: 'Numeracy',
    shortName: 'Numeracy',
    subtitle: 'Number, algebra, geometry & data',
    color: colors.numeracy,
    darkColor: colors.numeracyDark,
    lightBg: colors.numeracyLight,
    officialMinutes: { 3: 45, 5: 50, 7: 65, 9: 65 },
    notes: 'Years 7 & 9 start with Non-Calculator before unlocking the calculator.',
  },
};

// Official order schools administer NAPLAN tests
export const OFFICIAL_TEST_ORDER: Domain[] = [
  'writing',
  'reading',
  'conventions',
  'numeracy',
];

export const PROFICIENCY_META: Record<
  ProficiencyLevel,
  {
    label: string;
    shortLabel: string;
    description: string;
    color: string;
    bg: string;
    minPct: number;
  }
> = {
  exceeding: {
    label: 'Exceeding',
    shortLabel: 'Exceeding',
    description: 'Result exceeds expectations for this year level. Awesome effort!',
    color: colors.exceeding,
    bg: colors.exceedingBg,
    minPct: 82,
  },
  strong: {
    label: 'Strong',
    shortLabel: 'Strong',
    description: 'Meeting challenging but reasonable expectations for this year level.',
    color: colors.strong,
    bg: colors.strongBg,
    minPct: 62,
  },
  developing: {
    label: 'Developing',
    shortLabel: 'Developing',
    description: 'Working toward expectations. Focused practice will build confidence fast!',
    color: colors.developing,
    bg: colors.developingBg,
    minPct: 40,
  },
  support: {
    label: 'Needs additional support',
    shortLabel: 'Building up',
    description: 'Great place to start! Try Core warm-up quests to strengthen foundations.',
    color: colors.support,
    bg: colors.supportBg,
    minPct: 0,
  },
};

// Official 10-criterion NAPLAN writing marking guide structure
// Narrative total = 47 marks, Persuasive total = 48 marks
export const WRITING_CRITERIA: WritingCriterion[] = [
  {
    id: 'audience',
    label: 'Audience',
    description: 'Engages and orients the reader with clear tone and purpose.',
    maxScore: 6,
    genres: ['Narrative', 'Persuasive'],
  },
  {
    id: 'text_structure',
    label: 'Text structure',
    description:
      'Narrative: orientation, complication, resolution. Persuasive: intro, reasons, conclusion.',
    maxScore: 4,
    genres: ['Narrative', 'Persuasive'],
  },
  {
    id: 'ideas',
    label: 'Ideas',
    description: 'Selects, develops, and connects thoughtful ideas suited to the prompt.',
    maxScore: 5,
    genres: ['Narrative', 'Persuasive'],
  },
  {
    id: 'character_setting',
    label: 'Character & setting',
    description: 'Portrays believable characters and vivid places with telling detail.',
    maxScore: 4,
    genres: ['Narrative'],
  },
  {
    id: 'persuasive_devices',
    label: 'Persuasive devices',
    description: 'Uses modality, rhetorical questions, emotive language, or evidence effectively.',
    maxScore: 5,
    genres: ['Persuasive'],
  },
  {
    id: 'vocabulary',
    label: 'Vocabulary',
    description: 'Chooses precise, expressive, topic-appropriate words.',
    maxScore: 5,
    genres: ['Narrative', 'Persuasive'],
  },
  {
    id: 'cohesion',
    label: 'Cohesion',
    description: 'Links sentences and ideas smoothly using connectives and clear references.',
    maxScore: 4,
    genres: ['Narrative', 'Persuasive'],
  },
  {
    id: 'paragraphing',
    label: 'Paragraphing',
    description: 'Organises writing into logical, well-paced paragraphs.',
    maxScore: 3,
    genres: ['Narrative', 'Persuasive'],
  },
  {
    id: 'sentence_structure',
    label: 'Sentence structure',
    description: 'Writes grammatically sound simple, compound, and complex sentences.',
    maxScore: 6,
    genres: ['Narrative', 'Persuasive'],
  },
  {
    id: 'punctuation',
    label: 'Punctuation',
    description: 'Uses capitals, commas, apostrophes, speech marks, and colons accurately.',
    maxScore: 5,
    genres: ['Narrative', 'Persuasive'],
  },
  {
    id: 'spelling',
    label: 'Spelling',
    description: 'Spells common and challenging Australian English words accurately.',
    maxScore: 5,
    genres: ['Narrative', 'Persuasive'],
  },
];

export const XP_LEVELS = [
  { level: 1, title: 'Joey', minXp: 0 },
  { level: 2, title: 'Hopper', minXp: 120 },
  { level: 3, title: 'Scout', minXp: 300 },
  { level: 4, title: 'Tracker', minXp: 550 },
  { level: 5, title: 'Explorer', minXp: 900 },
  { level: 6, title: 'Scholar', minXp: 1350 },
  { level: 7, title: 'Champion', minXp: 1900 },
  { level: 8, title: 'Star Hopper', minXp: 2600 },
  { level: 9, title: 'Quiz Master', minXp: 3400 },
  { level: 10, title: 'Outback Legend', minXp: 4400 },
];

export function getXpLevel(xp: number) {
  let current = XP_LEVELS[0];
  let next = XP_LEVELS[1];
  for (let i = 0; i < XP_LEVELS.length; i++) {
    if (xp >= XP_LEVELS[i].minXp) {
      current = XP_LEVELS[i];
      next = XP_LEVELS[i + 1] ?? {
        level: current.level + 1,
        title: 'NAPLAN All-Star',
        minXp: current.minXp + 1200,
      };
    }
  }
  const span = Math.max(1, next.minXp - current.minXp);
  const progress = Math.min(1, Math.max(0, (xp - current.minXp) / span));
  return { current, next, progress };
}
