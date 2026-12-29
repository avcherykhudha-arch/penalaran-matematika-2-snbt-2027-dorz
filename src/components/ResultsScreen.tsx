import React from 'react';
import {
  BookOpen,
  CheckCircle2,
  Home,
  Info,
  Maximize2,
  Minimize2,
  RotateCcw,
  Timer,
  XCircle,
} from 'lucide-react';
import { RESULTS_QUOTES } from '../data/questions';
import type { IRTAnalysisResult } from '../types';

interface ResultsScreenProps {
  mode: 'practice' | 'tryout';
  analysis: IRTAnalysisResult;
  timeSpentSeconds: number | null;
  isFullscreen: boolean;
  onReviewExplanations: () => void;
  onRetryTryOut: () => void;
  onGoHome: () => void;
  onToggleFullscreen: () => void;
  onRequestReset: () => void;
}

function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m} mnt ${String(s).padStart(2, '0')} dtk`;
}

const IrtGaugeSvg: React.FC<{ score: number }> = ({ score }) => {
  const ratio = Math.max(0, Math.min(1, (score - 200) / 600));
  const radius = 84;
  const circumference = Math.PI * radius; // semicircle
  const dashOffset = circumference * (1 - ratio);

  let accent = '#ef4444';
  if (score >= 700) accent = '#059669';
  else if (score >= 600) accent = '#0057ff';
  else if (score >= 480) accent = '#f59e0b';

  return (
    <svg
      viewBox="0 0 220 135"
      className="w-full max-w-[260px] mx-auto select-none"
      role="img"
      aria-label={`Skor estimasi IRT ${score} dari rentang 200 sampai 800`}
    >
      <path
        d="M 26 112 A 84 84 0 0 1 194 112"
        fill="none"
        stroke="#e2e8f0"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path
        d="M 26 112 A 84 84 0 0 1 194 112"
        fill="none"
        stroke={accent}
        strokeWidth="16"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={dashOffset}
      />
      <text
        x="110"
        y="94"
        textAnchor="middle"
        fontSize="40"
        fontWeight="800"
        fill="#0f172a"
        fontFamily="IBM Plex Mono, monospace"
      >
        {score}
      </text>
      <text
        x="110"
        y="114"
        textAnchor="middle"
        fontSize="11"
        fontWeight="600"
        fill="#64748b"
      >
        Skor IRT (200–800)
      </text>
      <text x="26" y="131" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748b" fontFamily="IBM Plex Mono, monospace">
        200
      </text>
      <text x="194" y="131" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748b" fontFamily="IBM Plex Mono, monospace">
        800
      </text>
    </svg>
  );
};

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  mode,
  analysis,
  timeSpentSeconds,
  isFullscreen,
  onReviewExplanations,
  onRetryTryOut,
  onGoHome,
  onToggleFullscreen,
  onRequestReset,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#f4f7fc] text-slate-900">
      {/* Motivational header */}
      <div className="bg-gradient-to-r from-[#0045d8] via-[#0057ff] to-emerald-600 text-white px-4 py-2 text-center">
        <p className="text-xs sm:text-[13px] font-medium max-w-4xl mx-auto">
          {RESULTS_QUOTES.header}
        </p>
      </div>

      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span>Cover</span>
            </button>
            <span className="text-slate-300" aria-hidden="true">|</span>
            <span className="font-display text-sm font-bold text-slate-900">
              Hasil & Analisis IRT
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Keluar fullscreen' : 'Fullscreen'}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Progres</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Hero Score Summary */}
        <section className="rounded-3xl bg-white border border-slate-200 shadow-sm p-6 sm:p-8">
          <div className="grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5 text-center md:border-r md:border-slate-200 md:pr-8">
              <div className="text-xs font-semibold text-[#0057ff]">
                {mode === 'tryout' ? 'Hasil Simulasi Try Out' : 'Estimasi Progres Latihan'}
              </div>
              <div className="mt-3">
                <IrtGaugeSvg score={analysis.irtScore} />
              </div>
              <div className="mt-2 font-display text-lg font-extrabold text-slate-900">
                {analysis.levelLabel}
              </div>
              <div className="mt-1 font-mono-num text-xs text-slate-500">
                Theta (θ) = {analysis.theta.toFixed(2)} ± {analysis.thetaSE.toFixed(2)}
              </div>
            </div>

            <div className="md:col-span-7 space-y-5">
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Evaluasi Penalaran Matematika
                </h1>
                <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                  {analysis.summaryText}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200/80">
                  <div className="flex items-center gap-1 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Benar</span>
                  </div>
                  <div className="mt-1 font-mono-num text-2xl font-bold text-emerald-900">
                    {analysis.correctCount}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200/80">
                  <div className="flex items-center gap-1 text-xs font-semibold text-rose-700">
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Salah</span>
                  </div>
                  <div className="mt-1 font-mono-num text-2xl font-bold text-rose-900">
                    {analysis.wrongCount}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-semibold text-slate-600">Kosong</div>
                  <div className="mt-1 font-mono-num text-2xl font-bold text-slate-900">
                    {analysis.unansweredCount}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-200/80">
                  <div className="text-xs font-semibold text-blue-700">Akurasi</div>
                  <div className="mt-1 font-mono-num text-2xl font-bold text-[#0057ff]">
                    {analysis.accuracyPercent}%
                  </div>
                </div>
              </div>

              {timeSpentSeconds !== null && (
                <div className="text-xs text-slate-600 inline-flex items-center gap-1.5">
                  <Timer className="w-4 h-4 text-slate-500" />
                  <span>
                    Durasi pengerjaan:{' '}
                    <strong className="font-mono-num text-slate-900">
                      {formatDuration(timeSpentSeconds)}
                    </strong>{' '}
                    dari 42 mnt 30 dtk
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onReviewExplanations}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0057ff] hover:bg-blue-700 text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Buka Review & Pembahasan</span>
                </button>
                <button
                  type="button"
                  onClick={onRetryTryOut}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Timer className="w-4 h-4 text-amber-500" />
                  <span>Ulangi Try Out Baru</span>
                </button>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-6 pt-4 border-t border-slate-100 flex items-start gap-2.5 text-xs leading-relaxed text-slate-600">
            <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <p>
              <strong>Catatan Estimasi IRT:</strong> Skor 200–800 dihitung
              menggunakan model Item Response Theory (2PL) dengan estimasi
              kemampuan <em>Expected A Posteriori</em> (EAP) dan parameter
              kesulitan (b) serta daya pembeda (a) simulasi. Angka ini merupakan{' '}
              <strong>estimasi latihan</strong> untuk evaluasi mandiri, bukan
              skor resmi SNPMB.
            </p>
          </div>
        </section>

        {/* Per-Topic Mastery Breakdown */}
        <section className="rounded-3xl bg-white border border-slate-200 shadow-sm p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Analisis Kemampuan per Topik & Rekomendasi Belajar
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Fokuskan waktu belajarmu terlebih dahulu pada topik dengan akurasi
            terendah dan tingkat kesulitan tinggi.
          </p>

          <div className="mt-6 divide-y divide-slate-100">
            {analysis.topicStats.map((stat) => {
              const barColor =
                stat.accuracyPercent >= 80
                  ? 'bg-emerald-500'
                  : stat.accuracyPercent >= 50
                    ? 'bg-[#0057ff]'
                    : 'bg-rose-500';
              const labelColor =
                stat.accuracyPercent >= 80
                  ? 'text-emerald-700'
                  : stat.accuracyPercent >= 50
                    ? 'text-blue-700'
                    : 'text-rose-700';

              return (
                <div key={stat.topic} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900">
                        {stat.topic}
                      </h3>
                      <div className="text-xs text-slate-500">
                        Rata-rata kesulitan IRT b ={' '}
                        <span className="font-mono-num">{stat.avgDifficulty}</span>
                      </div>
                    </div>
                    <div className="text-right font-mono-num">
                      <span className={`text-sm font-bold ${labelColor}`}>
                        {stat.accuracyPercent}%
                      </span>
                      <span className="ml-2 text-xs text-slate-500">
                        ({stat.correct}/{stat.total} benar)
                      </span>
                    </div>
                  </div>

                  <div className="mt-2.5 h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                      style={{ width: `${stat.accuracyPercent}%` }}
                    />
                  </div>

                  <p className="mt-2 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {stat.recommendation}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="mt-6 border-t border-slate-200 bg-slate-900 text-slate-100 px-4 py-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="text-xs sm:text-[13px] font-medium">
            {RESULTS_QUOTES.footer}
          </p>
          <span className="text-[11px] text-slate-400 whitespace-nowrap">
            Penalaran Matematika Gacor Mister Jonas 2
          </span>
        </div>
      </footer>
    </div>
  );
};
