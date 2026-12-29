import type { OptionKey, PersistedProgress } from '../types';
import { TRYOUT_DURATION_SECONDS } from './irt';

export const STORAGE_KEY = 'pm_gacor_mr_jonas_2_progress_v1';
export const STORAGE_VERSION = 1;

const VALID_OPTIONS = new Set<OptionKey>(['A', 'B', 'C', 'D', 'E']);

export function createInitialProgress(): PersistedProgress {
  return {
    version: STORAGE_VERSION,
    activeScreen: 'cover',
    activeGroupIndex: 0,
    practiceAnswers: {},
    tryoutAnswers: {},
    doubtfulIds: [],
    revealedExplanations: [],
    activeExplanationTab: {},
    tryoutRemainingSeconds: TRYOUT_DURATION_SECONDS,
    tryoutStarted: false,
    tryoutSubmitted: false,
    lastResult: null,
  };
}

function sanitizeAnswerMap(raw: unknown): Record<number, OptionKey> {
  if (!raw || typeof raw !== 'object') return {};
  const result: Record<number, OptionKey> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const id = Number(k);
    if (
      Number.isInteger(id) &&
      id >= 1 &&
      id <= 20 &&
      typeof v === 'string' &&
      VALID_OPTIONS.has(v as OptionKey)
    ) {
      result[id] = v as OptionKey;
    }
  }
  return result;
}

export function parsePersistedProgress(raw: string | null): PersistedProgress {
  if (!raw) return createInitialProgress();
  try {
    const parsed = JSON.parse(raw) as Partial<PersistedProgress>;
    if (!parsed || typeof parsed !== 'object') return createInitialProgress();
    const base = createInitialProgress();

    const validScreens = new Set(['cover', 'practice', 'tryout', 'results']);
    const screen =
      typeof parsed.activeScreen === 'string' &&
      validScreens.has(parsed.activeScreen)
        ? parsed.activeScreen
        : 'cover';

    const groupIdx =
      typeof parsed.activeGroupIndex === 'number' &&
      Number.isInteger(parsed.activeGroupIndex) &&
      parsed.activeGroupIndex >= 0 &&
      parsed.activeGroupIndex <= 4
        ? parsed.activeGroupIndex
        : 0;

    const remaining =
      typeof parsed.tryoutRemainingSeconds === 'number' &&
      Number.isFinite(parsed.tryoutRemainingSeconds) &&
      parsed.tryoutRemainingSeconds >= 0 &&
      parsed.tryoutRemainingSeconds <= TRYOUT_DURATION_SECONDS
        ? Math.floor(parsed.tryoutRemainingSeconds)
        : TRYOUT_DURATION_SECONDS;

    const doubtfulIds = Array.isArray(parsed.doubtfulIds)
      ? parsed.doubtfulIds.filter(
          (id): id is number => Number.isInteger(id) && id >= 1 && id <= 20,
        )
      : [];

    const revealedExplanations = Array.isArray(parsed.revealedExplanations)
      ? parsed.revealedExplanations.filter(
          (id): id is number => Number.isInteger(id) && id >= 1 && id <= 20,
        )
      : [];

    const activeExplanationTab: Record<number, 'formal' | 'kilat'> = {};
    if (
      parsed.activeExplanationTab &&
      typeof parsed.activeExplanationTab === 'object'
    ) {
      for (const [k, v] of Object.entries(parsed.activeExplanationTab)) {
        const id = Number(k);
        if (
          Number.isInteger(id) &&
          id >= 1 &&
          id <= 20 &&
          (v === 'formal' || v === 'kilat')
        ) {
          activeExplanationTab[id] = v;
        }
      }
    }

    return {
      ...base,
      activeScreen: screen,
      activeGroupIndex: groupIdx,
      practiceAnswers: sanitizeAnswerMap(parsed.practiceAnswers),
      tryoutAnswers: sanitizeAnswerMap(parsed.tryoutAnswers),
      doubtfulIds: Array.from(new Set(doubtfulIds)),
      revealedExplanations: Array.from(new Set(revealedExplanations)),
      activeExplanationTab,
      tryoutRemainingSeconds: remaining,
      tryoutStarted: Boolean(parsed.tryoutStarted),
      tryoutSubmitted: Boolean(parsed.tryoutSubmitted),
      lastResult:
        parsed.lastResult && typeof parsed.lastResult === 'object'
          ? parsed.lastResult
          : null,
    };
  } catch {
    return createInitialProgress();
  }
}

export function loadProgress(): PersistedProgress {
  if (typeof window === 'undefined') return createInitialProgress();
  try {
    return parsePersistedProgress(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: PersistedProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Gracefully ignore storage quota or privacy-mode errors
  }
}

export function clearProgress(): PersistedProgress {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore errors cleanly
    }
  }
  return createInitialProgress();
}

export function hasSavedProgress(progress: PersistedProgress): boolean {
  return (
    Object.keys(progress.practiceAnswers).length > 0 ||
    Object.keys(progress.tryoutAnswers).length > 0 ||
    progress.doubtfulIds.length > 0 ||
    progress.lastResult !== null ||
    progress.tryoutStarted
  );
}
