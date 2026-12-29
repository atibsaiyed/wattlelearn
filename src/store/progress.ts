import {
  AnsweredItem,
  DomainStats,
  ProficiencyLevel,
  ProgressState,
  QuizDomain,
  QuizSessionConfig,
  SavedWritingDraft,
  YearLevel,
} from '../types';
import { BADGES } from '../data/badges';

export function getTodayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getYesterdayKey(date = new Date()): string {
  const prev = new Date(date);
  prev.setDate(prev.getDate() - 1);
  return getTodayKey(prev);
}

function emptyDomainStats(): DomainStats {
  return { answered: 0, correct: 0, weightedScore: 0, weightedMax: 0 };
}

function emptyYearStats(): Record<QuizDomain, DomainStats> {
  return {
    reading: emptyDomainStats(),
    conventions: emptyDomainStats(),
    numeracy: emptyDomainStats(),
  };
}

export function createInitialProgress(): ProgressState {
  return {
    year: 5,
    studentName: '',
    xp: 0,
    dailyGoal: 10,
    todayKey: getTodayKey(),
    todayCount: 0,
    streak: 0,
    lastStreakDate: null,
    domainStats: {
      3: emptyYearStats(),
      5: emptyYearStats(),
      7: emptyYearStats(),
      9: emptyYearStats(),
    },
    mistakeIds: [],
    masteredIds: [],
    earnedBadgeIds: [],
    writingDrafts: [],
    recentSessions: [],
    mockCompletedCount: 0,
    perfectQuizCount: 0,
    soundEnabled: true,
    hapticsEnabled: true,
    onboardingComplete: false,
  };
}

export function calculateProficiency(pct: number): ProficiencyLevel {
  if (pct >= 82) return 'exceeding';
  if (pct >= 62) return 'strong';
  if (pct >= 40) return 'developing';
  return 'support';
}

export function getDomainProficiency(stats: DomainStats): {
  level: ProficiencyLevel | null;
  pct: number;
} {
  if (stats.answered === 0 || stats.weightedMax === 0) {
    return { level: null, pct: 0 };
  }
  const pct = Math.round((stats.weightedScore / stats.weightedMax) * 100);
  return { level: calculateProficiency(pct), pct };
}

export function evaluateNewBadges(state: ProgressState): string[] {
  const earned = new Set(state.earnedBadgeIds);
  const newlyUnlocked: string[] = [];
  for (const badge of BADGES) {
    if (!earned.has(badge.id) && badge.check(state)) {
      newlyUnlocked.push(badge.id);
    }
  }
  return newlyUnlocked;
}

export function applyCompletedSession(
  prev: ProgressState,
  config: QuizSessionConfig,
  items: AnsweredItem[]
): { nextState: ProgressState; xpEarned: number; newlyUnlocked: string[]; proficiency: ProficiencyLevel } {
  const today = getTodayKey();
  const yesterday = getYesterdayKey();

  const todayCountBase = prev.todayKey === today ? prev.todayCount : 0;
  const newTodayCount = todayCountBase + items.length;

  let newStreak = prev.streak;
  let lastStreakDate = prev.lastStreakDate;
  if (lastStreakDate === today) {
    // already kept today's streak
  } else if (lastStreakDate === yesterday) {
    newStreak = prev.streak + 1;
    lastStreakDate = today;
  } else {
    newStreak = 1;
    lastStreakDate = today;
  }

  const nextStats: ProgressState['domainStats'] = {
    3: { ...prev.domainStats[3] },
    5: { ...prev.domainStats[5] },
    7: { ...prev.domainStats[7] },
    9: { ...prev.domainStats[9] },
  };

  const mistakeSet = new Set(prev.mistakeIds);
  const masteredSet = new Set(prev.masteredIds);

  let correctCount = 0;
  let weightedScore = 0;
  let weightedMax = 0;
  let xpEarned = 0;

  for (const item of items) {
    const weight = item.difficulty === 3 ? 1.35 : item.difficulty === 2 ? 1.0 : 0.8;
    weightedMax += weight;

    const current = nextStats[config.year][item.domain];
    const updated: DomainStats = {
      answered: current.answered + 1,
      correct: current.correct + (item.correct ? 1 : 0),
      weightedScore: current.weightedScore + (item.correct ? weight : 0),
      weightedMax: current.weightedMax + weight,
      lastPracticed: new Date().toISOString(),
    };
    nextStats[config.year][item.domain] = updated;

    if (item.correct) {
      correctCount += 1;
      weightedScore += weight;
      xpEarned += item.difficulty === 3 ? 20 : item.difficulty === 2 ? 15 : 10;
      masteredSet.add(item.questionId);
      mistakeSet.delete(item.questionId);
    } else {
      xpEarned += 3; // encouraging effort XP!
      mistakeSet.add(item.questionId);
    }
  }

  const isPerfect = items.length > 0 && correctCount === items.length;
  if (isPerfect) xpEarned += 25;
  if (config.mode === 'mock') xpEarned += 35;
  if (config.mode === 'daily') xpEarned += 20;

  const sessionPct = weightedMax > 0 ? Math.round((weightedScore / weightedMax) * 100) : 0;
  const proficiency = calculateProficiency(sessionPct);

  const sessionRecord = {
    id: `sess-${Date.now()}`,
    date: new Date().toISOString(),
    year: config.year,
    domain: config.domain,
    mode: config.mode,
    title: config.title,
    total: items.length,
    correct: correctCount,
    xpEarned,
    proficiency,
  };

  let nextState: ProgressState = {
    ...prev,
    xp: prev.xp + xpEarned,
    todayKey: today,
    todayCount: newTodayCount,
    streak: newStreak,
    lastStreakDate,
    domainStats: nextStats,
    mistakeIds: Array.from(mistakeSet),
    masteredIds: Array.from(masteredSet),
    recentSessions: [sessionRecord, ...prev.recentSessions].slice(0, 20),
    mockCompletedCount: prev.mockCompletedCount + (config.mode === 'mock' ? 1 : 0),
    perfectQuizCount: prev.perfectQuizCount + (isPerfect ? 1 : 0),
  };

  const newlyUnlocked = evaluateNewBadges(nextState);
  if (newlyUnlocked.length > 0) {
    nextState = {
      ...nextState,
      earnedBadgeIds: [...nextState.earnedBadgeIds, ...newlyUnlocked],
    };
  }

  return { nextState, xpEarned, newlyUnlocked, proficiency };
}

export function saveWritingDraftToState(
  prev: ProgressState,
  draft: SavedWritingDraft
): { nextState: ProgressState; xpEarned: number; newlyUnlocked: string[] } {
  const existingIdx = prev.writingDrafts.findIndex((d) => d.id === draft.id);
  const nextDrafts =
    existingIdx >= 0
      ? prev.writingDrafts.map((d, i) => (i === existingIdx ? draft : d))
      : [draft, ...prev.writingDrafts];

  const isNew = existingIdx < 0;
  const xpEarned = isNew ? 40 : 15;
  const today = getTodayKey();
  const yesterday = getYesterdayKey();

  let newStreak = prev.streak;
  let lastStreakDate = prev.lastStreakDate;
  if (lastStreakDate !== today) {
    newStreak = lastStreakDate === yesterday ? prev.streak + 1 : 1;
    lastStreakDate = today;
  }

  let nextState: ProgressState = {
    ...prev,
    xp: prev.xp + xpEarned,
    streak: newStreak,
    lastStreakDate,
    todayKey: today,
    todayCount: prev.todayKey === today ? prev.todayCount : 0,
    writingDrafts: nextDrafts.slice(0, 20),
  };

  const newlyUnlocked = evaluateNewBadges(nextState);
  if (newlyUnlocked.length > 0) {
    nextState = {
      ...nextState,
      earnedBadgeIds: [...nextState.earnedBadgeIds, ...newlyUnlocked],
    };
  }

  return { nextState, xpEarned, newlyUnlocked };
}

export function getOverallYearAccuracy(state: ProgressState, year: YearLevel): {
  answered: number;
  correct: number;
  pct: number;
} {
  const ys = state.domainStats[year];
  const answered = ys.reading.answered + ys.conventions.answered + ys.numeracy.answered;
  const correct = ys.reading.correct + ys.conventions.correct + ys.numeracy.correct;
  const pct = answered > 0 ? Math.round((correct / answered) * 100) : 0;
  return { answered, correct, pct };
}

export interface TopicInsight {
  topic: string;
  domain: QuizDomain;
  mastered: number;
  missed: number;
  questionIds: string[];
}

export interface YearInsights {
  strengths: TopicInsight[];
  focusTopics: TopicInsight[];
  weeklyPlan: { title: string; detail: string; domain: QuizDomain | 'writing' }[];
}

/**
 * Computes actionable Strengths, Focus Topics, and a calm 10-min weekly prep plan
 * purely from masteredIds + mistakeIds + question metadata (no extra DB schema needed).
 */
export function getYearTopicInsights(
  state: ProgressState,
  year: YearLevel,
  questions: { id: string; year: YearLevel; domain: QuizDomain; topic: string }[]
): YearInsights {
  const masteredSet = new Set(state.masteredIds);
  const mistakeSet = new Set(state.mistakeIds);
  const byKey = new Map<string, TopicInsight>();

  for (const q of questions) {
    if (q.year !== year) continue;
    const isMastered = masteredSet.has(q.id);
    const isMissed = mistakeSet.has(q.id);
    if (!isMastered && !isMissed) continue;

    const key = `${q.domain}::${q.topic}`;
    const existing = byKey.get(key) ?? {
      topic: q.topic,
      domain: q.domain,
      mastered: 0,
      missed: 0,
      questionIds: [],
    };
    if (isMastered) existing.mastered += 1;
    if (isMissed) {
      existing.missed += 1;
      existing.questionIds.push(q.id);
    }
    byKey.set(key, existing);
  }

  const all = Array.from(byKey.values());
  const focusTopics = all
    .filter((t) => t.missed > 0)
    .sort((a, b) => b.missed - a.missed || a.mastered - b.mastered)
    .slice(0, 3);

  const strengths = all
    .filter((t) => t.mastered > 0 && t.missed === 0)
    .sort((a, b) => b.mastered - a.mastered)
    .slice(0, 3);

  const weeklyPlan: YearInsights['weeklyPlan'] = [];
  if (focusTopics.length > 0) {
    weeklyPlan.push({
      title: `Revisit ${focusTopics[0].topic}`,
      detail: 'Use “Need a hint?” before guessing — aim for calm understanding.',
      domain: focusTopics[0].domain,
    });
  } else {
    weeklyPlan.push({
      title: 'Start with a 5-min Daily Quest',
      detail: 'A short mixed run helps spot which skills feel easy and which need a boost.',
      domain: 'numeracy',
    });
  }

  const paperNote =
    year === 3
      ? 'Practise 1 handwritten story on paper with the 5 / 30 / 5 timer.'
      : year === 5
      ? 'Try 1 Writing prompt on paper OR online (helps prepare for Year 5 handwriting stamina too!).'
      : 'Draft 1 Narrative or Persuasive essay using the 10-criterion self-check.';

  weeklyPlan.push({
    title: '1 Calm Writing Session',
    detail: paperNote,
    domain: 'writing',
  });

  weeklyPlan.push({
    title: 'Read 1 Study Guide Before Quizzing',
    detail: `Open a Year ${year} Study Guide on Quest Home to lock in the rule before trying questions.`,
    domain: 'reading',
  });

  return { strengths, focusTopics, weeklyPlan };
}
