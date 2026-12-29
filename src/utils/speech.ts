/**
 * Converts LaTeX / mathematical notation inside Indonesian text into natural
 * spoken Indonesian (or English when lang='en') for Web Speech API synthesis.
 */
export function sanitizeMathForSpeech(
  rawText: string,
  lang: 'id' | 'en' = 'id',
): string {
  const isEn = lang === 'en';
  let text = rawText;

  // Strip display/inline dollar wrappers first so expressions parse cleanly
  text = text.replace(/\$\$([\s\S]*?)\$\$/g, ' $1 ');
  text = text.replace(/\$([^$]+)\$/g, ' $1 ');

  // Strip LaTeX formatting wrappers
  text = text.replace(/\\text\{([^}]*)\}/g, '$1');
  text = text.replace(/\\mathrm\{([^}]*)\}/g, '$1');
  text = text.replace(/\\mathbf\{([^}]*)\}/g, '$1');
  text = text.replace(/\\triangle\s*/g, isEn ? 'triangle ' : 'segitiga ');
  text = text.replace(/\\angle\s*/g, isEn ? 'angle ' : 'sudut ');

  // Fractions: \frac{a}{b}
  for (let i = 0; i < 3; i++) {
    text = text.replace(
      /\\frac\{([^{}]*)\}\{([^{}]*)\}/g,
      isEn ? '$1 over $2' : '$1 per $2',
    );
  }

  // Square roots: \sqrt{x}
  text = text.replace(
    /\\sqrt\{([^{}]*)\}/g,
    isEn ? 'square root of $1' : 'akar $1',
  );
  text = text.replace(/\\sqrt([0-9a-zA-Z]+)/g, isEn ? 'square root of $1' : 'akar $1');

  // Ceiling & Floor
  text = text.replace(
    /\\lceil\s*([^\\]*?)\s*\\rceil/g,
    isEn ? 'ceiling of $1' : 'pembulatan ke atas dari $1',
  );
  text = text.replace(
    /\\lfloor\s*([^\\]*?)\s*\\rfloor/g,
    isEn ? 'floor of $1' : 'pembulatan ke bawah dari $1',
  );

  // Common LaTeX symbols
  text = text.replace(/\\pi/g, isEn ? ' pi ' : ' pi ');
  text = text.replace(/\\times|\\cdot/g, isEn ? ' times ' : ' kali ');
  text = text.replace(/\\div/g, isEn ? ' divided by ' : ' dibagi ');
  text = text.replace(/\\approx/g, isEn ? ' approximately ' : ' kira-kira ');
  text = text.replace(/\\neq/g, isEn ? ' is not equal to ' : ' tidak sama dengan ');
  text = text.replace(/\\leq/g, isEn ? ' less than or equal to ' : ' kurang dari atau sama dengan ');
  text = text.replace(/\\geq/g, isEn ? ' greater than or equal to ' : ' lebih dari atau sama dengan ');
  text = text.replace(/\\implies|\\Rightarrow/g, isEn ? ', therefore ' : ', sehingga ');
  text = text.replace(/\\rightarrow|\\to/g, isEn ? ' to ' : ' ke ');
  text = text.replace(/\\circ/g, isEn ? ' degrees' : ' derajat');
  text = text.replace(/\\gcd/g, isEn ? 'GCD' : 'FPB');
  text = text.replace(/\\left|\\right/g, '');
  text = text.replace(/\\,/g, ' ');
  text = text.replace(/\\;/g, ' ');
  text = text.replace(/\\quad/g, ', ');

  // Indonesian decimal comma inside braces: 1{,}6 -> 1 koma 6
  text = text.replace(/(\d)\{,\}(\d)/g, isEn ? '$1 point $2' : '$1 koma $2');
  text = text.replace(/(\d),(\d{1,2})\b/g, isEn ? '$1 point $2' : '$1 koma $2');

  // Exponents & units
  text = text.replace(/m\^2/g, isEn ? 'square meters' : 'meter persegi');
  text = text.replace(/cm\^2/g, isEn ? 'square centimeters' : 'sentimeter persegi');
  text = text.replace(/km\^2/g, isEn ? 'square kilometers' : 'kilometer persegi');
  text = text.replace(/\^2\b/g, isEn ? ' squared' : ' kuadrat');
  text = text.replace(/\^3\b/g, isEn ? ' cubed' : ' pangkat tiga');
  text = text.replace(/\^\{([^}]*)\}/g, isEn ? ' to the power of $1' : ' pangkat $1');

  // Subscripts like R_1, P_baru
  text = text.replace(/([A-Za-z])_\{([^}]*)\}/g, '$1 $2');
  text = text.replace(/([A-Za-z])_(\d+)/g, '$1 $2');

  // Prime notation P', Q'
  text = text.replace(/([A-Z])'/g, isEn ? '$1 prime' : '$1 aksen');

  // Currency: Rp20.928.000,00 -> 20928000 rupiah (clean digit pronunciation)
  text = text.replace(
    /Rp\s?([\d.]+)(?:,00)?/g,
    (_, num: string) =>
      isEn
        ? `${num.replace(/\./g, '')} rupiah`
        : `${num.replace(/\./g, '')} rupiah`,
  );

  // Clean remaining arithmetic operators with breathing pauses
  text = text.replace(/\s*=\s*/g, isEn ? ' equals ' : ' sama dengan ');
  text = text.replace(/\s*\+\s*/g, isEn ? ' plus ' : ' ditambah ');
  text = text.replace(/\s*-\s*/g, isEn ? ' minus ' : ' dikurang ');
  text = text.replace(/\s*:\s*(?=\d)/g, isEn ? ' to ' : ' banding ');

  // Strip stray braces, slashes, multiple spaces
  text = text.replace(/[{}]/g, '');
  text = text.replace(/\\/g, '');
  text = text.replace(/\s{2,}/g, ' ').trim();

  return text;
}

export interface SpeechSegment {
  text: string;
  lang: 'id-ID' | 'en-US';
}

const ENGLISH_PHRASES = [
  'Try Out',
  'Currency Exchange',
  'Multiple Choice',
  'Item Response Theory',
  'Full Screen',
  'Computer-Based Test',
  'Play',
  'Pause',
  'Stop',
  'Reset',
];

/**
 * Splits text into Indonesian and English speech segments so embedded English
 * phrases are pronounced using an English voice and Indonesian prose with an
 * Indonesian voice.
 */
export function segmentMultilingualText(
  rawText: string,
  primaryLang: 'id' | 'en' = 'id',
): SpeechSegment[] {
  const sanitized = sanitizeMathForSpeech(rawText, primaryLang);
  if (!sanitized) return [];

  if (primaryLang === 'en') {
    return [{ text: sanitized, lang: 'en-US' }];
  }

  const escaped = ENGLISH_PHRASES.map((p) =>
    p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
  );
  const regex = new RegExp(`\\b(${escaped.join('|')})\\b`, 'gi');

  const segments: SpeechSegment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(sanitized)) !== null) {
    if (match.index > lastIndex) {
      const before = sanitized.slice(lastIndex, match.index).trim();
      if (before) segments.push({ text: before, lang: 'id-ID' });
    }
    segments.push({ text: match[0], lang: 'en-US' });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < sanitized.length) {
    const tail = sanitized.slice(lastIndex).trim();
    if (tail) segments.push({ text: tail, lang: 'id-ID' });
  }

  return segments.length > 0 ? segments : [{ text: sanitized, lang: 'id-ID' }];
}

export function pickVoiceForLang(
  voices: SpeechSynthesisVoice[],
  lang: 'id-ID' | 'en-US',
): SpeechSynthesisVoice | undefined {
  const prefix = lang.slice(0, 2).toLowerCase();
  const exact = voices.find(
    (v) => v.lang.toLowerCase() === lang.toLowerCase(),
  );
  if (exact) return exact;
  return voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
}

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    'SpeechSynthesisUtterance' in window
  );
}

/**
 * Simple singleton narrator controller built on Web Speech API.
 * Never auto-plays; always triggered by explicit user click.
 */
class SpeechNarratorController {
  private activeId: string | null = null;
  private isPaused = false;
  private queue: SpeechSegment[] = [];
  private rate = 1;
  private onStateChange: ((id: string | null, status: 'idle' | 'playing' | 'paused') => void) | null = null;

  setListener(
    fn: (id: string | null, status: 'idle' | 'playing' | 'paused') => void,
  ) {
    this.onStateChange = fn;
  }

  private emit(id: string | null, status: 'idle' | 'playing' | 'paused') {
    if (this.onStateChange) this.onStateChange(id, status);
  }

  play(
    id: string,
    text: string,
    options?: { lang?: 'id' | 'en'; rate?: number },
  ) {
    if (!isSpeechSupported()) return;

    if (this.activeId === id && this.isPaused) {
      window.speechSynthesis.resume();
      this.isPaused = false;
      this.emit(id, 'playing');
      return;
    }

    this.stop();
    this.activeId = id;
    this.isPaused = false;
    this.rate = options?.rate ?? 1;
    this.queue = segmentMultilingualText(text, options?.lang ?? 'id');

    if (this.queue.length === 0) {
      this.activeId = null;
      this.emit(null, 'idle');
      return;
    }

    this.emit(id, 'playing');
    this.speakNext();
  }

  private speakNext() {
    if (!isSpeechSupported() || !this.activeId) return;
    const segment = this.queue.shift();
    if (!segment) {
      this.activeId = null;
      this.isPaused = false;
      this.emit(null, 'idle');
      return;
    }

    const utterance = new SpeechSynthesisUtterance(segment.text);
    utterance.lang = segment.lang;
    utterance.rate = this.rate;
    utterance.pitch = 1;

    const voices = window.speechSynthesis.getVoices();
    const matched = pickVoiceForLang(voices, segment.lang);
    if (matched) utterance.voice = matched;

    const currentId = this.activeId;
    utterance.onend = () => {
      if (this.activeId === currentId && !this.isPaused) {
        this.speakNext();
      }
    };
    utterance.onerror = () => {
      if (this.activeId === currentId) {
        this.activeId = null;
        this.isPaused = false;
        this.emit(null, 'idle');
      }
    };

    window.speechSynthesis.speak(utterance);
  }

  pause() {
    if (!isSpeechSupported() || !this.activeId) return;
    window.speechSynthesis.pause();
    this.isPaused = true;
    this.emit(this.activeId, 'paused');
  }

  stop() {
    this.queue = [];
    this.isPaused = false;
    const hadActive = this.activeId !== null;
    this.activeId = null;
    if (isSpeechSupported()) {
      window.speechSynthesis.cancel();
    }
    if (hadActive) {
      this.emit(null, 'idle');
    }
  }
}

export const narrator = new SpeechNarratorController();
