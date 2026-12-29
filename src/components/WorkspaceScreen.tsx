import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckSquare,
  Clock,
  Home,
  Maximize2,
  Minimize2,
  RotateCcw,
} from 'lucide-react';
import {
  QUESTIONS,
  STIMULUS_GROUPS,
  TOTAL_QUESTIONS,
} from '../data/questions';
import type { OptionKey, Question } from '../types';
import { EnergyCard } from './EnergyCard';
import { MathText } from './MathText';
import { StimulusDiagram } from './StimulusDiagrams';
import { NarratorBar } from './NarratorBar';
import { QuestionCard } from './QuestionCard';

interface WorkspaceScreenProps {
  mode: 'practice' | 'tryout';
  activeGroupIndex: number;
  answers: Record<number, OptionKey>;
  doubtfulIds: number[];
  revealedExplanations: number[];
  activeExplanationTab: Record<number, 'formal' | 'kilat'>;
  tryoutRemainingSeconds: number;
  tryoutSubmitted: boolean;
  isFullscreen: boolean;
  activeNarratorId: string | null;
  narratorStatus: 'idle' | 'playing' | 'paused';
  onGoHome: () => void;
  onSelectGroup: (index: number) => void;
  onJumpToQuestion: (questionId: number) => void;
  onSelectAnswer: (questionId: number, option: OptionKey) => void;
  onToggleDoubtful: (questionId: number) => void;
  onToggleExplanation: (questionId: number) => void;
  onChangeExplanationTab: (questionId: number, tab: 'formal' | 'kilat') => void;
  onRequestFinish: () => void;
  onRequestReset: () => void;
  onToggleFullscreen: () => void;
  onNarratorPlay: (
    id: string,
    text: string,
    opts: { lang: 'id' | 'en'; rate: number },
  ) => void;
  onNarratorPause: () => void;
  onNarratorStop: () => void;
}

function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const WorkspaceScreen: React.FC<WorkspaceScreenProps> = ({
  mode,
  activeGroupIndex,
  answers,
  doubtfulIds,
  revealedExplanations,
  activeExplanationTab,
  tryoutRemainingSeconds,
  tryoutSubmitted,
  isFullscreen,
  activeNarratorId,
  narratorStatus,
  onGoHome,
  onSelectGroup,
  onJumpToQuestion,
  onSelectAnswer,
  onToggleDoubtful,
  onToggleExplanation,
  onChangeExplanationTab,
  onRequestFinish,
  onRequestReset,
  onToggleFullscreen,
  onNarratorPlay,
  onNarratorPause,
  onNarratorStop,
}) => {
  const group = STIMULUS_GROUPS[activeGroupIndex] ?? STIMULUS_GROUPS[0];
  const groupQuestions: Question[] = QUESTIONS.filter((q) =>
    group.questionIds.includes(q.id),
  );

  const answeredCount = Object.keys(answers).length;
  const progressPercent = Math.round((answeredCount / TOTAL_QUESTIONS) * 100);
  const isTryOutLocked = mode === 'tryout' && !tryoutSubmitted;
  const showCorrectionState = mode === 'tryout' && tryoutSubmitted;
  const isTimeLow = mode === 'tryout' && !tryoutSubmitted && tryoutRemainingSeconds <= 300;

  const stimulusSpeech = [
    `${group.code}. ${group.title}.`,
    ...group.paragraphs,
  ].join(' ');

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f7fc] text-slate-900">
      {/* Compact Sticky Top Bar (< 15% mobile height) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onGoHome}
              aria-label="Kembali ke halaman cover"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Cover</span>
            </button>
            <span className="text-slate-300 hidden sm:inline" aria-hidden="true">|</span>
            <span className="font-display text-xs sm:text-sm font-extrabold text-slate-900 truncate">
              {mode === 'practice' ? 'Mode Latihan' : 'Mode Try Out SNBT 2027'}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {mode === 'tryout' && !tryoutSubmitted && (
              <div
                aria-label="Sisa waktu ujian"
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg font-mono-num text-xs sm:text-sm font-bold border whitespace-nowrap ${
                  isTimeLow
                    ? 'bg-rose-50 text-rose-700 border-rose-300'
                    : 'bg-blue-50 text-[#0057ff] border-blue-200'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{formatTimer(tryoutRemainingSeconds)}</span>
              </div>
            )}

            <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 text-xs font-semibold text-slate-700 whitespace-nowrap">
              <span className="font-mono-num">{answeredCount}/{TOTAL_QUESTIONS}</span>
              <span className="text-slate-500">terjawab</span>
            </div>

            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Keluar fullscreen' : 'Fullscreen'}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-blue-700 transition-colors cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={onRequestReset}
              aria-label="Reset progres"
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>

            <button
              type="button"
              onClick={onRequestFinish}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-white transition-colors cursor-pointer whitespace-nowrap ${
                mode === 'tryout' && !tryoutSubmitted
                  ? 'bg-emerald-600 hover:bg-emerald-700'
                  : 'bg-[#0057ff] hover:bg-blue-700'
              }`}
            >
              {mode === 'tryout' && !tryoutSubmitted ? (
                <>
                  <CheckSquare className="w-3.5 h-3.5" />
                  <span>SELESAI</span>
                </>
              ) : (
                <>
                  <BarChart3 className="w-3.5 h-3.5" />
                  <span>Skor IRT</span>
                </>
              )}
            </button>
          </div>
        </div>
        {/* Subtle progress bar */}
        <div className="h-[3px] w-full bg-slate-100">
          <div
            className="h-full bg-gradient-to-r from-[#0057ff] via-[#0ea5e9] to-emerald-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* Slide-unique Motivational Header Banner */}
      <div className="bg-gradient-to-r from-[#0045d8] via-[#0057ff] to-[#0284c7] text-white px-4 py-2 text-center">
        <p className="text-xs sm:text-[13px] font-medium max-w-4xl mx-auto">
          {group.headerQuote}
        </p>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full min-w-0 mx-auto px-3 sm:px-6 py-5 sm:py-6 overflow-x-clip">
        {/* Stimulus Group Tabs & Compact Question Map */}
        <div className="mb-5 space-y-3 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="tablist"
              aria-label="Navigasi kelompok stimulus"
            >
              {STIMULUS_GROUPS.map((g, idx) => {
                const isActive = idx === activeGroupIndex;
                const groupAnswered = g.questionIds.filter(
                  (id) => Boolean(answers[id]),
                ).length;
                return (
                  <button
                    key={g.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectGroup(idx)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-[#0057ff] text-white shadow-sm shadow-blue-600/20'
                        : 'bg-white text-slate-700 border border-slate-200 hover:border-blue-400 hover:text-blue-700'
                    }`}
                  >
                    <span>{g.code}</span>
                    <span
                      className={`ml-1.5 font-mono-num text-[11px] ${
                        isActive ? 'text-blue-100' : 'text-slate-400'
                      }`}
                    >
                      {groupAnswered}/{g.questionIds.length}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-600">
              <span className="font-semibold text-slate-900">
                {group.code}:
              </span>
              <span>{group.topic}</span>
              <span aria-hidden="true">·</span>
              <span>
                Soal {group.questionIds[0]}–{group.questionIds[group.questionIds.length - 1]}
              </span>
            </div>
          </div>

          {/* 1–20 Question Number Navigator */}
          <div className="w-full max-w-full p-2.5 sm:p-3 rounded-2xl bg-white border border-slate-200/80 flex items-center gap-1.5 overflow-x-auto slim-scroll">
            {QUESTIONS.map((q) => {
              const isInCurrentGroup = group.questionIds.includes(q.id);
              const isAnswered = Boolean(answers[q.id]);
              const isDoubtful = doubtfulIds.includes(q.id);
              const isRight =
                showCorrectionState && answers[q.id] === q.correctAnswer;
              const isWrong =
                showCorrectionState &&
                isAnswered &&
                answers[q.id] !== q.correctAnswer;

              let cls =
                'bg-slate-50 text-slate-600 border-slate-200 hover:border-blue-400';
              if (isRight) {
                cls = 'bg-emerald-600 text-white border-emerald-600';
              } else if (isWrong) {
                cls = 'bg-rose-600 text-white border-rose-600';
              } else if (isDoubtful) {
                cls = 'bg-amber-400 text-amber-950 border-amber-500';
              } else if (isAnswered) {
                cls = 'bg-blue-600 text-white border-blue-600';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => onJumpToQuestion(q.id)}
                  aria-label={`Loncat ke soal ${q.id}${isAnswered ? ', sudah dijawab' : ''}${isDoubtful ? ', ragu-ragu' : ''}`}
                  className={`w-8 h-8 rounded-lg border font-mono-num text-xs font-bold shrink-0 transition-transform cursor-pointer ${cls} ${
                    isInCurrentGroup ? 'ring-2 ring-blue-300/80 ring-offset-1' : ''
                  }`}
                >
                  {q.id}
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-Zone Split Layout: Stimulus (left sticky on desktop) + All Grouped Questions (right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start min-w-0">
          {/* Stimulus Panel */}
          <aside className="min-w-0 w-full lg:col-span-5 lg:sticky lg:top-[72px]">
            <EnergyCard variant="stimulus" innerClassName="p-4 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-slate-100">
                <div>
                  <div className="text-xs font-semibold text-[#0057ff]">
                    {group.code} · {group.stimulusType}
                  </div>
                  <h1 className="mt-1 font-display text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
                    {group.title}
                  </h1>
                </div>
              </div>

              <div className="mt-3">
                <NarratorBar
                  id={`stimulus-${group.id}`}
                  label={`Narator ${group.code}`}
                  text={stimulusSpeech}
                  activeId={activeNarratorId}
                  status={narratorStatus}
                  onPlay={onNarratorPlay}
                  onPause={onNarratorPause}
                  onStop={onNarratorStop}
                />
              </div>

              <div className="mt-4 space-y-3 text-[14.5px] sm:text-[15px] leading-relaxed text-slate-800">
                {group.paragraphs.map((p, idx) => (
                  <p key={idx}>
                    <MathText text={p} />
                  </p>
                ))}
              </div>

              {group.diagram && (
                <div className="mt-5 p-3 sm:p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                  <StimulusDiagram id={group.diagram} />
                  {group.diagramCaption && (
                    <p className="mt-2.5 text-center text-xs text-slate-500 leading-snug">
                      {group.diagramCaption}
                    </p>
                  )}
                </div>
              )}

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>
                  Digunakan untuk Soal {group.questionIds[0]}–{group.questionIds[group.questionIds.length - 1]}
                </span>
                <span className="font-mono-num font-semibold text-slate-700">
                  Halaman {activeGroupIndex + 1}/{STIMULUS_GROUPS.length}
                </span>
              </div>
            </EnergyCard>
          </aside>

          {/* All Questions Belonging to This Stimulus */}
          <section
            className="min-w-0 w-full lg:col-span-7 space-y-5"
            aria-label={`Daftar soal untuk ${group.code}`}
          >
            {groupQuestions.map((question) => (
              <QuestionCard
                key={question.id}
                question={question}
                selectedAnswer={answers[question.id]}
                isDoubtful={doubtfulIds.includes(question.id)}
                isExplanationLocked={isTryOutLocked}
                isExplanationOpen={revealedExplanations.includes(question.id)}
                explanationTab={activeExplanationTab[question.id] ?? 'formal'}
                showCorrectionState={showCorrectionState}
                activeNarratorId={activeNarratorId}
                narratorStatus={narratorStatus}
                onSelectAnswer={onSelectAnswer}
                onToggleDoubtful={onToggleDoubtful}
                onToggleExplanation={onToggleExplanation}
                onChangeExplanationTab={onChangeExplanationTab}
                onNarratorPlay={onNarratorPlay}
                onNarratorPause={onNarratorPause}
                onNarratorStop={onNarratorStop}
              />
            ))}

            {/* Bottom Group Navigation */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={activeGroupIndex === 0}
                onClick={() => onSelectGroup(activeGroupIndex - 1)}
                className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-bold transition-colors whitespace-nowrap ${
                  activeGroupIndex === 0
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : 'bg-white text-slate-800 border border-slate-300 hover:border-blue-500 hover:text-blue-700 cursor-pointer'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Stimulus Sebelumnya</span>
              </button>

              {activeGroupIndex < STIMULUS_GROUPS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => onSelectGroup(activeGroupIndex + 1)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold bg-[#0057ff] hover:bg-blue-700 text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Stimulus Berikutnya ({STIMULUS_GROUPS[activeGroupIndex + 1].code})</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onRequestFinish}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <CheckSquare className="w-4 h-4" />
                  <span>
                    {mode === 'tryout' && !tryoutSubmitted
                      ? 'SELESAI & LIHAT SKOR'
                      : 'LIHAT ANALISIS SKOR IRT'}
                  </span>
                </button>
              )}
            </div>
          </section>
        </div>
      </main>

      {/* Slide-unique Motivational Footer */}
      <footer className="mt-8 border-t border-slate-200 bg-slate-900 text-slate-100 px-4 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="text-xs sm:text-[13px] font-medium">
            {group.footerQuote}
          </p>
          <button
            type="button"
            onClick={onRequestReset}
            className="sm:hidden inline-flex items-center gap-1 text-[11px] font-semibold text-rose-300 underline cursor-pointer"
          >
            Reset Progres
          </button>
          <span className="hidden sm:inline text-[11px] text-slate-400 whitespace-nowrap">
            Progres tersimpan otomatis di browser
          </span>
        </div>
      </footer>
    </div>
  );
};
