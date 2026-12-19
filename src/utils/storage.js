/**
 * Tiny defensive LocalStorage helpers shared by the whole site.
 *
 * Each game owns its own storage key and normalises its own progress inside
 * that game's folder (`games/<game-id>/progress.js`), so adding or removing a
 * game never touches this file.
 */

export const SOUND_KEY = 'littlelearners.sound.v1';

/** Read a JSON object from LocalStorage; broken or missing values return null. */
export function readStoredJSON(key) {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function writeStoredJSON(key, value) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* Storage can be full or blocked (private mode) — the app keeps working. */
  }
}

export function removeStoredItem(key) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}

export function toCount(value) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? Math.floor(number) : 0;
}

export function clampLevel(value, maxLevel = 5) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 1;
  const max = Number.isFinite(Number(maxLevel)) && Number(maxLevel) >= 1 ? Number(maxLevel) : 5;
  return Math.min(Math.max(Math.round(number), 1), max);
}

export function loadSoundPreference() {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(SOUND_KEY) === 'on';
  } catch {
    return false;
  }
}

export function saveSoundPreference(isOn) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SOUND_KEY, isOn ? 'on' : 'off');
  } catch {
    /* ignore */
  }
}
