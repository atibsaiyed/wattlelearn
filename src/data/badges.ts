import { BadgeDef, ProgressState } from '../types';
import { colors } from '../theme/tokens';

function totalAnswered(p: ProgressState) {
  let n = 0;
  for (const y of [3, 5, 7, 9] as const) {
    for (const d of ['reading', 'conventions', 'numeracy'] as const) {
      n += p.domainStats[y][d].answered;
    }
  }
  return n;
}

function domainAnswered(p: ProgressState, domain: 'reading' | 'conventions' | 'numeracy') {
  return ([3, 5, 7, 9] as const).reduce((acc, y) => acc + p.domainStats[y][domain].answered, 0);
}

export const BADGES: BadgeDef[] = [
  {
    id: 'first-hop',
    title: 'First Hop',
    description: 'Complete your very first practice session.',
    icon: 'Rocket',
    color: colors.teal,
    bg: colors.tealLight,
    check: (p) => p.recentSessions.length >= 1,
  },
  {
    id: 'daily-champ',
    title: 'Goal Getter',
    description: 'Hit your daily question goal in one day.',
    icon: 'Target',
    color: colors.goldText,
    bg: colors.goldLight,
    check: (p) => p.todayCount >= p.dailyGoal,
  },
  {
    id: 'streak-3',
    title: '3-Day Streak',
    description: 'Practise three days in a row.',
    icon: 'Flame',
    color: colors.writing,
    bg: colors.writingLight,
    check: (p) => p.streak >= 3,
  },
  {
    id: 'perfect-score',
    title: 'Flawless!',
    description: 'Score 100% on any quiz session.',
    icon: 'Sparkles',
    color: colors.goldText,
    bg: colors.goldLight,
    check: (p) => p.perfectQuizCount >= 1,
  },
  {
    id: 'bookworm',
    title: 'Sharp Reader',
    description: 'Answer 10 Reading comprehension questions.',
    icon: 'BookOpen',
    color: colors.reading,
    bg: colors.readingLight,
    check: (p) => domainAnswered(p, 'reading') >= 10,
  },
  {
    id: 'grammar-guard',
    title: 'Word Detective',
    description: 'Answer 10 Conventions of Language questions.',
    icon: 'SpellCheck2',
    color: colors.conventions,
    bg: colors.conventionsLight,
    check: (p) => domainAnswered(p, 'conventions') >= 10,
  },
  {
    id: 'number-ninja',
    title: 'Number Ninja',
    description: 'Answer 10 Numeracy questions.',
    icon: 'Calculator',
    color: colors.numeracy,
    bg: colors.numeracyLight,
    check: (p) => domainAnswered(p, 'numeracy') >= 10,
  },
  {
    id: 'author',
    title: 'Young Author',
    description: 'Save a draft in the Writing Studio.',
    icon: 'Feather',
    color: colors.writing,
    bg: colors.writingLight,
    check: (p) => p.writingDrafts.length >= 1,
  },
  {
    id: 'mock-ready',
    title: 'Mock Ready',
    description: 'Complete a timed Mock Simulation.',
    icon: 'Timer',
    color: colors.reading,
    bg: colors.readingLight,
    check: (p) => p.mockCompletedCount >= 1,
  },
  {
    id: 'xp-250',
    title: 'Rising Star',
    description: 'Earn 250 total XP.',
    icon: 'Award',
    color: colors.goldText,
    bg: colors.goldLight,
    check: (p) => p.xp >= 250,
  },
  {
    id: 'fifty-club',
    title: '50 Club',
    description: 'Answer 50 total questions across any year.',
    icon: 'Trophy',
    color: colors.teal,
    bg: colors.tealLight,
    check: (p) => totalAnswered(p) >= 50,
  },
  {
    id: 'xp-1000',
    title: 'Outback Pro',
    description: 'Reach 1,000 total XP.',
    icon: 'Crown',
    color: colors.writing,
    bg: colors.writingLight,
    check: (p) => p.xp >= 1000,
  },
];
