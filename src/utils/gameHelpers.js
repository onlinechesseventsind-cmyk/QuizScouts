/** Small, reusable helpers shared by the platform and the games. */

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/** Fisher–Yates shuffle — returns a new array, never mutates the input. */
export function shuffle(list) {
  const items = [...list];
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

export function sample(list, count) {
  return shuffle(list).slice(0, Math.max(0, count));
}

export function randomOf(list) {
  if (!list.length) return null;
  return list[Math.floor(Math.random() * list.length)];
}

export function pluralize(count, singular, plural = `${singular}s`) {
  return count === 1 ? singular : plural;
}

export function percent(value, total) {
  if (!total) return 0;
  return clamp(Math.round((value / total) * 100), 0, 100);
}

export function dateKey(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

/** Whole days between two YYYY-MM-DD keys (b - a). */
export function daysBetween(a, b) {
  if (!a || !b) return null;
  const first = new Date(`${a}T00:00:00`);
  const second = new Date(`${b}T00:00:00`);
  if (Number.isNaN(first.getTime()) || Number.isNaN(second.getTime())) return null;
  return Math.round((second - first) / 86400000);
}

export function formatShortDate(isoDate) {
  if (!isoDate) return '';
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}

/** Stars for one word: 3 for a clean run, fewer for mistakes or hints. */
export function starsForWord(mistakes, hints) {
  let stars = 3;
  if (mistakes > 0) stars -= 1;
  if (mistakes > 2) stars -= 1;
  if (hints > 0) stars -= 1;
  return clamp(stars, 1, 3);
}

export function coinsForWord(stars) {
  return stars === 3 ? 10 : 5;
}

/**
 * Horizontal position (0–100%) of Hanuman along the stone bridge.
 * The bridge uses N equal columns (one per letter), so the centre of
 * column i is (i + 0.5) / N. After k letters Hanuman stands on stone
 * k - 1; before the first letter he waits on the bank, and once the
 * whole word is spelled he hops to the far bank by the flag.
 */
export function bridgePosition(progress, wordLength) {
  if (!wordLength) return 4;
  if (progress <= 0) return 4;
  if (progress >= wordLength) return 96;
  return clamp(((progress - 0.5) / wordLength) * 100, 4, 96);
}

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Say a word (or short phrase) out loud with the Web Speech API.
 * Deliberately clear and natural: a calm, moderate pace — not rushed and not
 * draggy — with an English voice when the browser offers one.
 * `interrupt` defaults to true (Hanuman's behaviour); pass false to queue a
 * phrase after the current one.
 */
export function speakText(text, { interrupt = true, rate = 0.95, pitch = 1, volume = 1 } = {}) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  if (typeof window.SpeechSynthesisUtterance !== 'function') return false;
  try {
    const synth = window.speechSynthesis;
    if (interrupt) synth.cancel();

    // Speak whole words in lowercase. Many voices (for example Google US
    // English) read short ALL-CAPS words like "CAT" or "DOG" letter by letter
    // ("C, A, T") instead of saying the whole word. Lowercase keeps every word
    // whole and natural — for example "cat" instead of "a, b, c".
    // A single letter is kept uppercase because voices read a lone letter as
    // its name ("T" → "tee"), which is exactly what a letter stone should say.
    const raw = String(text ?? '').trim();
    if (!raw) return false;
    const phrase = raw.length === 1 ? raw.toUpperCase() : raw.toLowerCase();

    const utterance = new window.SpeechSynthesisUtterance(phrase);
    utterance.lang = 'en-US';
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = volume;

    const voices = typeof synth.getVoices === 'function' ? synth.getVoices() : [];
    const english = voices.filter((voice) => /^en([-_]|$)/i.test(voice.lang || ''));
    const voice =
      english.find((item) => /^en[-_]IN/i.test(item.lang) && /google|natural|female/i.test(item.name)) ||
      english.find((item) => /google|natural/i.test(item.name)) ||
      english.find((item) => item.localService) ||
      english[0];
    if (voice) utterance.voice = voice;

    synth.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

/** Stop any voice narration that is currently speaking or queued. */
export function cancelSpeech() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    const synth = window.speechSynthesis;
    if (synth && typeof synth.cancel === 'function') synth.cancel();
  } catch {
    /* Speech is a nice-to-have — never let it break a game. */
  }
}

const NUMBER_ONES = [
  'zero',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
  'thirteen',
  'fourteen',
  'fifteen',
  'sixteen',
  'seventeen',
  'eighteen',
  'nineteen',
];
const NUMBER_TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

/**
 * Turn a whole number (0–999) into friendly lowercase words for read-aloud
 * callouts: 3 → "three", 21 → "twenty-one", 45 → "forty-five".
 */
export function numberToWords(value) {
  const number = Math.max(0, Math.floor(Number(value) || 0));
  if (number < 20) return NUMBER_ONES[number];
  if (number < 100) {
    const tens = Math.floor(number / 10);
    const ones = number % 10;
    return ones ? `${NUMBER_TENS[tens]}-${NUMBER_ONES[ones]}` : NUMBER_TENS[tens];
  }
  if (number < 1000) {
    const hundreds = Math.floor(number / 100);
    const rest = number % 100;
    return rest ? `${NUMBER_ONES[hundreds]} hundred ${numberToWords(rest)}` : `${NUMBER_ONES[hundreds]} hundred`;
  }
  return String(number);
}

/** Join phrases for shared page copy: [a, b] → "a and b"; [a, b, c] → "a, b and c". */
export function joinWithAnd(items = []) {
  const clean = items.filter(Boolean);
  if (clean.length <= 1) return clean[0] ?? '';
  if (clean.length === 2) return `${clean[0]} and ${clean[1]}`;
  return `${clean.slice(0, -1).join(', ')} and ${clean[clean.length - 1]}`;
}

/**
 * Join phrases with "or". Two items keep the platform's original ", or "
 * wording (used in existing copy); three or more become a natural list.
 */
export function joinWithOr(items = [], { commaBeforeOr = true, oxford = true } = {}) {
  const clean = items.filter(Boolean);
  if (clean.length <= 1) return clean[0] ?? '';
  if (clean.length === 2) {
    return commaBeforeOr ? `${clean[0]}, or ${clean[1]}` : `${clean[0]} or ${clean[1]}`;
  }
  const head = clean.slice(0, -1).join(', ');
  return `${head}${oxford ? ',' : ''} or ${clean[clean.length - 1]}`;
}
