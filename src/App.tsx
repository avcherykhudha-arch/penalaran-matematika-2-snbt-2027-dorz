import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { QUESTIONS, STIMULUS_GROUPS, TOTAL_QUESTIONS } from './data/questions';
import type { OptionKey, PersistedProgress } from './types';
import { evaluateIRT, TRYOUT_DURATION_SECONDS } from './utils/irt';
import {
  clearProgress,
  hasSavedProgress,
  loadProgress,
  saveProgress,
} from './utils/storage';
import { narrator } from './utils/speech';
import { CoverScreen } from './components/CoverScreen';
import { WorkspaceScreen } from './components/WorkspaceScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { ConfirmModal } from './components/ConfirmModal';

export default function App() {
  const [progress, setProgress] = useState<PersistedProgress>(() => {
    const loaded = loadProgress();
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1' && loaded.activeScreen === 'cover') {
        return { ...loaded, activeScreen: 'practice' };
      }
    }
    return loaded;
  });

  const [lastModeEvaluated, setLastModeEvaluated] = useState<
    'practice' | 'tryout'
  >(() => progress.lastResult?.mode ?? 'tryout');

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenNotice, setFullscreenNotice] = useState<string | null>(null);
  const [showResetModal, setShowResetModal] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  // Audio narrator status
  const [activeNarratorId, setActiveNarratorId] = useState<string | null>(null);
  const [narratorStatus, setNarratorStatus] = useState<
    'idle' | 'playing' | 'paused'
  >('idle');

  // Wire speech narrator callback
  useEffect(() => {
    narrator.setListener((id, status) => {
      setActiveNarratorId(id);
      setNarratorStatus(status);
    });
    return () => {
      narrator.stop();
    };
  }, []);

  // Auto-save progress on every change
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Listen to browser fullscreen state
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () =>
      document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Try Out countdown timer (ticks only during active unsubmitted Try Out)
  const submitTryOutNow = useCallback(() => {
    narrator.stop();
    setShowSubmitModal(false);
    setProgress((prev) => {
      const analysis = evaluateIRT(QUESTIONS, prev.tryoutAnswers);
      const timeSpent = Math.max(
        0,
        TRYOUT_DURATION_SECONDS - prev.tryoutRemainingSeconds,
      );
      return {
        ...prev,
        tryoutSubmitted: true,
        activeScreen: 'results',
        lastResult: {
          completedAt: new Date().toISOString(),
          mode: 'tryout',
          timeSpentSeconds: timeSpent,
          irtScore: analysis.irtScore,
          theta: analysis.theta,
          thetaSE: analysis.thetaSE,
          correctCount: analysis.correctCount,
          wrongCount: analysis.wrongCount,
          unansweredCount: analysis.unansweredCount,
          totalQuestions: analysis.totalQuestions,
          accuracyPercent: analysis.accuracyPercent,
        },
      };
    });
    setLastModeEvaluated('tryout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (
      progress.activeScreen !== 'tryout' ||
      !progress.tryoutStarted ||
      progress.tryoutSubmitted
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev.tryoutRemainingSeconds <= 1) {
          return { ...prev, tryoutRemainingSeconds: 0 };
        }
        return {
          ...prev,
          tryoutRemainingSeconds: prev.tryoutRemainingSeconds - 1,
        };
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [
    progress.activeScreen,
    progress.tryoutStarted,
    progress.tryoutSubmitted,
  ]);

  // Auto-submit when timer hits 0
  useEffect(() => {
    if (
      progress.activeScreen === 'tryout' &&
      progress.tryoutStarted &&
      !progress.tryoutSubmitted &&
      progress.tryoutRemainingSeconds === 0
    ) {
      submitTryOutNow();
    }
  }, [
    progress.activeScreen,
    progress.tryoutStarted,
    progress.tryoutSubmitted,
    progress.tryoutRemainingSeconds,
    submitTryOutNow,
  ]);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
          setIsFullscreen(true);
        } else {
          setFullscreenNotice(
            'Mode layar penuh tidak didukung oleh browser ini.',
          );
          window.setTimeout(() => setFullscreenNotice(null), 3000);
        }
      } else if (document.exitFullscreen) {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      setFullscreenNotice(
        'Browser membatasi mode layar penuh otomatis pada jendela ini.',
      );
      window.setTimeout(() => setFullscreenNotice(null), 3000);
    }
  }, []);

  const handleStartPractice = useCallback(() => {
    narrator.stop();
    setProgress((prev) => ({
      ...prev,
      activeScreen: 'practice',
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleStartTryOut = useCallback(() => {
    narrator.stop();
    setProgress((prev) => ({
      ...prev,
      activeScreen: 'tryout',
      activeGroupIndex: prev.tryoutStarted ? prev.activeGroupIndex : 0,
      tryoutStarted: true,
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRetryTryOut = useCallback(() => {
    narrator.stop();
    setProgress((prev) => ({
      ...prev,
      activeScreen: 'tryout',
      activeGroupIndex: 0,
      tryoutAnswers: {},
      doubtfulIds: [],
      revealedExplanations: [],
      tryoutRemainingSeconds: TRYOUT_DURATION_SECONDS,
      tryoutStarted: true,
      tryoutSubmitted: false,
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoHome = useCallback(() => {
    narrator.stop();
    setProgress((prev) => ({ ...prev, activeScreen: 'cover' }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectGroup = useCallback((index: number) => {
    narrator.stop();
    const safeIdx = Math.max(0, Math.min(STIMULUS_GROUPS.length - 1, index));
    setProgress((prev) => ({ ...prev, activeGroupIndex: safeIdx }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleJumpToQuestion = useCallback((questionId: number) => {
    const groupIdx = STIMULUS_GROUPS.findIndex((g) =>
      g.questionIds.includes(questionId),
    );
    if (groupIdx === -1) return;
    setProgress((prev) => ({ ...prev, activeGroupIndex: groupIdx }));
    window.setTimeout(() => {
      const el = document.getElementById(`soal-${questionId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  }, []);

  const handleSelectAnswer = useCallback(
    (questionId: number, option: OptionKey) => {
      setProgress((prev) => {
        if (prev.activeScreen === 'tryout') {
          if (prev.tryoutSubmitted) return prev;
          return {
            ...prev,
            tryoutAnswers: { ...prev.tryoutAnswers, [questionId]: option },
          };
        }
        return {
          ...prev,
          practiceAnswers: { ...prev.practiceAnswers, [questionId]: option },
        };
      });
    },
    [],
  );

  const handleToggleDoubtful = useCallback((questionId: number) => {
    setProgress((prev) => {
      const exists = prev.doubtfulIds.includes(questionId);
      return {
        ...prev,
        doubtfulIds: exists
          ? prev.doubtfulIds.filter((id) => id !== questionId)
          : [...prev.doubtfulIds, questionId],
      };
    });
  }, []);

  const handleToggleExplanation = useCallback((questionId: number) => {
    setProgress((prev) => {
      const exists = prev.revealedExplanations.includes(questionId);
      return {
        ...prev,
        revealedExplanations: exists
          ? prev.revealedExplanations.filter((id) => id !== questionId)
          : [...prev.revealedExplanations, questionId],
      };
    });
  }, []);

  const handleChangeExplanationTab = useCallback(
    (questionId: number, tab: 'formal' | 'kilat') => {
      narrator.stop();
      setProgress((prev) => ({
        ...prev,
        activeExplanationTab: {
          ...prev.activeExplanationTab,
          [questionId]: tab,
        },
      }));
    },
    [],
  );

  const handleRequestFinish = useCallback(() => {
    if (progress.activeScreen === 'tryout' && !progress.tryoutSubmitted) {
      setShowSubmitModal(true);
      return;
    }
    narrator.stop();
    const targetMode: 'practice' | 'tryout' =
      progress.activeScreen === 'tryout' ? 'tryout' : 'practice';
    setLastModeEvaluated(targetMode);
    setProgress((prev) => ({ ...prev, activeScreen: 'results' }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [progress.activeScreen, progress.tryoutSubmitted]);

  const handleConfirmReset = useCallback(() => {
    narrator.stop();
    setShowResetModal(false);
    setShowSubmitModal(false);
    const fresh = clearProgress();
    setProgress(fresh);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleReviewExplanations = useCallback(() => {
    narrator.stop();
    setProgress((prev) => ({
      ...prev,
      activeScreen: lastModeEvaluated === 'tryout' && prev.tryoutSubmitted ? 'tryout' : 'practice',
      activeGroupIndex: 0,
      revealedExplanations: QUESTIONS.map((q) => q.id),
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [lastModeEvaluated]);

  const handleNarratorPlay = useCallback(
    (id: string, text: string, opts: { lang: 'id' | 'en'; rate: number }) => {
      narrator.play(id, text, opts);
    },
    [],
  );

  const activeModeForAnalysis =
    progress.activeScreen === 'results'
      ? lastModeEvaluated
      : progress.activeScreen === 'tryout'
        ? 'tryout'
        : 'practice';

  const analysis = useMemo(() => {
    const ans =
      activeModeForAnalysis === 'tryout'
        ? progress.tryoutAnswers
        : progress.practiceAnswers;
    return evaluateIRT(QUESTIONS, ans);
  }, [activeModeForAnalysis, progress.tryoutAnswers, progress.practiceAnswers]);

  const tryoutAnsweredCount = Object.keys(progress.tryoutAnswers).length;
  const practiceAnsweredCount = Object.keys(progress.practiceAnswers).length;
  const tryoutUnansweredCount = TOTAL_QUESTIONS - tryoutAnsweredCount;

  const fullscreenToast = fullscreenNotice && (
    <div
      role="status"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-medium shadow-lg"
    >
      {fullscreenNotice}
    </div>
  );

  return (
    <>
      {progress.activeScreen === 'cover' && (
        <CoverScreen
          hasProgress={hasSavedProgress(progress)}
          practiceAnsweredCount={practiceAnsweredCount}
          tryoutAnsweredCount={tryoutAnsweredCount}
          tryoutSubmitted={progress.tryoutSubmitted}
          isFullscreen={isFullscreen}
          onStartPractice={handleStartPractice}
          onStartTryOut={handleStartTryOut}
          onViewResults={() => {
            setLastModeEvaluated('tryout');
            setProgress((prev) => ({ ...prev, activeScreen: 'results' }));
          }}
          onToggleFullscreen={handleToggleFullscreen}
          onRequestReset={() => setShowResetModal(true)}
        />
      )}

      {(progress.activeScreen === 'practice' ||
        progress.activeScreen === 'tryout') && (
        <WorkspaceScreen
          mode={progress.activeScreen}
          activeGroupIndex={progress.activeGroupIndex}
          answers={
            progress.activeScreen === 'tryout'
              ? progress.tryoutAnswers
              : progress.practiceAnswers
          }
          doubtfulIds={progress.doubtfulIds}
          revealedExplanations={progress.revealedExplanations}
          activeExplanationTab={progress.activeExplanationTab}
          tryoutRemainingSeconds={progress.tryoutRemainingSeconds}
          tryoutSubmitted={progress.tryoutSubmitted}
          isFullscreen={isFullscreen}
          activeNarratorId={activeNarratorId}
          narratorStatus={narratorStatus}
          onGoHome={handleGoHome}
          onSelectGroup={handleSelectGroup}
          onJumpToQuestion={handleJumpToQuestion}
          onSelectAnswer={handleSelectAnswer}
          onToggleDoubtful={handleToggleDoubtful}
          onToggleExplanation={handleToggleExplanation}
          onChangeExplanationTab={handleChangeExplanationTab}
          onRequestFinish={handleRequestFinish}
          onRequestReset={() => setShowResetModal(true)}
          onToggleFullscreen={handleToggleFullscreen}
          onNarratorPlay={handleNarratorPlay}
          onNarratorPause={() => narrator.pause()}
          onNarratorStop={() => narrator.stop()}
        />
      )}

      {progress.activeScreen === 'results' && (
        <ResultsScreen
          mode={lastModeEvaluated}
          analysis={analysis}
          timeSpentSeconds={
            lastModeEvaluated === 'tryout' && progress.lastResult
              ? progress.lastResult.timeSpentSeconds
              : null
          }
          isFullscreen={isFullscreen}
          onReviewExplanations={handleReviewExplanations}
          onRetryTryOut={handleRetryTryOut}
          onGoHome={handleGoHome}
          onToggleFullscreen={handleToggleFullscreen}
          onRequestReset={() => setShowResetModal(true)}
        />
      )}

      <ConfirmModal
        open={showSubmitModal}
        title="Kumpulkan Try Out Sekarang?"
        description="Setelah dikumpulkan, jawaban tidak dapat diubah lagi. Skor estimasi IRT 200–800 beserta kunci jawaban dan pembahasan lengkap akan langsung dibuka."
        confirmLabel="Ya, Kumpulkan & Lihat Skor"
        cancelLabel="Kembali Mengerjakan"
        details={[
          {
            label: 'Sudah Dijawab',
            value: `${tryoutAnsweredCount} / ${TOTAL_QUESTIONS} soal`,
          },
          {
            label: 'Belum Dijawab',
            value: `${tryoutUnansweredCount} soal`,
          },
          {
            label: 'Ditandai Ragu-ragu',
            value: `${progress.doubtfulIds.length} soal`,
          },
          {
            label: 'Sisa Waktu',
            value: `${Math.floor(progress.tryoutRemainingSeconds / 60)}:${String(progress.tryoutRemainingSeconds % 60).padStart(2, '0')}`,
          },
        ]}
        onConfirm={submitTryOutNow}
        onCancel={() => setShowSubmitModal(false)}
      />

      <ConfirmModal
        open={showResetModal}
        title="Reset Seluruh Progres?"
        description="Semua jawaban Latihan, jawaban Try Out, penanda ragu-ragu, dan riwayat skor lokal di browser ini akan dihapus secara permanen dan aplikasi kembali ke halaman awal."
        confirmLabel="Ya, Reset Progres"
        cancelLabel="Batal"
        variant="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setShowResetModal(false)}
      />

      {fullscreenToast}
    </>
  );
}
