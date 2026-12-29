import assert from 'node:assert/strict';
import { ALL_QUESTIONS, PASSAGE_MAP, buildSessionQuestions } from '../src/data/index';
import { WRITING_CRITERIA } from '../src/data/naplanMeta';
import { WRITING_PROMPTS } from '../src/data/writingPrompts';
import { BADGES } from '../src/data/badges';
import { checkNumericAnswer, nextAdaptiveDifficulty } from '../src/utils/adaptive';
import { getQuestionHint } from '../src/utils/hints';
import {
  applyCompletedSession,
  createInitialProgress,
  getDomainProficiency,
  getYearTopicInsights,
} from '../src/store/progress';

// 1. Content integrity
assert.ok(ALL_QUESTIONS.length >= 100, `Expected >=100 questions, got ${ALL_QUESTIONS.length}`);
const ids = new Set<string>();
for (const q of ALL_QUESTIONS) {
  assert.ok(!ids.has(q.id), `Duplicate question ID: ${q.id}`);
  ids.add(q.id);
  assert.ok([3, 5, 7, 9].includes(q.year), `Invalid year on ${q.id}`);
  assert.ok([1, 2, 3].includes(q.difficulty), `Invalid difficulty on ${q.id}`);
  assert.ok(q.explanation.length >= 10, `Missing explanation on ${q.id}`);
  if (q.passageId) {
    assert.ok(PASSAGE_MAP[q.passageId], `Missing passage ${q.passageId} for ${q.id}`);
  }
  if (q.kind === 'mcq') {
    assert.ok(q.options.length >= 3, `Too few options on ${q.id}`);
    assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length, `Invalid correctIndex on ${q.id}`);
  }
  if (q.kind === 'spot_error') {
    assert.ok(q.errorIndex >= 0 && q.errorIndex < q.sentenceWords.length, `Invalid errorIndex on ${q.id}`);
    assert.ok(q.correction.length > 0, `Missing correction on ${q.id}`);
  }
  if (q.kind === 'numeric_input') {
    assert.ok(checkNumericAnswer(q.answer, q.answer, q.acceptedAnswers), `Answer fails self-check on ${q.id}`);
  }
}

// 2. Year coverage check
for (const y of [3, 5, 7, 9] as const) {
  for (const d of ['reading', 'conventions', 'numeracy'] as const) {
    const count = ALL_QUESTIONS.filter((q) => q.year === y && q.domain === d).length;
    assert.ok(count >= 8, `Expected >=8 questions for Y${y} ${d}, got ${count}`);
  }
}

// 3. Official Year 7 & 9 numeracy non-calc -> calc ordering
for (const y of [7, 9] as const) {
  const qs = buildSessionQuestions(y, 'numeracy', 'mock');
  const firstCalcIdx = qs.findIndex((q) => q.calculatorAllowed === true);
  assert.ok(firstCalcIdx > 0, `Expected non-calc questions before calc for Y${y}`);
  for (let i = firstCalcIdx; i < qs.length; i++) {
    assert.equal(qs[i].calculatorAllowed, true, `Non-calc appeared after calc in Y${y} mock`);
  }
}

// 4. Official NAPLAN Writing rubric totals: Narrative = 47, Persuasive = 48
const narMax = WRITING_CRITERIA.filter((c) => c.genres.includes('Narrative')).reduce((a, c) => a + c.maxScore, 0);
const perMax = WRITING_CRITERIA.filter((c) => c.genres.includes('Persuasive')).reduce((a, c) => a + c.maxScore, 0);
assert.equal(narMax, 47, `Narrative max score must be 47, got ${narMax}`);
assert.equal(perMax, 48, `Persuasive max score must be 48, got ${perMax}`);
assert.ok(WRITING_PROMPTS.length >= 8, 'Expected at least 8 writing prompts');

// 5. Numeric answer normalization
assert.equal(checkNumericAnswer('$1,200', '1200'), true);
assert.equal(checkNumericAnswer('7.50', '7.5', ['7.50']), true);
assert.equal(checkNumericAnswer('65°', '65'), true);
assert.equal(checkNumericAnswer('99', '65'), false);

// 6. Adaptive branching
assert.equal(nextAdaptiveDifficulty(2, [true, true]), 3);
assert.equal(nextAdaptiveDifficulty(2, [false]), 1);
assert.equal(nextAdaptiveDifficulty(1, [false]), 1);
assert.equal(nextAdaptiveDifficulty(3, [true, true]), 3);

// 7. Progress reducer, proficiency levels, and badge unlocks
const p0 = createInitialProgress();
const { nextState, xpEarned, newlyUnlocked, proficiency } = applyCompletedSession(
  p0,
  { mode: 'daily', domain: 'mixed', year: 5, title: 'Daily Quest' },
  [
    { questionId: 'n5-q1', domain: 'numeracy', difficulty: 1, topic: 'Decimals', correct: true, userAnswer: '3.4', timeMs: 1200 },
    { questionId: 'n5-q2', domain: 'numeracy', difficulty: 2, topic: 'Division', correct: true, userAnswer: '12', timeMs: 1500 },
    { questionId: 'r5-q1', domain: 'reading', difficulty: 2, topic: 'Inference', correct: false, userAnswer: 'wrong', timeMs: 2000 },
  ]
);
assert.ok(xpEarned > 40, `Expected XP earned > 40, got ${xpEarned}`);
assert.equal(nextState.streak, 1);
assert.equal(nextState.todayCount, 3);
assert.ok(nextState.mistakeIds.includes('r5-q1'));
assert.ok(newlyUnlocked.includes('first-hop'));
assert.ok(['exceeding', 'strong', 'developing', 'support'].includes(proficiency));
assert.equal(getDomainProficiency(nextState.domainStats[5].numeracy).level, 'exceeding');
assert.ok(BADGES.length >= 12);

// 8. Verify every single question returns a non-empty calm tutor hint
for (const q of ALL_QUESTIONS) {
  const hint = getQuestionHint(q);
  assert.ok(hint.length >= 20, `Hint too short for ${q.id}`);
}

// 9. Verify actionable Parent Focus Plan insights
const ins = getYearTopicInsights(nextState, 5, ALL_QUESTIONS);
assert.ok(ins.strengths.length >= 1, 'Expected at least 1 strength after 2 correct Y5 Qs');
assert.ok(ins.focusTopics.length >= 1, 'Expected at least 1 focus topic after missed Y5 Q');
assert.equal(ins.weeklyPlan.length, 3, 'Expected 3 calm weekly plan steps');

// 10. Verify all 160+ questions and every SVG maths diagram
assert.ok(ALL_QUESTIONS.length >= 160, `Expected >=160 questions, got ${ALL_QUESTIONS.length}`);
let diagramCount = 0;
for (const q of ALL_QUESTIONS) {
  if (!q.diagram) continue;
  diagramCount += 1;
  if (q.diagram.kind === 'fraction_bar') {
    assert.ok(q.diagram.total > 0 && q.diagram.shaded >= 0 && q.diagram.shaded <= q.diagram.total, `Bad fraction_bar on ${q.id}`);
  } else if (q.diagram.kind === 'clock') {
    assert.ok(q.diagram.hour >= 1 && q.diagram.hour <= 12 && q.diagram.minute >= 0 && q.diagram.minute < 60, `Bad clock on ${q.id}`);
  } else if (q.diagram.kind === 'number_line') {
    assert.ok(q.diagram.min < q.diagram.max && q.diagram.step > 0, `Bad number_line on ${q.id}`);
  }
}
assert.ok(diagramCount >= 16, `Expected >=16 diagram questions, got ${diagramCount}`);

console.log(`ALL CHECKS PASSED: ${ALL_QUESTIONS.length} questions (${diagramCount} with SVG diagrams), ${Object.keys(PASSAGE_MAP).length} passages, ${WRITING_PROMPTS.length} writing prompts, ${BADGES.length} badges, Narrative=/${narMax}, Persuasive=/${perMax}, hints+insights OK`);
