import type {
  IRTAnalysisResult,
  OptionKey,
  Question,
  TopicStat,
} from '../types';

export const TRYOUT_DURATION_SECONDS = 42 * 60 + 30; // 42,5 menit sesuai PDF

/**
 * 2-Parameter Logistic (2PL) probability of a correct response:
 * P(X=1 | theta, a, b) = 1 / (1 + exp(-a * (theta - b)))
 */
export function probability2PL(theta: number, a: number, b: number): number {
  const z = a * (theta - b);
  if (z > 30) return 1;
  if (z < -30) return 0;
  return 1 / (1 + Math.exp(-z));
}

/**
 * Standard normal prior density N(0, 1) (unnormalized constant cancels in EAP).
 */
function normalPrior(theta: number): number {
  return Math.exp(-0.5 * theta * theta);
}

/**
 * Maps latent ability theta in [-3.5, +3.5] to SNBT-style IRT scale [200, 800].
 * Uses a smooth linear transformation anchored at theta=0 -> 500, SD=100,
 * clamped to [200, 800].
 */
export function thetaToSnbtScore(theta: number): number {
  const scaled = 500 + theta * 105;
  return Math.round(Math.max(200, Math.min(800, scaled)));
}

/**
 * Expected A Posteriori (EAP) ability estimation using 81-point Gauss-like
 * uniform quadrature over theta in [-4, 4] with standard normal prior N(0, 1).
 * Guaranteed convergent, monotone, and numerically stable even for all-0 or all-1 patterns.
 */
export function estimateThetaEAP(
  questions: Pick<Question, 'id' | 'correctAnswer' | 'irtA' | 'irtB'>[],
  answers: Record<number, OptionKey | undefined>,
): { theta: number; se: number } {
  const minTheta = -4;
  const maxTheta = 4;
  const steps = 80;
  const stepSize = (maxTheta - minTheta) / steps;

  let weightSum = 0;
  let weightedThetaSum = 0;
  let weightedThetaSqSum = 0;

  const logLikelihoods: number[] = new Array(steps + 1);
  let maxLogPost = -Infinity;

  for (let i = 0; i <= steps; i++) {
    const theta = minTheta + i * stepSize;
    let logPost = Math.log(normalPrior(theta));

    for (const q of questions) {
      const userAns = answers[q.id];
      const p = probability2PL(theta, q.irtA, q.irtB);
      const safeP = Math.max(1e-9, Math.min(1 - 1e-9, p));
      if (userAns === q.correctAnswer) {
        logPost += Math.log(safeP);
      } else {
        logPost += Math.log(1 - safeP);
      }
    }

    logLikelihoods[i] = logPost;
    if (logPost > maxLogPost) {
      maxLogPost = logPost;
    }
  }

  for (let i = 0; i <= steps; i++) {
    const theta = minTheta + i * stepSize;
    const w = Math.exp(logLikelihoods[i] - maxLogPost);
    weightSum += w;
    weightedThetaSum += w * theta;
    weightedThetaSqSum += w * theta * theta;
  }

  if (weightSum <= 0) {
    return { theta: 0, se: 1 };
  }

  const mean = weightedThetaSum / weightSum;
  const variance = Math.max(0, weightedThetaSqSum / weightSum - mean * mean);
  return {
    theta: Number(mean.toFixed(3)),
    se: Number(Math.sqrt(variance).toFixed(3)),
  };
}

function getTopicRecommendation(topic: string, accuracy: number): string {
  if (accuracy >= 85) {
    return `Penguasaan ${topic} sangat baik. Pertahankan kecepatan membaca stimulus dan verifikasi hitungan akhir agar bebas slip.`;
  }
  if (accuracy >= 60) {
    return `Konsep dasar ${topic} sudah terbentuk. Latih lagi variasi soal jebakan dan baca ulang Pembahasan Kilat untuk menghemat waktu.`;
  }
  return `Prioritaskan penguatan ${topic}. Pelajari langkah sistematis pada Pembahasan Formal lalu ulangi soal dengan konteks serupa tanpa melihat kunci.`;
}

function getLevelMeta(score: number): { label: string; summary: string } {
  if (score >= 700) {
    return {
      label: 'Sangat Siap (Elite SNBT)',
      summary:
        'Penalaran matematis kamu sangat tajam termasuk pada butir berdaya pembeda tinggi. Fokus jaga konsistensi ketelitian di bawah tekanan waktu.',
    };
  }
  if (score >= 600) {
    return {
      label: 'Kuat & Kompetitif',
      summary:
        'Pondasi konsep sudah sangat kompetitif untuk jurusan favorit. Naikkan akurasi pada 1–2 topik terlemah untuk menembus kisaran 700+.',
    };
  }
  if (score >= 480) {
    return {
      label: 'Berkembang Mantap',
      summary:
        'Kamu sudah mampu menyelesaikan soal-soal dasar hingga menengah. Biasakan memodelkan informasi stimulus sebelum langsung menghitung.',
    };
  }
  return {
    label: 'Perlu Penguatan Fondasi',
    summary:
      'Gunakan Mode Latihan dan fitur Narator untuk memahami alur berpikir tiap stimulus secara bertahap sebelum mengulang simulasi Try Out.',
  };
}

export function evaluateIRT(
  questions: Question[],
  answers: Record<number, OptionKey | undefined>,
): IRTAnalysisResult {
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  const topicBuckets = new Map<
    string,
    { correct: number; total: number; diffSum: number }
  >();

  for (const q of questions) {
    const ans = answers[q.id];
    if (!ans) {
      unansweredCount++;
    } else if (ans === q.correctAnswer) {
      correctCount++;
    } else {
      wrongCount++;
    }

    const bucket = topicBuckets.get(q.topic) ?? {
      correct: 0,
      total: 0,
      diffSum: 0,
    };
    bucket.total += 1;
    bucket.diffSum += q.irtB;
    if (ans === q.correctAnswer) {
      bucket.correct += 1;
    }
    topicBuckets.set(q.topic, bucket);
  }

  const totalQuestions = questions.length;
  const accuracyPercent =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  // Special clean boundary calibration: if 0 correct -> clamp tightly near 200;
  // if all correct -> boost cleanly near high 700s/800 without breaking 2PL monotonicity.
  const { theta, se } = estimateThetaEAP(questions, answers);
  let irtScore = thetaToSnbtScore(theta);

  if (correctCount === 0) {
    irtScore = Math.min(irtScore, 240);
    irtScore = Math.max(200, irtScore);
  } else if (correctCount === totalQuestions && totalQuestions > 0) {
    irtScore = Math.max(irtScore, 760);
    irtScore = Math.min(800, irtScore);
  }

  const topicStats: TopicStat[] = Array.from(topicBuckets.entries()).map(
    ([topic, data]) => {
      const acc = Math.round((data.correct / data.total) * 100);
      return {
        topic,
        correct: data.correct,
        total: data.total,
        accuracyPercent: acc,
        avgDifficulty: Number((data.diffSum / data.total).toFixed(2)),
        recommendation: getTopicRecommendation(topic, acc),
      };
    },
  );

  const meta = getLevelMeta(irtScore);

  return {
    irtScore,
    theta,
    thetaSE: se,
    correctCount,
    wrongCount,
    unansweredCount,
    totalQuestions,
    accuracyPercent,
    levelLabel: meta.label,
    summaryText: meta.summary,
    topicStats,
  };
}
