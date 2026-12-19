import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { loadSoundPreference, saveSoundPreference } from '../utils/storage';

/**
 * Tiny sound engine built on the Web Audio API.
 * No audio files to download: every effect is a few soft, friendly notes.
 * Sound starts OFF (or wherever the child left it) and is controlled by one
 * master toggle in the header and in the game top bar.
 */

const SoundContext = createContext(null);

let audioContext = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return null;
  try {
    if (!audioContext) audioContext = new Ctor();
    if (audioContext.state === 'suspended') audioContext.resume();
    return audioContext;
  } catch {
    return null;
  }
}

function tone(ctx, { freq, to, start = 0, duration = 0.15, type = 'sine', gain = 0.05 }) {
  const begin = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, begin);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, begin + duration);

  amp.gain.setValueAtTime(0.0001, begin);
  amp.gain.exponentialRampToValueAtTime(gain, begin + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, begin + duration);

  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(begin);
  osc.stop(begin + duration + 0.03);
}

function whoosh(ctx, { start = 0, duration = 0.32, gain = 0.06, frequency = 1100, type = 'lowpass' }) {
  const begin = ctx.currentTime + start;
  const frames = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, frames, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < frames; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / frames);
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = type;
  filter.frequency.setValueAtTime(frequency, begin);

  const amp = ctx.createGain();
  amp.gain.setValueAtTime(gain, begin);
  amp.gain.exponentialRampToValueAtTime(0.0001, begin + duration);

  source.connect(filter);
  filter.connect(amp);
  amp.connect(ctx.destination);
  source.start(begin);
}

const SFX = {
  click: (ctx) => tone(ctx, { freq: 540, to: 620, duration: 0.07, type: 'triangle', gain: 0.05 }),
  pop: (ctx) => tone(ctx, { freq: 700, to: 980, duration: 0.1, type: 'sine', gain: 0.05 }),
  jump: (ctx) => {
    tone(ctx, { freq: 330, to: 720, duration: 0.24, type: 'sine', gain: 0.07 });
    tone(ctx, { freq: 660, to: 990, duration: 0.16, start: 0.14, type: 'triangle', gain: 0.035 });
  },
  correct: (ctx) => {
    tone(ctx, { freq: 659.25, duration: 0.13, type: 'triangle', gain: 0.06 });
    tone(ctx, { freq: 880, duration: 0.2, start: 0.09, type: 'triangle', gain: 0.055 });
  },
  splash: (ctx) => {
    whoosh(ctx, { duration: 0.34, gain: 0.09, frequency: 1400 });
    tone(ctx, { freq: 300, to: 150, duration: 0.22, type: 'sine', gain: 0.045 });
  },
  celebrate: (ctx) => {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, index) => {
      tone(ctx, { freq, start: index * 0.11, duration: 0.22, type: 'triangle', gain: 0.065 });
    });
    tone(ctx, { freq: 1318.5, start: 0.46, duration: 0.4, type: 'sine', gain: 0.045 });
  },
  wrong: (ctx) => {
    tone(ctx, { freq: 440, to: 330, duration: 0.2, type: 'sine', gain: 0.045 });
    tone(ctx, { freq: 330, to: 262, start: 0.12, duration: 0.22, type: 'sine', gain: 0.04 });
  },
  pull: (ctx) => {
    whoosh(ctx, { duration: 0.28, gain: 0.065, frequency: 900 });
    tone(ctx, { freq: 196, to: 247, duration: 0.24, type: 'triangle', gain: 0.04 });
  },
  round: (ctx) => {
    tone(ctx, { freq: 523.25, duration: 0.13, type: 'triangle', gain: 0.05 });
    tone(ctx, { freq: 659.25, start: 0.1, duration: 0.18, type: 'triangle', gain: 0.05 });
  },
  unlock: (ctx) => {
    [392, 523.25, 659.25, 880].forEach((freq, index) => {
      tone(ctx, { freq, start: index * 0.1, duration: 0.2, type: 'sine', gain: 0.06 });
    });
  },
};

export function SoundProvider({ children }) {
  const [soundOn, setSoundOn] = useState(loadSoundPreference);

  useEffect(() => {
    saveSoundPreference(soundOn);
  }, [soundOn]);

  const play = useCallback(
    (name) => {
      if (!soundOn) return;
      const ctx = getAudioContext();
      const effect = SFX[name];
      if (!ctx || !effect) return;
      try {
        effect(ctx);
      } catch {
        /* Audio is a nice-to-have — never let it break a game. */
      }
    },
    [soundOn]
  );

  const toggleSound = useCallback(() => {
    const next = !soundOn;
    if (next) {
      const ctx = getAudioContext();
      try {
        if (ctx) SFX.click(ctx);
      } catch {
        /* ignore */
      }
    }
    setSoundOn(next);
  }, [soundOn]);

  const value = useMemo(
    () => ({ soundOn, toggleSound, setSoundOn, play }),
    [soundOn, toggleSound, play]
  );

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

export function useSound() {
  const context = useContext(SoundContext);
  if (!context) throw new Error('useSound must be used inside a <SoundProvider>');
  return context;
}
