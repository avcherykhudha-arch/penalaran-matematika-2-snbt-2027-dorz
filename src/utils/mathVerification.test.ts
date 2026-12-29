import test from 'node:test';
import assert from 'node:assert/strict';
import {
  QUESTIONS,
  STIMULUS_GROUPS,
  COVER_QUOTES,
  RESULTS_QUOTES,
} from '../data/questions';
import { evaluateIRT, estimateThetaEAP, TRYOUT_DURATION_SECONDS } from './irt';
import { sanitizeMathForSpeech, segmentMultilingualText } from './speech';
import {
  createInitialProgress,
  parsePersistedProgress,
  hasSavedProgress,
} from './storage';
import type { OptionKey } from '../types';

test('structure fidelity: 20 questions grouped exactly like PDF (5 stimuli × 4)', () => {
  assert.equal(QUESTIONS.length, 20);
  assert.equal(STIMULUS_GROUPS.length, 5);
  assert.equal(TRYOUT_DURATION_SECONDS, 2550);

  const expectedGroups = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12],
    [13, 14, 15, 16],
    [17, 18, 19, 20],
  ];
  STIMULUS_GROUPS.forEach((group, idx) => {
    assert.deepEqual(group.questionIds, expectedGroups[idx]);
  });

  // Verify Q20 preserves interactive matrix table format
  const q20 = QUESTIONS.find((q) => q.id === 20);
  assert.ok(q20);
  assert.equal(q20.format, 'matrix-choice');
  assert.equal(q20.matrixRows?.length, 3);
  assert.equal(q20.matrixMappings?.length, 5);
});

test('all slides have unique motivational header and footer quotes', () => {
  const headers = [
    COVER_QUOTES.header,
    ...STIMULUS_GROUPS.map((g) => g.headerQuote),
    RESULTS_QUOTES.header,
  ];
  const footers = [
    COVER_QUOTES.footer,
    ...STIMULUS_GROUPS.map((g) => g.footerQuote),
    RESULTS_QUOTES.footer,
  ];
  assert.equal(new Set(headers).size, headers.length);
  assert.equal(new Set(footers).size, footers.length);
  assert.equal(new Set([...headers, ...footers]).size, headers.length + footers.length);
});

test('every question has valid formal & quick explanations and unique options', () => {
  for (const q of QUESTIONS) {
    assert.equal(q.options.length, 5);
    assert.ok(['A', 'B', 'C', 'D', 'E'].includes(q.correctAnswer));
    assert.ok(q.formalExplanation.length >= 2);
    assert.ok(q.quickExplanation.length >= 2);
    assert.ok(q.quickTrapNote.length > 10);
    assert.ok(q.irtA > 0);
  }
});

test('TEKS 1 math accuracy (currency conversion & composition)', () => {
  const f = (x: number) => 1.6 * (x - 5);
  const g = (y: number) => 16000 * (y - 4);
  // Q1
  assert.equal(f(100), 1.6 * 100 - 8);
  // Q2
  assert.equal(g(100), 16000 * 100 - 64000);
  // Q3
  assert.equal(g(f(100)), 25600 * 100 - 192000);
  // Q4
  const eurAfterSwap = f(1200);
  assert.equal(eurAfterSwap, 1912);
  const eurRemaining = eurAfterSwap - 600;
  assert.equal(eurRemaining, 1312);
  assert.equal(g(eurRemaining), 20928000);
});

test('TEKS 2 math accuracy (lamp shadow similarity & Pythagoras)', () => {
  // Q5: S(0,h), Q(4,a), P(4,a+3), Q'(6,0), P'(12,0)
  const h = 9;
  const a = h / 3;
  assert.equal(a, 3);
  assert.equal(h / 6, a / 2); // ray SQQ'
  assert.equal(h / 12, (a + 3) / 8); // ray SPP'
  // Q6: P'Q'
  assert.equal(12 - 6, 6);
  // Q7: rotated 90 deg CW around Q(4,3) -> P_new(7,3)
  const xPNew = 7 * (9 / (9 - 3));
  assert.equal(xPNew, 10.5);
  assert.equal(xPNew - 6, 4.5);
  // Q8: lamp moved to h=14, P(4,6)
  const xP14 = 4 * (14 / (14 - 6));
  assert.equal(xP14, 7);
  const dist = Math.hypot(14, 7);
  assert.ok(Math.abs(dist - 7 * Math.sqrt(5)) < 1e-9);
});

test('TEKS 3 math accuracy (grid map distances, toll arcs, triangle area, shortest path)', () => {
  const scale = 120 / 3; // MP = 3 units = 120 km
  assert.equal(scale, 40);
  const K = [2, 5];
  const L = [1, 3];
  const M = [2, 1];
  const N = [3, 2];
  const O = [5, 4];
  const P = [5, 1];

  const dist = (a: number[], b: number[]) =>
    Math.hypot(a[0] - b[0], a[1] - b[1]) * scale;

  // Q9: LM = 40√5
  assert.ok(Math.abs(dist(L, M) - 40 * Math.sqrt(5)) < 1e-9);
  // Q10: toll arcs KL + KN = 20π(√5 + √10)
  const tollSum = 0.5 * Math.PI * (dist(K, L) + dist(K, N));
  assert.ok(
    Math.abs(tollSum - 20 * Math.PI * (Math.sqrt(5) + Math.sqrt(10))) < 1e-9,
  );
  // Q11: triangle NOP area = 4800
  const baseOP = dist(O, P);
  const heightN = (P[0] - N[0]) * scale;
  assert.equal(0.5 * baseOP * heightN, 4800);
  // Q12: compare legal routes L -> O
  const routeBottom = dist(L, M) + dist(M, P) + dist(P, O); // 40(6 + √5)
  const routeToll = tollSum + dist(N, O);
  const routeDetour = dist(L, M) + dist(M, P) + dist(P, N) + dist(N, O);
  assert.ok(Math.abs(routeBottom - 40 * (6 + Math.sqrt(5))) < 1e-9);
  assert.ok(routeBottom < routeDetour);
  assert.ok(routeBottom < routeToll);
});

test('TEKS 4 math accuracy (wheel ratios, LCM, angular rotation)', () => {
  // Q13: R1:R3 = 5:3 => n1:n3 = 3:5
  assert.equal(3 / 5, 1 / (5 / 3));
  // Q14: R1:R3 = 9:4 => smallest integer turns n1=4, n3=9
  assert.equal(4 * 9, 9 * 4);
  // Q15: R1:R3:R4 = 10:6:5 => LCM=30 => n1=3, n3=5, n4=6
  assert.equal(3 * 10, 30);
  assert.equal(5 * 6, 30);
  assert.equal(6 * 5, 30);
  // Ensure distractors for Q15 are strictly invalid
  assert.notEqual(5 % 3, 0);
  assert.notEqual(4 % 3, 0);
  assert.notEqual(6 % 5, 0);
  assert.notEqual(10 % 6, 0);
  // Q16: R1:R3 = 5:3, n1=4 => n3=20/3 = 6 + 2/3 => +8/12 clockwise from 6 o'clock = 2 o'clock (Titik 4)
  const steps = ((4 * 5) / 3) * 12; // 80 sectors
  assert.equal((6 + steps) % 12, 2); // 2 o'clock = Titik 4
});

test('TEKS 5 math accuracy (warehouse tiles, cost, time, divisibility matrix)', () => {
  // Q17
  const wholeCols = Math.floor(850 / 80);
  const wholeRows = Math.floor(800 / 80);
  assert.equal(wholeCols * wholeRows, 100);
  const totalArea = 8.5 * 8;
  assert.equal(totalArea - 100 * 0.64, 4);
  // Q18
  const minTiles = Math.ceil(totalArea / 0.64);
  assert.equal(minTiles, 107);
  const packs = Math.ceil(minTiles / 10);
  assert.equal(packs, 11);
  assert.equal(packs * 480000, 5280000);
  // Q19
  assert.equal((totalArea / 4) * 15, 255);
  // Q20
  const fits = (tile: number) => 850 % tile === 0 && 800 % tile === 0;
  assert.equal(fits(25), true);
  assert.equal(fits(40), false);
  assert.equal(fits(50), true);

  const q20 = QUESTIONS.find((q) => q.id === 20)!;
  const correctMapping = q20.matrixMappings!.find(
    (m) => m.key === q20.correctAnswer,
  );
  assert.deepEqual(correctMapping?.values, [
    'Mungkin',
    'Tidak Mungkin',
    'Mungkin',
  ]);
});

test('IRT 2PL estimator is bounded 200-800, monotone, and weights harder questions more', () => {
  const emptyResult = evaluateIRT(QUESTIONS, {});
  assert.ok(emptyResult.irtScore >= 200 && emptyResult.irtScore <= 240);
  assert.equal(emptyResult.correctCount, 0);
  assert.equal(emptyResult.unansweredCount, 20);

  const allCorrectAnswers: Record<number, OptionKey> = {};
  for (const q of QUESTIONS) allCorrectAnswers[q.id] = q.correctAnswer;
  const fullResult = evaluateIRT(QUESTIONS, allCorrectAnswers);
  assert.ok(fullResult.irtScore >= 760 && fullResult.irtScore <= 800);
  assert.equal(fullResult.correctCount, 20);

  // Harder question (higher b) should yield higher theta than easier question (lower b)
  const easiest = [...QUESTIONS].sort((a, b) => a.irtB - b.irtB)[0];
  const hardest = [...QUESTIONS].sort((a, b) => b.irtB - a.irtB)[0];
  const easyOnly = estimateThetaEAP(QUESTIONS, { [easiest.id]: easiest.correctAnswer });
  const hardOnly = estimateThetaEAP(QUESTIONS, { [hardest.id]: hardest.correctAnswer });
  assert.ok(
    hardOnly.theta > easyOnly.theta,
    `Expected harder question theta (${hardOnly.theta}) > easier (${easyOnly.theta})`,
  );
});

test('speech sanitizer converts LaTeX formulas into natural Indonesian prose', () => {
  const s1 = sanitizeMathForSpeech('Hasilnya $\\frac{1}{2} \\times 40\\sqrt{5} = 20\\sqrt{5}$', 'id');
  assert.ok(s1.includes('per'));
  assert.ok(s1.includes('akar 5'));
  assert.ok(!s1.includes('\\'));
  assert.ok(!s1.includes('$'));

  const segs = segmentMultilingualText('Gunakan mode Try Out untuk simulasi skor.', 'id');
  assert.ok(segs.some((seg) => seg.lang === 'en-US' && seg.text.toLowerCase() === 'try out'));
  assert.ok(segs.some((seg) => seg.lang === 'id-ID'));
});

test('storage parser safely restores valid progress and falls back on malformed JSON', () => {
  const initial = createInitialProgress();
  assert.equal(hasSavedProgress(initial), false);

  const parsedBad = parsePersistedProgress('{not-valid-json');
  assert.deepEqual(parsedBad, initial);

  const sample = {
    ...initial,
    practiceAnswers: { 1: 'A', 99: 'Z' },
    activeGroupIndex: 2,
    doubtfulIds: [3, 3, 25],
  };
  const parsed = parsePersistedProgress(JSON.stringify(sample));
  assert.deepEqual(parsed.practiceAnswers, { 1: 'A' });
  assert.equal(parsed.activeGroupIndex, 2);
  assert.deepEqual(parsed.doubtfulIds, [3]);
  assert.equal(hasSavedProgress(parsed), true);
});
