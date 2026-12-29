import { Difficulty, Question } from '../types';

/**
 * Tailored / Adaptive difficulty picker mirroring NAPLAN Online's branching test design.
 * Starts at Core (2), shifts up to Challenge (3) after 2 correct answers,
 * or steps down to Foundation (1) to rebuild confidence after a miss.
 */
export function nextAdaptiveDifficulty(
  currentDifficulty: Difficulty,
  recentResults: boolean[]
): Difficulty {
  const last = recentResults[recentResults.length - 1];
  const prev = recentResults[recentResults.length - 2];

  if (last === true && prev === true && currentDifficulty < 3) {
    return (currentDifficulty + 1) as Difficulty;
  }
  if (last === false && currentDifficulty > 1) {
    return (currentDifficulty - 1) as Difficulty;
  }
  return currentDifficulty;
}

export function pickNextAdaptiveQuestion(
  pool: Question[],
  usedIds: Set<string>,
  targetDifficulty: Difficulty
): Question | null {
  const remaining = pool.filter((q) => !usedIds.has(q.id));
  if (remaining.length === 0) return null;

  const exact = remaining.filter((q) => q.difficulty === targetDifficulty);
  if (exact.length > 0) {
    return exact[Math.floor(Math.random() * exact.length)];
  }

  // Fallback to closest difficulty tier
  remaining.sort(
    (a, b) =>
      Math.abs(a.difficulty - targetDifficulty) - Math.abs(b.difficulty - targetDifficulty)
  );
  return remaining[0];
}

export function difficultyLabel(d: Difficulty): string {
  if (d === 1) return 'Foundation';
  if (d === 2) return 'Core';
  return 'Challenge';
}

export function normalizeNumericAnswer(raw: string): string {
  return raw
    .trim()
    .replace(/[$,%\s°m²cm³]/gi, '')
    .replace(/,/g, '')
    .replace(/−/g, '-');
}

export function checkNumericAnswer(
  input: string,
  expected: string,
  acceptedAnswers?: string[]
): boolean {
  const cleaned = normalizeNumericAnswer(input);
  if (!cleaned) return false;

  const candidates = [expected, ...(acceptedAnswers ?? [])].map(normalizeNumericAnswer);
  if (candidates.includes(cleaned)) return true;

  const numIn = Number(cleaned);
  if (!Number.isNaN(numIn)) {
    return candidates.some((c) => {
      const nc = Number(c);
      return !Number.isNaN(nc) && Math.abs(numIn - nc) < 1e-6;
    });
  }
  return false;
}
