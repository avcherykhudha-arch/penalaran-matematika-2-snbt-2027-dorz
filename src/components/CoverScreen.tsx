import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Maximize2,
  Minimize2,
  RotateCcw,
  Timer,
} from 'lucide-react';
import { COVER_QUOTES, STIMULUS_GROUPS, TOTAL_QUESTIONS } from '../data/questions';

interface CoverScreenProps {
  hasProgress: boolean;
  practiceAnsweredCount: number;
  tryoutAnsweredCount: number;
  tryoutSubmitted: boolean;
  isFullscreen: boolean;
  onStartPractice: () => void;
  onStartTryOut: () => void;
  onViewResults: () => void;
  onToggleFullscreen: () => void;
  onRequestReset: () => void;
}

const HeroGeometryIllustration: React.FC = () => (
  <svg
    viewBox="0 0 460 360"
    className="w-full h-auto max-w-[460px] mx-auto select-none"
    role="img"
    aria-label="Ilustrasi geometris modern bertema penalaran matematika dengan grafik IRT, koordinat, dan konstruksi sudut"
  >
    <defs>
      <linearGradient id="heroBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#eff6ff" />
        <stop offset="55%" stopColor="#e0f2fe" />
        <stop offset="100%" stopColor="#fef9c3" stopOpacity="0.65" />
      </linearGradient>
      <linearGradient id="curveGrad" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#0057ff" />
        <stop offset="60%" stopColor="#0ea5e9" />
        <stop offset="100%" stopColor="#f59e0b" />
      </linearGradient>
    </defs>

    <rect x="8" y="8" width="444" height="344" rx="28" fill="url(#heroBgGrad)" stroke="#bfdbfe" strokeWidth="1.5" />

    {/* Architectural grid */}
    {Array.from({ length: 9 }).map((_, i) => (
      <line
        key={`v-${i}`}
        x1={48 + i * 44}
        y1={36}
        x2={48 + i * 44}
        y2={324}
        stroke="#0057ff"
        strokeOpacity="0.09"
        strokeWidth="1"
      />
    ))}
    {Array.from({ length: 7 }).map((_, i) => (
      <line
        key={`h-${i}`}
        x1={32}
        y1={48 + i * 44}
        x2={428}
        y2={48 + i * 44}
        stroke="#0057ff"
        strokeOpacity="0.09"
        strokeWidth="1"
      />
    ))}

    {/* Logistic IRT ICC Curve */}
    <path
      d="M 46 286 C 128 282, 168 248, 224 176 C 280 104, 326 76, 412 68"
      fill="none"
      stroke="url(#curveGrad)"
      strokeWidth="5"
      strokeLinecap="round"
    />
    <path
      d="M 46 286 C 128 282, 168 248, 224 176 C 280 104, 326 76, 412 68 L 412 292 L 46 292 Z"
      fill="#0057ff"
      fillOpacity="0.07"
    />

    {/* Geometric circle / sector motif */}
    <circle cx="152" cy="146" r="56" fill="#ffffff" fillOpacity="0.72" stroke="#0057ff" strokeWidth="2.5" />
    <path
      d="M 152 146 L 152 90 A 56 56 0 0 1 200 174 Z"
      fill="#0ea5e9"
      fillOpacity="0.22"
      stroke="#0284c7"
      strokeWidth="1.5"
    />
    <line x1="152" y1="90" x2="152" y2="202" stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
    <line x1="96" y1="146" x2="208" y2="146" stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
    <circle cx="152" cy="146" r="4" fill="#0f172a" />

    {/* Axes */}
    <line x1="46" y1="292" x2="418" y2="292" stroke="#0f172a" strokeWidth="2" />
    <line x1="46" y1="292" x2="46" y2="52" stroke="#0f172a" strokeWidth="2" />

    {/* Anchor points along curve */}
    {[
      { x: 136, y: 266, c: '#0057ff' },
      { x: 224, y: 176, c: '#0284c7' },
      { x: 326, y: 88, c: '#f59e0b' },
    ].map((pt, i) => (
      <g key={i}>
        <circle cx={pt.x} cy={pt.y} r="7" fill={pt.c} stroke="#ffffff" strokeWidth="2.5" />
      </g>
    ))}

    {/* Crisp data card inside artwork */}
    <rect x="252" y="198" width="160" height="76" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
    <text x="268" y="220" fontSize="11" fontWeight="600" fill="#64748b" fontFamily="Plus Jakarta Sans, sans-serif">
      Model Skor IRT 2PL
    </text>
    <text x="268" y="250" fontSize="24" fontWeight="800" fill="#0057ff" fontFamily="IBM Plex Mono, monospace">
      200 – 800
    </text>
    <text x="268" y="264" fontSize="10" fontWeight="500" fill="#475569" fontFamily="Plus Jakarta Sans, sans-serif">
      5 stimulus · 20 butir soal
    </text>

    {/* Clean formula annotation */}
    <rect x="220" y="38" width="198" height="34" rx="10" fill="#0f172a" />
    <text x="319" y="59" textAnchor="middle" fontSize="11" fontWeight="600" fill="#ffffff" fontFamily="IBM Plex Mono, monospace">
      P(θ) = 1 / (1 + e^-a(θ-b))
    </text>

    {/* Axis labels */}
    <text x="416" y="312" textAnchor="end" fontSize="10.5" fontWeight="700" fill="#334155" fontFamily="Plus Jakarta Sans, sans-serif">
      Kemampuan (θ)
    </text>
    <text x="58" y="56" fontSize="10.5" fontWeight="700" fill="#334155" fontFamily="Plus Jakarta Sans, sans-serif">
      Peluang benar
    </text>
  </svg>
);

export const CoverScreen: React.FC<CoverScreenProps> = ({
  hasProgress,
  practiceAnsweredCount,
  tryoutAnsweredCount,
  tryoutSubmitted,
  isFullscreen,
  onStartPractice,
  onStartTryOut,
  onViewResults,
  onToggleFullscreen,
  onRequestReset,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Slide-unique motivational header bar */}
      <div className="bg-gradient-to-r from-[#0045d8] via-[#0057ff] to-[#0ea5e9] text-white px-4 py-2 text-center">
        <p className="text-xs sm:text-[13px] font-medium tracking-tight max-w-4xl mx-auto">
          {COVER_QUOTES.header}
        </p>
      </div>

      {/* Clean 3-zone top bar */}
      <header className="border-b border-slate-200/80 bg-white/95 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <span className="font-display text-base sm:text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            Mister Jonas 2
          </span>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#ringkasan-paket" className="hover:text-blue-600 transition-colors whitespace-nowrap shrink-0">
              Struktur Soal
            </a>
            <a href="#fitur-unggulan" className="hover:text-blue-600 transition-colors whitespace-nowrap shrink-0">
              Fitur Utama
            </a>
            {hasProgress && (
              <button
                type="button"
                onClick={onRequestReset}
                className="inline-flex items-center gap-1.5 text-rose-600 hover:text-rose-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Progres</span>
              </button>
            )}
          </nav>

          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Keluar layar penuh' : 'Aktifkan layar penuh'}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
            <span className="hidden sm:inline">
              {isFullscreen ? 'Keluar Fullscreen' : 'Fullscreen'}
            </span>
          </button>
        </div>
      </header>

      {/* Main Hero */}
      <main className="flex-1 math-grid-surface">
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm font-semibold text-blue-600 tracking-wide">
                Simulasi Computer-Based Test · SNBT 2027
              </p>

              <h1
                className="mt-3 font-display font-extrabold tracking-tight text-slate-900 leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.2rem, 4.4vw, 3.65rem)',
                  textWrap: 'balance',
                }}
              >
                Penalaran Matematika{' '}
                <span className="text-[#0057ff]">Gacor</span> Mister Jonas 2
              </h1>

              <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-slate-600 max-w-xl">
                Latihan dan try out terstruktur berbasis 5 kelompok stimulus asli
                dengan soal modifikasi baru yang telah divalidasi matematis,
                dilengkapi pembahasan formal, trik kilat, narator audio
                multibahasa, dan estimasi skor IRT 200–800.
              </p>

              {/* Primary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onStartPractice}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#0057ff] hover:bg-[#0044cc] text-white font-display font-bold text-sm sm:text-[15px] shadow-lg shadow-blue-600/20 transition-all cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>MULAI LATIHAN</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onStartTryOut}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-white hover:bg-amber-50 text-slate-900 border-2 border-[#0f172a] hover:border-amber-500 font-display font-bold text-sm sm:text-[15px] transition-all cursor-pointer whitespace-nowrap"
                >
                  <Timer className="w-4 h-4 text-amber-500" />
                  <span>MULAI TRY OUT</span>
                </button>

                {tryoutSubmitted && (
                  <button
                    type="button"
                    onClick={onViewResults}
                    className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl text-sm font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Lihat Hasil Terakhir
                  </button>
                )}
              </div>

              {hasProgress && (
                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600">
                  <span>
                    Progres tersimpan otomatis: Latihan{' '}
                    <strong className="font-mono-num text-slate-900">
                      {practiceAnsweredCount}/{TOTAL_QUESTIONS}
                    </strong>{' '}
                    · Try Out{' '}
                    <strong className="font-mono-num text-slate-900">
                      {tryoutAnsweredCount}/{TOTAL_QUESTIONS}
                    </strong>
                  </span>
                  <button
                    type="button"
                    onClick={onRequestReset}
                    className="md:hidden inline-flex items-center gap-1 font-semibold text-rose-600 underline underline-offset-2 cursor-pointer"
                  >
                    Reset Progres
                  </button>
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <HeroGeometryIllustration />
            </div>
          </div>

          {/* 4-column spec strip below hero split */}
          <div
            id="ringkasan-paket"
            className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-slate-200/90 pt-8"
          >
            <div>
              <div className="text-xs font-medium text-slate-500">Jumlah Butir</div>
              <div className="mt-1 font-mono-num text-2xl font-bold text-slate-900">
                {TOTAL_QUESTIONS} Soal
              </div>
              <div className="mt-0.5 text-xs text-slate-500">Urutan utuh 1–20</div>
            </div>
            <div>
              <div className="text-xs font-medium text-slate-500">Kelompok Stimulus</div>
              <div className="mt-1 font-mono-num text-2xl font-bold text-slate-900">
                {STIMULUS_GROUPS.length} Teks
              </div>
              <div className="mt-0.5 text-xs text-slate-500">Teks, diagram, peta & tabel</div>
            </div>
            <div>
              <div className="text-xs font-medium text-slate-500">Waktu Try Out</div>
              <div className="mt-1 font-mono-num text-2xl font-bold text-slate-900">
                42,5 Menit
              </div>
              <div className="mt-0.5 text-xs text-slate-500">Auto-kumpul saat habis</div>
            </div>
            <div>
              <div className="text-xs font-medium text-slate-500">Skor Simulasi IRT</div>
              <div className="mt-1 font-mono-num text-2xl font-bold text-[#0057ff]">
                200 – 800
              </div>
              <div className="mt-0.5 text-xs text-slate-500">Model logistik 2PL (EAP)</div>
            </div>
          </div>
        </section>

        {/* Concise stimulus map */}
        <section id="fitur-unggulan" className="bg-white border-t border-slate-200/80 py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Peta Kelompok Stimulus
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
              Setiap stimulus ditampilkan bersama seluruh soal terkait dalam satu
              layar utuh sehingga konteks bacaan, diagram, peta, dan tabel tidak
              terputus.
            </p>

            <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {STIMULUS_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs font-semibold text-[#0057ff]">
                      {group.code} · Soal {group.questionIds[0]}–{group.questionIds[group.questionIds.length - 1]}
                    </div>
                    <h3 className="mt-1.5 font-display text-sm font-bold text-slate-900 leading-snug">
                      {group.title}
                    </h3>
                  </div>
                  <div className="mt-3 text-[11px] font-medium text-slate-500">
                    {group.stimulusType}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Slide-unique motivational footer */}
      <footer className="border-t border-slate-200 bg-slate-900 text-slate-200 px-4 py-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="text-xs sm:text-[13px] font-medium text-slate-100">
            {COVER_QUOTES.footer}
          </p>
          <p className="text-[11px] text-slate-400 whitespace-nowrap shrink-0">
            SNBT 2027 · Estimasi latihan lokal
          </p>
        </div>
      </footer>
    </div>
  );
};
