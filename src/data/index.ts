import { PASSAGES, READING_QUESTIONS } from './readingBank';
import { CONVENTIONS_QUESTIONS } from './conventionsBank';
import { NUMERACY_QUESTIONS } from './numeracyBank';
import { BONUS_QUESTIONS } from './bonusBank';
import { EXPANSION_PASSAGES, EXPANSION_QUESTIONS } from './expansionBank';
import { Passage, Question, QuizDomain, YearLevel } from '../types';

export const ALL_PASSAGES: Passage[] = [...PASSAGES, ...EXPANSION_PASSAGES];

export const ALL_QUESTIONS: Question[] = [
  ...READING_QUESTIONS,
  ...CONVENTIONS_QUESTIONS,
  ...NUMERACY_QUESTIONS,
  ...BONUS_QUESTIONS,
  ...EXPANSION_QUESTIONS,
];

export const PASSAGE_MAP: Record<string, Passage> = Object.fromEntries(
  ALL_PASSAGES.map((p) => [p.id, p])
);

export const QUESTION_MAP: Record<string, Question> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

export function getQuestions(year: YearLevel, domain: QuizDomain | 'mixed'): Question[] {
  return ALL_QUESTIONS.filter(
    (q) => q.year === year && (domain === 'mixed' || q.domain === domain)
  );
}

export function getQuestionCount(year: YearLevel, domain: QuizDomain): number {
  return getQuestions(year, domain).length;
}

export function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Selects an ordered list of questions for a session.
 * - For Numeracy Year 7/9 mock or full quiz: puts Non-Calculator questions FIRST,
 *   then Calculator-Allowed questions (matching real NAPLAN!).
 * - For Reading: groups questions by passage so the student reads smoothly.
 */
export function buildSessionQuestions(
  year: YearLevel,
  domain: QuizDomain | 'mixed',
  mode: 'quick' | 'adaptive' | 'mock' | 'daily' | 'mistakes',
  questionIds?: string[]
): Question[] {
  if (mode === 'mistakes' && questionIds && questionIds.length > 0) {
    return questionIds.map((id) => QUESTION_MAP[id]).filter(Boolean);
  }

  const pool = getQuestions(year, domain);

  if (domain === 'numeracy' && (year === 7 || year === 9)) {
    const nonCalc = shuffle(pool.filter((q) => q.calculatorAllowed === false));
    const calc = shuffle(pool.filter((q) => q.calculatorAllowed === true));
    if (mode === 'mock') {
      return [...nonCalc, ...calc];
    }
    if (mode === 'quick') {
      return [...nonCalc.slice(0, 3), ...calc.slice(0, 3)];
    }
    return [...nonCalc, ...calc];
  }

  if (domain === 'reading') {
    const passages = shuffle(
      Array.from(new Set(pool.map((q) => q.passageId).filter(Boolean) as string[]))
    );
    const ordered: Question[] = [];
    for (const pid of passages) {
      ordered.push(...pool.filter((q) => q.passageId === pid));
    }
    if (mode === 'quick') return ordered.slice(0, 4);
    return ordered;
  }

  if (domain === 'mixed') {
    if (mode === 'daily') {
      const r = shuffle(getQuestions(year, 'reading')).slice(0, 2);
      const c = shuffle(getQuestions(year, 'conventions')).slice(0, 3);
      const n = shuffle(getQuestions(year, 'numeracy')).slice(0, 3);
      return [...r, ...c, ...n];
    }
    if (mode === 'mock') {
      const r = getQuestions(year, 'reading').slice(0, 4);
      const c = shuffle(getQuestions(year, 'conventions')).slice(0, 4);
      const nNon = getQuestions(year, 'numeracy').filter((q) => !q.calculatorAllowed).slice(0, 2);
      const nCalc = getQuestions(year, 'numeracy').filter((q) => q.calculatorAllowed).slice(0, 2);
      return [...r, ...c, ...nNon, ...nCalc];
    }
    return shuffle(pool).slice(0, 8);
  }

  if (mode === 'quick') return shuffle(pool).slice(0, 6);
  if (mode === 'mock') return shuffle(pool).slice(0, 10);
  // adaptive starts sorted around Core (difficulty 2) and lets the engine pick next dynamically
  return pool;
}

export function getPassageForQuestion(q?: Question): Passage | undefined {
  if (!q?.passageId) return undefined;
  return PASSAGE_MAP[q.passageId];
}
