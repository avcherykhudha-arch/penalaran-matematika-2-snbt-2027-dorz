import React from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Flag,
  Lock,
  Sparkles,
  BookOpenCheck,
  XCircle,
  AlertTriangle,
} from 'lucide-react';
import type { BinaryChoice, OptionKey, Question } from '../types';
import { EnergyCard } from './EnergyCard';
import { MathText } from './MathText';
import { QuestionDiagram } from './StimulusDiagrams';
import { NarratorBar } from './NarratorBar';

interface QuestionCardProps {
  question: Question;
  selectedAnswer: OptionKey | undefined;
  isDoubtful: boolean;
  isExplanationLocked: boolean;
  isExplanationOpen: boolean;
  explanationTab: 'formal' | 'kilat';
  showCorrectionState: boolean;
  activeNarratorId: string | null;
  narratorStatus: 'idle' | 'playing' | 'paused';
  onSelectAnswer: (questionId: number, option: OptionKey) => void;
  onToggleDoubtful: (questionId: number) => void;
  onToggleExplanation: (questionId: number) => void;
  onChangeExplanationTab: (questionId: number, tab: 'formal' | 'kilat') => void;
  onNarratorPlay: (
    id: string,
    text: string,
    opts: { lang: 'id' | 'en'; rate: number },
  ) => void;
  onNarratorPause: () => void;
  onNarratorStop: () => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedAnswer,
  isDoubtful,
  isExplanationLocked,
  isExplanationOpen,
  explanationTab,
  showCorrectionState,
  activeNarratorId,
  narratorStatus,
  onSelectAnswer,
  onToggleDoubtful,
  onToggleExplanation,
  onChangeExplanationTab,
  onNarratorPlay,
  onNarratorPause,
  onNarratorStop,
}) => {
  // Derive matrix row states from selected A-E option (keeps table & A-E synced)
  const selectedMatrixValues: [BinaryChoice, BinaryChoice, BinaryChoice] | null =
    question.format === 'matrix-choice' && selectedAnswer && question.matrixMappings
      ? question.matrixMappings.find((m) => m.key === selectedAnswer)?.values ??
        null
      : null;

  const [localMatrixDraft, setLocalMatrixDraft] = React.useState<
    (BinaryChoice | null)[]
  >([null, null, null]);

  // Keep draft aligned when selectedAnswer changes externally (e.g. clicking A-E or reset)
  React.useEffect(() => {
    if (selectedMatrixValues) {
      setLocalMatrixDraft([...selectedMatrixValues]);
    } else if (!selectedAnswer) {
      setLocalMatrixDraft([null, null, null]);
    }
  }, [selectedAnswer, selectedMatrixValues]);

  const handleMatrixCellClick = (rowIndex: number, value: BinaryChoice) => {
    if (!question.matrixMappings) return;
    const nextDraft: (BinaryChoice | null)[] = [...localMatrixDraft];
    nextDraft[rowIndex] = value;
    setLocalMatrixDraft(nextDraft);

    if (nextDraft.every((v) => v !== null)) {
      const match = question.matrixMappings.find(
        (m) =>
          m.values[0] === nextDraft[0] &&
          m.values[1] === nextDraft[1] &&
          m.values[2] === nextDraft[2],
      );
      if (match) {
        onSelectAnswer(question.id, match.key);
      }
    }
  };

  const fullQuestionSpeech = [
    `Soal nomor ${question.id}.`,
    question.prompt,
    ...(question.matrixRows
      ? question.matrixRows.map((r, i) => `Pernyataan ${i + 1}: ${r.statement}.`)
      : []),
    'Pilihan jawaban:',
    ...question.options.map((o) => `${o.key}: ${o.label}.`),
  ].join(' ');

  const formalSpeech = [
    `Pembahasan formal soal nomor ${question.id}.`,
    ...question.formalExplanation.map((s) => `${s.title}. ${s.content}.`),
    question.formalConclusion,
  ].join(' ');

  const quickSpeech = [
    `Pembahasan kilat soal nomor ${question.id}.`,
    ...question.quickExplanation,
    `Catatan jebakan: ${question.quickTrapNote}`,
  ].join(' ');

  const isCorrect =
    showCorrectionState && selectedAnswer === question.correctAnswer;
  const isWrong =
    showCorrectionState &&
    Boolean(selectedAnswer) &&
    selectedAnswer !== question.correctAnswer;

  return (
    <EnergyCard
      variant="question"
      id={`soal-${question.id}`}
      innerClassName="p-4 sm:p-6"
    >
      {/* Question Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#0057ff] text-white font-mono-num text-sm font-bold shrink-0">
            {question.id}
          </span>
          <span className="text-xs font-semibold text-slate-800">
            {question.subtopic}
          </span>
          {showCorrectionState && (
            <>
              <span className="text-slate-300" aria-hidden="true">·</span>
              {isCorrect ? (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Benar
                </span>
              ) : isWrong ? (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700">
                  <XCircle className="w-3.5 h-3.5" />
                  Salah (Kunci: {question.correctAnswer})
                </span>
              ) : (
                <span className="text-xs font-semibold text-slate-500">
                  Belum dijawab (Kunci: {question.correctAnswer})
                </span>
              )}
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <NarratorBar
            id={`q-${question.id}`}
            label={`Soal ${question.id}`}
            text={fullQuestionSpeech}
            activeId={activeNarratorId}
            status={narratorStatus}
            onPlay={onNarratorPlay}
            onPause={onNarratorPause}
            onStop={onNarratorStop}
            compact
          />

          <button
            type="button"
            onClick={() => onToggleDoubtful(question.id)}
            aria-pressed={isDoubtful}
            aria-label={`Tandai soal ${question.id} ragu-ragu`}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              isDoubtful
                ? 'bg-amber-100 text-amber-900 border border-amber-400'
                : 'bg-slate-50 text-slate-600 border border-slate-200 hover:border-amber-300 hover:text-amber-700'
            }`}
          >
            <Flag className={`w-3.5 h-3.5 ${isDoubtful ? 'fill-amber-500 text-amber-600' : ''}`} />
            <span>Ragu-ragu</span>
          </button>
        </div>
      </div>

      {/* Prompt */}
      <div className="mt-4 text-[15px] sm:text-base leading-relaxed text-slate-800">
        <MathText text={question.prompt} />
      </div>

      {/* Optional per-question diagram (e.g. Q16 numbered wheel) */}
      {question.promptDiagram && (
        <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
          <QuestionDiagram id={question.promptDiagram} />
        </div>
      )}

      {/* Optional interactive table (Q20 Mungkin / Tidak Mungkin) */}
      {question.format === 'matrix-choice' &&
        question.matrixRows &&
        question.matrixHeader && (
          <div className="mt-4 overflow-x-auto slim-scroll">
            <table className="w-full min-w-[420px] border-collapse text-sm rounded-xl overflow-hidden border border-slate-200">
              <thead>
                <tr className="bg-slate-100 text-slate-800">
                  <th className="text-left font-semibold px-4 py-2.5 border-b border-slate-200">
                    Pernyataan
                  </th>
                  {question.matrixHeader.map((col) => (
                    <th
                      key={col}
                      className="text-center font-semibold px-3 py-2.5 border-b border-l border-slate-200 w-32 whitespace-nowrap"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {question.matrixRows.map((row, idx) => {
                  const chosen = localMatrixDraft[idx];
                  return (
                    <tr
                      key={row.id}
                      className="border-b last:border-b-0 border-slate-200 bg-white"
                    >
                      <td className="px-4 py-3 text-slate-800">
                        <MathText text={row.statement} />
                      </td>
                      {question.matrixHeader!.map((col) => {
                        const val = col as BinaryChoice;
                        const active = chosen === val;
                        const showRight =
                          showCorrectionState && row.correct === val;
                        return (
                          <td
                            key={col}
                            className="px-2 py-2 border-l border-slate-200 text-center"
                          >
                            <button
                              type="button"
                              onClick={() => handleMatrixCellClick(idx, val)}
                              aria-pressed={active}
                              aria-label={`Pernyataan ${idx + 1}: ${val}`}
                              className={`w-full py-2 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#0057ff] text-white'
                                  : showRight
                                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-300'
                                    : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-blue-50 hover:border-blue-300'
                              }`}
                            >
                              {active ? 'Dipilih' : 'Pilih'}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {localMatrixDraft.some((v) => v !== null) && !selectedAnswer && (
              <p className="mt-2 text-xs text-amber-700 font-medium">
                Lengkapi ketiga baris tabel di atas agar otomatis cocok dengan
                salah satu opsi A–E.
              </p>
            )}
          </div>
        )}

      {/* Multiple-choice Options A–E */}
      <div className="mt-4 grid gap-2.5">
        {question.options.map((opt) => {
          const isSelected = selectedAnswer === opt.key;
          const isRightOption =
            showCorrectionState && opt.key === question.correctAnswer;
          const isWrongSelected =
            showCorrectionState &&
            isSelected &&
            opt.key !== question.correctAnswer;

          let containerClass =
            'bg-white border-slate-200 hover:border-blue-400 hover:bg-blue-50/40 text-slate-800';
          let badgeClass = 'bg-slate-100 text-slate-700 border-slate-200';

          if (isRightOption) {
            containerClass =
              'bg-emerald-50 border-emerald-500 text-emerald-950 ring-1 ring-emerald-500/20';
            badgeClass = 'bg-emerald-600 text-white border-emerald-600';
          } else if (isWrongSelected) {
            containerClass =
              'bg-rose-50 border-rose-500 text-rose-950 ring-1 ring-rose-500/20';
            badgeClass = 'bg-rose-600 text-white border-rose-600';
          } else if (isSelected) {
            containerClass =
              'bg-blue-50 border-[#0057ff] text-slate-900 ring-1 ring-blue-500/20';
            badgeClass = 'bg-[#0057ff] text-white border-[#0057ff]';
          }

          return (
            <button
              key={opt.key}
              type="button"
              onClick={() => onSelectAnswer(question.id, opt.key)}
              aria-pressed={isSelected}
              className={`w-full text-left flex items-center gap-3 px-3.5 py-3 rounded-xl border transition-all cursor-pointer min-h-[46px] ${containerClass}`}
            >
              <span
                className={`w-7 h-7 rounded-lg border flex items-center justify-center font-mono-num text-xs font-bold shrink-0 ${badgeClass}`}
              >
                {opt.key}
              </span>
              <span className="flex-1 text-[14.5px] sm:text-[15px] leading-snug">
                <MathText text={opt.label} />
              </span>
              {isRightOption && (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="hidden sm:inline">Kunci</span>
                </span>
              )}
              {isWrongSelected && (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-700 shrink-0">
                  <XCircle className="w-4 h-4" />
                  <span className="hidden sm:inline">Pilihanmu</span>
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Explanation Trigger */}
      <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
        {isExplanationLocked ? (
          <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-500">
            <Lock className="w-3.5 h-3.5" />
            <span>
              Pembahasan dikunci selama Mode Try Out. Kumpulkan ujian untuk
              membuka kunci & skor IRT.
            </span>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onToggleExplanation(question.id)}
            aria-expanded={isExplanationOpen}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
              isExplanationOpen
                ? 'bg-slate-900 text-white hover:bg-slate-800'
                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm shadow-blue-600/20'
            }`}
          >
            <BookOpenCheck className="w-4 h-4" />
            <span>
              {isExplanationOpen ? 'TUTUP PEMBAHASAN' : 'BUKA PEMBAHASAN'}
            </span>
            {isExplanationOpen ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>
        )}

        <span className="text-[11px] font-medium text-slate-500">
          Level:{' '}
          <strong className="text-slate-700">
            {question.irtB >= 0.8
              ? 'Tinggi'
              : question.irtB >= -0.2
                ? 'Menengah'
                : 'Dasar'}
          </strong>
        </span>
      </div>

      {/* Dual-Approach Explanation Drawer */}
      {!isExplanationLocked && isExplanationOpen && (
        <div className="mt-4">
          {/* Approach Tabs */}
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 mb-3">
            <button
              type="button"
              onClick={() => onChangeExplanationTab(question.id, 'formal')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                explanationTab === 'formal'
                  ? 'bg-white text-indigo-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpenCheck className="w-3.5 h-3.5" />
              <span>Pembahasan Formal</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeExplanationTab(question.id, 'kilat')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                explanationTab === 'kilat'
                  ? 'bg-white text-emerald-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Pembahasan Kilat</span>
            </button>
          </div>

          {explanationTab === 'formal' ? (
            <EnergyCard variant="formal" innerClassName="p-4 sm:p-5 bg-indigo-50/30">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-indigo-100">
                <div>
                  <h4 className="font-display text-sm font-bold text-indigo-950">
                    Pembahasan Formal — Kunci {question.correctAnswer}
                  </h4>
                  <p className="text-[11px] text-indigo-700">
                    Langkah matematis sistematis dan tervalidasi
                  </p>
                </div>
                <NarratorBar
                  id={`formal-${question.id}`}
                  label="Formal"
                  text={formalSpeech}
                  activeId={activeNarratorId}
                  status={narratorStatus}
                  onPlay={onNarratorPlay}
                  onPause={onNarratorPause}
                  onStop={onNarratorStop}
                  compact
                />
              </div>

              <div className="mt-3 space-y-3">
                {question.formalExplanation.map((step, idx) => (
                  <div key={step.title} className="text-sm leading-relaxed text-slate-800">
                    <div className="font-semibold text-indigo-900">
                      {idx + 1}. {step.title}
                    </div>
                    <div className="mt-0.5 pl-4 text-slate-700">
                      <MathText text={step.content} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-indigo-100 text-sm font-semibold text-indigo-950">
                <MathText text={question.formalConclusion} />
              </div>
            </EnergyCard>
          ) : (
            <EnergyCard variant="kilat" innerClassName="p-4 sm:p-5 bg-emerald-50/30">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-emerald-100">
                <div>
                  <h4 className="font-display text-sm font-bold text-emerald-950">
                    Pembahasan Kilat — Kunci {question.correctAnswer}
                  </h4>
                  <p className="text-[11px] text-emerald-700">
                    Trik cepat, eliminasi opsi, dan deteksi pola SNBT
                  </p>
                </div>
                <NarratorBar
                  id={`kilat-${question.id}`}
                  label="Kilat"
                  text={quickSpeech}
                  activeId={activeNarratorId}
                  status={narratorStatus}
                  onPlay={onNarratorPlay}
                  onPause={onNarratorPause}
                  onStop={onNarratorStop}
                  compact
                />
              </div>

              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-800">
                {question.quickExplanation.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1 w-4 h-4 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span>
                      <MathText text={tip} />
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed text-amber-950">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold">Waspada Jebakan: </strong>
                  <MathText text={question.quickTrapNote} />
                </div>
              </div>
            </EnergyCard>
          )}
        </div>
      )}
    </EnergyCard>
  );
};
