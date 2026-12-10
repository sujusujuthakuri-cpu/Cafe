// Real Nepali Voice & Gentle Chime Audio Engine (Gemini TTS + Clean Web Audio Playback)

const NEPALI_DIGITS: Record<string, string> = {
  '0': '०',
  '1': '१',
  '2': '२',
  '3': '३',
  '4': '४',
  '5': '५',
  '6': '६',
  '7': '७',
  '8': '८',
  '9': '९',
};

const NEPALI_WORDS_0_TO_30: Record<number, string> = {
  0: 'शून्य',
  1: 'एक',
  2: 'दुई',
  3: 'तीन',
  4: 'चार',
  5: 'पाँच',
  6: 'छ',
  7: 'सात',
  8: 'आठ',
  9: 'नौ',
  10: 'दश',
  11: 'एघार',
  12: 'बाह्र',
  13: 'तेह्र',
  14: 'चौध',
  15: 'पन्ध्र',
  16: 'सोह्र',
  17: 'सत्र',
  18: 'अठार',
  19: 'उन्नाइस',
  20: 'बीस',
  21: 'एक्काइस',
  22: 'बाइस',
  23: 'तेइस',
  24: 'चौबिस',
  25: 'पच्चिस',
  26: 'छब्बिस',
  27: 'सत्ताइस',
  28: 'अठ्ठाइस',
  29: 'उन्तीस',
  30: 'तीस',
};

export type NepaliVoiceName = 'Kore' | 'Puck' | 'Charon' | 'Zephyr';

export interface NepaliVoicePreset {
  id: NepaliVoiceName;
  apiVoiceName: NepaliVoiceName;
  label: string;
  description: string;
  style: string;
  playbackRate: number;
}

export const NEPALI_VOICE_PRESETS: NepaliVoicePreset[] = [
  {
    id: 'Kore',
    apiVoiceName: 'Kore',
    label: 'Kore (Natural Best)',
    description: 'Clear, natural, warm everyday Nepali hospitality voice',
    style:
      'Clear, natural, warm, polite everyday Kathmandu Nepali hospitality voice, normal balanced speaking tone, effortless fluent pronunciation',
    playbackRate: 1.0,
  },
  {
    id: 'Puck',
    apiVoiceName: 'Puck',
    label: 'Puck (Clear & Friendly)',
    description: 'Friendly, crisp and welcoming Nepali voice',
    style:
      'Friendly, crisp, pleasant normal Kathmandu Nepali café voice, clear natural diction and upbeat hospitality cadence',
    playbackRate: 1.0,
  },
  {
    id: 'Charon',
    apiVoiceName: 'Charon',
    label: 'Charon (Calm Natural)',
    description: 'Calm, steady, natural Nepali announcer voice',
    style:
      'Calm, steady, natural everyday Kathmandu Nepali announcer voice, clear polite tone at normal speaking speed',
    playbackRate: 1.0,
  },
  {
    id: 'Zephyr',
    apiVoiceName: 'Zephyr',
    label: 'Zephyr (Smooth & Polite)',
    description: 'Smooth, gentle, polite Nepali hospitality voice',
    style:
      'Smooth, gentle, polite everyday Kathmandu Nepali hospitality voice, natural warm conversational cadence',
    playbackRate: 1.0,
  },
];

const VOICE_STORAGE_KEY = 'elvora_nepali_voice';

export function getSavedNepaliVoice(): NepaliVoiceName {
  if (typeof window === 'undefined') return 'Kore';
  const saved = window.localStorage.getItem(VOICE_STORAGE_KEY);
  if (saved && NEPALI_VOICE_PRESETS.some((p) => p.id === saved)) {
    return saved as NepaliVoiceName;
  }
  // Reset any removed deep-voice presets (e.g. Fenrir, BassMaster) to normal best default Kore
  if (saved) {
    window.localStorage.setItem(VOICE_STORAGE_KEY, 'Kore');
  }
  return 'Kore';
}

export function setSavedNepaliVoice(voice: NepaliVoiceName): void {
  if (typeof window === 'undefined') return;
  const valid = NEPALI_VOICE_PRESETS.some((p) => p.id === voice) ? voice : 'Kore';
  window.localStorage.setItem(VOICE_STORAGE_KEY, valid);
}

export function toNepaliDigits(input: string | number): string {
  return String(input).replace(/[0-9]/g, (d) => NEPALI_DIGITS[d] || d);
}

export function toNepaliNumberWord(numStr: string | number): string {
  const n = typeof numStr === 'number' ? numStr : parseInt(numStr, 10);
  if (!Number.isNaN(n) && n >= 0 && n <= 30) {
    return NEPALI_WORDS_0_TO_30[n];
  }
  return toNepaliDigits(numStr);
}

export interface TableAnnouncement {
  tableNumber: string | null;
  nepaliDigits: string | null;
  nepaliWord: string | null;
  displayNepali: string;
  spokenNepali: string;
  romanizedText: string;
  tableLabel: string;
}

export interface OrderItemInput {
  name: string;
  quantity?: number;
}

export function extractTableParts(tableName?: string): {
  cleanName: string;
  tableNumber: string | null;
  nepDigits: string | null;
  nepWord: string | null;
} {
  const cleanName = (tableName || 'Walk-In').trim();
  const match =
    cleanName.match(/\btable\s*#?\s*(\d+)/i) || cleanName.match(/(\d+)/);

  if (match && match[1]) {
    return {
      cleanName,
      tableNumber: match[1],
      nepDigits: toNepaliDigits(match[1]),
      nepWord: toNepaliNumberWord(match[1]),
    };
  }
  return {
    cleanName,
    tableNumber: null,
    nepDigits: null,
    nepWord: null,
  };
}

export function buildNepaliOrderAnnouncement(
  tableName?: string,
  status: 'Ready' | 'Completed' = 'Ready'
): TableAnnouncement {
  const { cleanName, tableNumber, nepDigits, nepWord } =
    extractTableParts(tableName);

  const actionNepali = status === 'Completed' ? 'कम्प्लिट भयो' : 'कम्प्लिट भयो';
  const actionRoman = status === 'Completed' ? 'complete vayo' : 'complete vayo';

  if (tableNumber && nepDigits && nepWord) {
    return {
      tableNumber,
      nepaliDigits: nepDigits,
      nepaliWord: nepWord,
      displayNepali: `टेबल नम्बर ${nepDigits} को अर्डर ${actionNepali}`,
      spokenNepali: `टेबल नम्बर ${nepWord} को अर्डर ${actionNepali}।`,
      romanizedText: `Table number ${tableNumber} ko order ${actionRoman}`,
      tableLabel: `Table ${tableNumber}`,
    };
  }

  return {
    tableNumber: null,
    nepaliDigits: null,
    nepaliWord: null,
    displayNepali: `${cleanName} को अर्डर ${actionNepali}`,
    spokenNepali: `${cleanName} को अर्डर ${actionNepali}।`,
    romanizedText: `${cleanName} ko order ${actionRoman}`,
    tableLabel: cleanName,
  };
}

export function buildNepaliOrderPreparingAnnouncement(
  tableName?: string
): TableAnnouncement {
  const { cleanName, tableNumber, nepDigits, nepWord } =
    extractTableParts(tableName);

  if (tableNumber && nepDigits && nepWord) {
    return {
      tableNumber,
      nepaliDigits: nepDigits,
      nepaliWord: nepWord,
      displayNepali: `टेबल नम्बर ${nepDigits} को अर्डर तयार हुँदैछ`,
      spokenNepali: `टेबल नम्बर ${nepWord} को अर्डर तयार हुँदैछ।`,
      romanizedText: `Table number ${tableNumber} ko order tayar hudaichha`,
      tableLabel: `Table ${tableNumber}`,
    };
  }

  return {
    tableNumber: null,
    nepaliDigits: null,
    nepaliWord: null,
    displayNepali: `${cleanName} को अर्डर तयार हुँदैछ`,
    spokenNepali: `${cleanName} को अर्डर तयार हुँदैछ।`,
    romanizedText: `${cleanName} ko order tayar hudaichha`,
    tableLabel: cleanName,
  };
}

export function buildNepaliCustomerOrderAnnouncement(params: {
  tableName?: string;
  customerName?: string;
  items?: OrderItemInput[];
  type?: string;
}): TableAnnouncement {
  const { cleanName, tableNumber, nepDigits, nepWord } = extractTableParts(
    params.tableName
  );
  const items = params.items || [];
  const guest = (params.customerName || '').trim();

  const nepaliItemsDisplay = items
    .map((i) => `${toNepaliDigits(i.quantity || 1)} ${i.name}`)
    .join(', ');
  const nepaliItemsSpoken = items
    .map((i) => `${toNepaliNumberWord(i.quantity || 1)} ${i.name}`)
    .join(', ');
  const romanItems = items
    .map((i) => `${i.quantity || 1} ${i.name}`)
    .join(', ');

  const itemDisplaySuffix = nepaliItemsDisplay
    ? `: ${nepaliItemsDisplay}`
    : '';
  const itemSpokenSuffix = nepaliItemsSpoken ? `। ${nepaliItemsSpoken}।` : '।';
  const itemRomanSuffix = romanItems ? `: ${romanItems}` : '';

  if (tableNumber && nepDigits && nepWord) {
    return {
      tableNumber,
      nepaliDigits: nepDigits,
      nepaliWord: nepWord,
      displayNepali: `टेबल नम्बर ${nepDigits} को नयाँ अर्डर${itemDisplaySuffix}`,
      spokenNepali: `टेबल नम्बर ${nepWord} बाट ग्राहकले अर्डर गर्नुभयो${itemSpokenSuffix}`,
      romanizedText: `Table number ${tableNumber} bata customer le order garyo${itemRomanSuffix}`,
      tableLabel: `Table ${tableNumber}`,
    };
  }

  const sourceLabel =
    guest && guest.toLowerCase() !== 'valued guest'
      ? guest
      : cleanName || params.type || 'Walk-In';

  return {
    tableNumber: null,
    nepaliDigits: null,
    nepaliWord: null,
    displayNepali: `${sourceLabel} को नयाँ अर्डर${itemDisplaySuffix}`,
    spokenNepali: `${sourceLabel} बाट ग्राहकले अर्डर गर्नुभयो${itemSpokenSuffix}`,
    romanizedText: `${sourceLabel} bata customer le order garyo${itemRomanSuffix}`,
    tableLabel: cleanName,
  };
}

let sharedAudioCtx: AudioContext | null = null;
let activeAudioEl: HTMLAudioElement | null = null;
let activeAudioSource: AudioBufferSourceNode | null = null;
let latestSpeechNonce = 0;
const clientTtsAudioCache = new Map<string, string>();

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playToneSequence(
  notes: Array<{
    freq: number;
    start: number;
    duration: number;
    gain: number;
  }>
): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    notes.forEach(({ freq, start, duration, gain }) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + start);

      gainNode.gain.setValueAtTime(0.001, now + start);
      gainNode.gain.exponentialRampToValueAtTime(gain, now + start + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + start + duration);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(now + start);
      osc.stop(now + start + duration + 0.05);
    });
  } catch {
    // Ignore audio context restrictions if blocked by browser policy
  }
}

export function playKitchenBellChime(): void {
  // Pleasant clean cafe service bell chime (C5 -> E5 -> G5)
  playToneSequence([
    { freq: 523.25, start: 0, duration: 0.35, gain: 0.16 },
    { freq: 659.25, start: 0.14, duration: 0.4, gain: 0.18 },
    { freq: 783.99, start: 0.28, duration: 0.55, gain: 0.18 },
  ]);
}

export function playNewOrderTaskChime(): void {
  // Pleasant incoming order chime (E5 -> G5 -> A5)
  playToneSequence([
    { freq: 659.25, start: 0, duration: 0.26, gain: 0.14 },
    { freq: 783.99, start: 0.13, duration: 0.28, gain: 0.16 },
    { freq: 880.0, start: 0.26, duration: 0.42, gain: 0.16 },
  ]);
}

export function playPreparingChime(): void {
  // Soft clean confirmation chime (D5 -> G5)
  playToneSequence([
    { freq: 587.33, start: 0, duration: 0.22, gain: 0.12 },
    { freq: 783.99, start: 0.12, duration: 0.32, gain: 0.14 },
  ]);
}

export function stopActiveNepaliAudio(): void {
  if (activeAudioSource) {
    try {
      activeAudioSource.stop();
      activeAudioSource.disconnect();
    } catch {
      // Ignore already-stopped AudioBufferSourceNode
    }
    activeAudioSource = null;
  }
  if (activeAudioEl) {
    try {
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
    } catch {
      // Ignore audio pause errors
    }
    activeAudioEl = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore synthesis cancel errors
    }
  }
}

export interface BrowserVoiceCandidate {
  name: string;
  lang: string;
  localService?: boolean;
}

export function pickNaturalNepaliFallbackVoice<T extends BrowserVoiceCandidate>(
  voices: T[]
): { voice: T | null; useNepaliScript: boolean } {
  if (!voices.length) return { voice: null, useNepaliScript: false };

  const nepaliVoice = voices.find((v) =>
    (v.lang || '').toLowerCase().startsWith('ne')
  );
  if (nepaliVoice) return { voice: nepaliVoice, useNepaliScript: true };

  const hindiVoice = voices.find((v) =>
    (v.lang || '').toLowerCase().startsWith('hi')
  );
  if (hindiVoice) return { voice: hindiVoice, useNepaliScript: true };

  const southAsianEnglish = voices.find((v) => {
    const lang = (v.lang || '').toLowerCase();
    return lang === 'en-in' || lang === 'en-np';
  });
  if (southAsianEnglish) {
    return { voice: southAsianEnglish, useNepaliScript: false };
  }

  const englishVoice = voices.find((v) =>
    (v.lang || '').toLowerCase().startsWith('en')
  );
  return { voice: englishVoice || voices[0], useNepaliScript: false };
}

function speakWithNaturalBrowserFallback(announcement: TableAnnouncement): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    const synth = window.speechSynthesis;
    synth.cancel();

    const voices = synth.getVoices();
    const { voice, useNepaliScript } = pickNaturalNepaliFallbackVoice(voices);

    const utterance = new SpeechSynthesisUtterance();
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
      utterance.text = useNepaliScript
        ? announcement.spokenNepali
        : announcement.romanizedText;
    } else {
      utterance.lang = 'en-US';
      utterance.text = announcement.romanizedText;
    }

    // Normal, natural pitch and clear speaking speed
    utterance.pitch = 1.0;
    utterance.rate = 0.98;
    utterance.volume = 1;
    synth.speak(utterance);
  } catch {
    // Ignore speech synthesis errors in restricted environments
  }
}

function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binary = window.atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

async function playWavThroughCleanAudioContext(
  base64Audio: string,
  preset: NepaliVoicePreset,
  nonce: number
): Promise<boolean> {
  const ctx = getAudioContext();
  if (!ctx) return false;
  try {
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    const arrayBuffer = base64ToArrayBuffer(base64Audio);
    const decoded = await ctx.decodeAudioData(arrayBuffer.slice(0));
    if (nonce !== latestSpeechNonce) return true;

    stopActiveNepaliAudio();

    const source = ctx.createBufferSource();
    source.buffer = decoded;
    source.playbackRate.value = preset.playbackRate;

    const gainNode = ctx.createGain();
    gainNode.gain.value = 1.0;

    source.connect(gainNode);
    gainNode.connect(ctx.destination);

    activeAudioSource = source;
    source.onended = () => {
      if (activeAudioSource === source) {
        activeAudioSource = null;
      }
    };
    source.start(0);
    return true;
  } catch {
    return false;
  }
}

async function fetchAndPlayGeminiNepaliVoice(
  announcement: TableAnnouncement,
  voiceName: NepaliVoiceName,
  nonce: number
): Promise<void> {
  if (typeof window === 'undefined') return;
  const preset =
    NEPALI_VOICE_PRESETS.find((p) => p.id === voiceName) ||
    NEPALI_VOICE_PRESETS[0];
  const cacheKey = `${preset.id}::${announcement.spokenNepali}`;

  let payloadEntry = clientTtsAudioCache.get(cacheKey);
  if (!payloadEntry) {
    const res = await fetch('/api/tts/nepali', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: announcement.spokenNepali,
        voiceName: preset.apiVoiceName,
        style: preset.style,
      }),
    });

    if (!res.ok) {
      throw new Error(`TTS HTTP ${res.status}`);
    }

    const payload = await res.json();
    if (!payload?.audioBase64) {
      throw new Error('Missing audio payload');
    }

    const mimeType = payload.mimeType || 'audio/wav';
    payloadEntry = JSON.stringify({
      audioBase64: payload.audioBase64,
      mimeType,
    });

    if (clientTtsAudioCache.size >= 80) {
      const oldest = clientTtsAudioCache.keys().next().value;
      if (oldest) clientTtsAudioCache.delete(oldest);
    }
    clientTtsAudioCache.set(cacheKey, payloadEntry);
  }

  // Abort playback if a newer announcement superseded this one while fetching
  if (nonce !== latestSpeechNonce) return;

  const { audioBase64, mimeType } = JSON.parse(payloadEntry) as {
    audioBase64: string;
    mimeType: string;
  };

  // Play cleanly through already-unlocked AudioContext without modifying pitch or bass
  const playedViaCtx = await playWavThroughCleanAudioContext(
    audioBase64,
    preset,
    nonce
  );
  if (playedViaCtx || nonce !== latestSpeechNonce) return;

  stopActiveNepaliAudio();
  const audio = new Audio(`data:${mimeType};base64,${audioBase64}`);
  audio.volume = 1;
  activeAudioEl = audio;
  await audio.play();
}

export function speakNepaliAnnouncement(
  announcement: TableAnnouncement,
  delayMs = 380,
  voiceName?: NepaliVoiceName
): void {
  if (typeof window === 'undefined') return;

  // Warm up / resume AudioContext synchronously inside user event before any async delay
  getAudioContext();

  const chosenVoice = voiceName || getSavedNepaliVoice();
  const nonce = ++latestSpeechNonce;
  stopActiveNepaliAudio();

  const triggerSpeak = () => {
    if (nonce !== latestSpeechNonce) return;
    fetchAndPlayGeminiNepaliVoice(announcement, chosenVoice, nonce).catch(
      () => {
        if (nonce !== latestSpeechNonce) return;
        speakWithNaturalBrowserFallback(announcement);
      }
    );
  };

  if (delayMs > 0) {
    setTimeout(triggerSpeak, delayMs);
  } else {
    triggerSpeak();
  }
}

export function announceOrderReadyInNepali(
  tableName?: string,
  status: 'Ready' | 'Completed' = 'Ready',
  options?: { soundEnabled?: boolean; voiceName?: NepaliVoiceName }
): TableAnnouncement {
  const announcement = buildNepaliOrderAnnouncement(tableName, status);
  if (options?.soundEnabled !== false) {
    playKitchenBellChime();
    speakNepaliAnnouncement(announcement, 450, options?.voiceName);
  }
  return announcement;
}

export function announceOrderPreparingInNepali(
  tableName?: string,
  options?: { soundEnabled?: boolean; voiceName?: NepaliVoiceName }
): TableAnnouncement {
  const announcement = buildNepaliOrderPreparingAnnouncement(tableName);
  if (options?.soundEnabled !== false) {
    playPreparingChime();
    speakNepaliAnnouncement(announcement, 380, options?.voiceName);
  }
  return announcement;
}

export function announceCustomerOrderInNepali(
  params: {
    tableName?: string;
    customerName?: string;
    items?: OrderItemInput[];
    type?: string;
  },
  options?: { soundEnabled?: boolean; voiceName?: NepaliVoiceName }
): TableAnnouncement {
  const announcement = buildNepaliCustomerOrderAnnouncement(params);
  if (options?.soundEnabled !== false) {
    playNewOrderTaskChime();
    speakNepaliAnnouncement(announcement, 460, options?.voiceName);
  }
  return announcement;
}
