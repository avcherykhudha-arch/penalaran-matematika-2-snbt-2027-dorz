import React, { useState } from 'react';
import { Pause, Play, Square, Volume2 } from 'lucide-react';
import { isSpeechSupported } from '../utils/speech';

interface NarratorBarProps {
  id: string;
  label: string;
  text: string;
  activeId: string | null;
  status: 'idle' | 'playing' | 'paused';
  onPlay: (id: string, text: string, opts: { lang: 'id' | 'en'; rate: number }) => void;
  onPause: () => void;
  onStop: () => void;
  compact?: boolean;
}

export const NarratorBar: React.FC<NarratorBarProps> = ({
  id,
  label,
  text,
  activeId,
  status,
  onPlay,
  onPause,
  onStop,
  compact = false,
}) => {
  const [rate, setRate] = useState<number>(1);
  const supported = isSpeechSupported();
  const isCurrent = activeId === id;
  const isPlaying = isCurrent && status === 'playing';
  const isPaused = isCurrent && status === 'paused';

  const cycleRate = () => {
    const next = rate === 1 ? 1.15 : rate === 1.15 ? 0.9 : 1;
    setRate(next);
  };

  if (!supported) {
    return (
      <div className="inline-flex items-center gap-1.5 text-xs text-slate-500">
        <Volume2 className="w-3.5 h-3.5" />
        <span>Narator audio tidak didukung browser ini</span>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-1.5 max-w-full ${
        compact ? '' : 'px-2.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80'
      }`}
      role="group"
      aria-label={`Narator audio ${label}`}
    >
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 pr-1 whitespace-nowrap">
        <Volume2 className="w-3.5 h-3.5 text-blue-600" />
        <span className={compact ? 'hidden sm:inline' : ''}>{label}</span>
      </span>

      <button
        type="button"
        onClick={() => onPlay(id, text, { lang: 'id', rate })}
        disabled={isPlaying}
        aria-label={`Play narator ${label}`}
        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          isPlaying
            ? 'bg-blue-600 text-white'
            : 'bg-white text-slate-700 border border-slate-200 hover:border-blue-400 hover:text-blue-700'
        }`}
      >
        <Play className="w-3 h-3 fill-current" />
        <span>{isPaused ? 'Lanjut' : 'Play'}</span>
      </button>

      <button
        type="button"
        onClick={onPause}
        disabled={!isPlaying}
        aria-label={`Pause narator ${label}`}
        className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
          isPlaying
            ? 'bg-white text-amber-700 border border-amber-300 hover:bg-amber-50 cursor-pointer'
            : 'bg-slate-100 text-slate-400 border border-transparent cursor-not-allowed'
        }`}
      >
        <Pause className="w-3 h-3" />
        <span>Pause</span>
      </button>

      <button
        type="button"
        onClick={onStop}
        disabled={!isCurrent}
        aria-label={`Stop narator ${label}`}
        className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
          isCurrent
            ? 'bg-white text-rose-700 border border-rose-300 hover:bg-rose-50 cursor-pointer'
            : 'bg-slate-100 text-slate-400 border border-transparent cursor-not-allowed'
        }`}
      >
        <Square className="w-2.5 h-2.5 fill-current" />
        <span>Stop</span>
      </button>

      <button
        type="button"
        onClick={cycleRate}
        aria-label={`Kecepatan suara ${rate}x`}
        className="px-2 py-1 rounded-lg text-[11px] font-mono-num font-semibold text-slate-600 hover:text-blue-700 hover:bg-blue-50 transition-colors cursor-pointer whitespace-nowrap"
      >
        {rate.toFixed(rate === 1 ? 0 : 2).replace(/\.00$/, '')}x
      </button>
    </div>
  );
};
