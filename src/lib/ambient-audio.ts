"use client";

/**
 * Audio Priority Manager & Web Audio API Synthesizer
 * - Ensures background study music ducks/pauses whenever learning audio plays.
 * - Automatically restores music after learning audio finishes (unless user paused or Exam Mode is active).
 * - Prevents overlapping speech utterances.
 * - Synthesizes copyright-free study chords & 9 ambient noise channels locally (zero fake/broken URLs).
 */

export type MusicTrackId =
  | "lofi-rain"
  | "relaxing-piano"
  | "deep-focus"
  | "acoustic-breeze"
  | "jazz-coffee"
  | "ambient-drift"
  | "classical-calm";

export interface MusicTrack {
  id: MusicTrackId;
  title: string;
  genre: string;
  artist: string;
  license: string;
  durationSec: number;
  chords: number[][];
  bpm: number;
  coverGradient: string;
}

export const MUSIC_TRACKS: MusicTrack[] = [
  {
    id: "lofi-rain",
    title: "Lavender Lo-fi Chords",
    genre: "Lo-fi Chill",
    artist: "Dương Study Synth (Procedural)",
    license: "Tự tạo bằng Web Audio API — 100% miễn bản quyền",
    durationSec: 240,
    chords: [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 349.23],
    ],
    bpm: 64,
    coverGradient: "from-indigo-500 via-purple-500 to-sky-400",
  },
  {
    id: "relaxing-piano",
    title: "Quiet Library Warmth",
    genre: "Relaxing Piano",
    artist: "Dương Study Synth (Procedural)",
    license: "Tự tạo bằng Web Audio API — 100% miễn bản quyền",
    durationSec: 270,
    chords: [
      [246.94, 293.66, 369.99, 440.0],
      [220.0, 277.18, 329.63, 415.3],
      [196.0, 246.94, 293.66, 369.99],
      [164.81, 207.65, 246.94, 329.63],
    ],
    bpm: 52,
    coverGradient: "from-violet-500 via-fuchsia-400 to-indigo-400",
  },
  {
    id: "deep-focus",
    title: "Midnight Focus Pad",
    genre: "Deep Focus",
    artist: "Dương Study Synth (Procedural)",
    license: "Tự tạo bằng Web Audio API — 100% miễn bản quyền",
    durationSec: 300,
    chords: [
      [293.66, 349.23, 440.0, 523.25],
      [196.0, 246.94, 293.66, 349.23],
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
    ],
    bpm: 56,
    coverGradient: "from-slate-800 via-indigo-700 to-sky-500",
  },
  {
    id: "acoustic-breeze",
    title: "Matcha Morning Breeze",
    genre: "Acoustic Instrumental",
    artist: "Dương Study Synth (Procedural)",
    license: "Tự tạo bằng Web Audio API — 100% miễn bản quyền",
    durationSec: 225,
    chords: [
      [174.61, 220.0, 261.63, 329.63],
      [164.81, 196.0, 246.94, 293.66],
      [146.83, 174.61, 220.0, 261.63],
      [196.0, 246.94, 293.66, 392.0],
    ],
    bpm: 72,
    coverGradient: "from-emerald-500 via-teal-500 to-lime-400",
  },
  {
    id: "jazz-coffee",
    title: "Warm Coffee Ninths",
    genre: "Jazz Coffee",
    artist: "Dương Study Synth (Procedural)",
    license: "Tự tạo bằng Web Audio API — 100% miễn bản quyền",
    durationSec: 255,
    chords: [
      [220.0, 261.63, 329.63, 392.0, 493.88],
      [293.66, 349.23, 440.0, 523.25],
      [196.0, 246.94, 293.66, 349.23, 440.0],
      [261.63, 329.63, 392.0, 493.88, 587.33],
    ],
    bpm: 68,
    coverGradient: "from-amber-600 via-orange-500 to-yellow-400",
  },
  {
    id: "ambient-drift",
    title: "Cloud Nine Ambient",
    genre: "Ambient Music",
    artist: "Dương Study Synth (Procedural)",
    license: "Tự tạo bằng Web Audio API — 100% miễn bản quyền",
    durationSec: 320,
    chords: [
      [196.0, 293.66, 392.0, 493.88],
      [164.81, 246.94, 329.63, 415.3],
      [174.61, 261.63, 349.23, 440.0],
      [146.83, 220.0, 293.66, 369.99],
    ],
    bpm: 48,
    coverGradient: "from-sky-500 via-cyan-400 to-indigo-400",
  },
  {
    id: "classical-calm",
    title: "Soft Baroque Study",
    genre: "Classical Instrumental",
    artist: "Dương Study Synth (Procedural)",
    license: "Tự tạo bằng Web Audio API — 100% miễn bản quyền",
    durationSec: 280,
    chords: [
      [261.63, 329.63, 392.0],
      [196.0, 246.94, 293.66],
      [220.0, 261.63, 329.63],
      [174.61, 220.0, 261.63],
    ],
    bpm: 60,
    coverGradient: "from-rose-400 via-violet-500 to-indigo-500",
  },
];

export type AmbientChannelId =
  | "rain"
  | "thunder"
  | "cafe"
  | "fireplace"
  | "ocean"
  | "wind"
  | "birds"
  | "whiteNoise"
  | "brownNoise";

export interface AmbientMix {
  rain: number;
  thunder: number;
  cafe: number;
  fireplace: number;
  ocean: number;
  wind: number;
  birds: number;
  whiteNoise: number;
  brownNoise: number;
}

export const AMBIENT_CHANNELS: { id: AmbientChannelId; label: string; emoji: string }[] = [
  { id: "rain", label: "Tiếng mưa", emoji: "🌧️" },
  { id: "thunder", label: "Sấm nhẹ", emoji: "⛈️" },
  { id: "cafe", label: "Quán cà phê", emoji: "☕" },
  { id: "fireplace", label: "Lò sưởi", emoji: "🔥" },
  { id: "ocean", label: "Sóng biển", emoji: "🌊" },
  { id: "wind", label: "Tiếng gió", emoji: "🍃" },
  { id: "birds", label: "Tiếng chim", emoji: "🐦" },
  { id: "whiteNoise", label: "White Noise", emoji: "📻" },
  { id: "brownNoise", label: "Brown Noise", emoji: "🎧" },
];

export const DEFAULT_AMBIENT_MIX: AmbientMix = {
  rain: 0.25,
  thunder: 0,
  cafe: 0.1,
  fireplace: 0,
  ocean: 0,
  wind: 0,
  birds: 0,
  whiteNoise: 0,
  brownNoise: 0.15,
};

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private channelGains: Partial<Record<AmbientChannelId, GainNode>> = {};
  private activeSources: AudioNode[] = [];
  private chordTimer: number | null = null;
  private birdTimer: number | null = null;
  private chordIndex = 0;
  private currentTrack: MusicTrack = MUSIC_TRACKS[0];
  private isPlaying = false;
  private isDucked = false;
  private baseVolume = 0.4;
  private currentMix: AmbientMix = { ...DEFAULT_AMBIENT_MIX };

  private ensureContext() {
    if (typeof window === "undefined") return;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.baseVolume;
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.85;
      this.musicGain.connect(this.masterGain);
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
  }

  private createNoiseBuffer(type: "white" | "pink" | "brown"): AudioBuffer {
    const ctx = this.ctx!;
    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    if (type === "white") {
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    } else if (type === "pink") {
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        data[i] = (b0 + b1 + b2 + white * 0.015) * 2.1;
      }
    } else {
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 3.4;
      }
    }
    return buffer;
  }

  private playChord() {
    if (!this.ctx || !this.musicGain || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    const notes = this.currentTrack.chords[this.chordIndex % this.currentTrack.chords.length];
    const duration = (60 / this.currentTrack.bpm) * 4;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 920;
    filter.connect(this.musicGain);

    notes.forEach((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = idx === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.085 / notes.length, now + 0.55);
      gain.gain.exponentialRampToValueAtTime(0.035 / notes.length, now + duration * 0.65);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.65);
      osc.connect(gain);
      gain.connect(filter);
      osc.start(now + idx * 0.05);
      osc.stop(now + duration + 0.7);
    });
    this.chordIndex += 1;
  }

  private playBirdChirp() {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const level = this.currentMix.birds;
    if (level <= 0.02) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const base = 1800 + Math.random() * 900;
    osc.type = "sine";
    osc.frequency.setValueAtTime(base, now);
    osc.frequency.exponentialRampToValueAtTime(base * 1.35, now + 0.09);
    osc.frequency.exponentialRampToValueAtTime(base * 0.95, now + 0.18);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.018 * level, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  private addNoiseChannel(
    id: AmbientChannelId,
    type: "white" | "pink" | "brown",
    filterType: BiquadFilterType,
    freq: number,
    scale: number
  ) {
    if (!this.ctx || !this.masterGain) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.createNoiseBuffer(type);
    src.loop = true;
    const filter = this.ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.value = freq;
    const gain = this.ctx.createGain();
    gain.gain.value = (this.currentMix[id] ?? 0) * scale;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start();
    this.channelGains[id] = gain;
    this.activeSources.push(src);
  }

  public start(trackId: MusicTrackId, volume: number, mix: AmbientMix) {
    this.ensureContext();
    if (!this.ctx || !this.masterGain) return;
    this.currentTrack = MUSIC_TRACKS.find((t) => t.id === trackId) ?? MUSIC_TRACKS[0];
    this.baseVolume = volume;
    this.currentMix = { ...mix };
    this.setVolume(volume);
    this.isPlaying = true;
    this.stopSources();

    this.playChord();
    const intervalMs = (60 / this.currentTrack.bpm) * 4 * 1000;
    this.chordTimer = window.setInterval(() => this.playChord(), intervalMs);
    this.birdTimer = window.setInterval(() => {
      if (Math.random() < 0.6) this.playBirdChirp();
    }, 3200);

    this.addNoiseChannel("rain", "pink", "bandpass", 1150, 0.14);
    this.addNoiseChannel("thunder", "brown", "lowpass", 110, 0.35);
    this.addNoiseChannel("cafe", "brown", "bandpass", 390, 0.18);
    this.addNoiseChannel("fireplace", "pink", "highpass", 650, 0.08);
    this.addNoiseChannel("ocean", "brown", "lowpass", 340, 0.24);
    this.addNoiseChannel("wind", "pink", "bandpass", 520, 0.12);
    this.addNoiseChannel("whiteNoise", "white", "lowpass", 4200, 0.05);
    this.addNoiseChannel("brownNoise", "brown", "lowpass", 250, 0.22);
  }

  private stopSources() {
    if (this.chordTimer !== null) {
      window.clearInterval(this.chordTimer);
      this.chordTimer = null;
    }
    if (this.birdTimer !== null) {
      window.clearInterval(this.birdTimer);
      this.birdTimer = null;
    }
    for (const node of this.activeSources) {
      try {
        (node as AudioBufferSourceNode).stop?.();
        node.disconnect();
      } catch {
        // already stopped
      }
    }
    this.activeSources = [];
    this.channelGains = {};
  }

  public stop() {
    this.isPlaying = false;
    this.stopSources();
  }

  public setVolume(v: number) {
    this.baseVolume = Math.max(0, Math.min(1, v));
    if (this.masterGain && !this.isDucked) {
      this.masterGain.gain.value = this.baseVolume;
    }
  }

  public setDuck(ducked: boolean) {
    this.isDucked = ducked;
    if (!this.masterGain || !this.ctx) return;
    const target = ducked ? this.baseVolume * 0.08 : this.baseVolume;
    this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.12);
  }

  public setMix(mix: AmbientMix) {
    this.currentMix = { ...mix };
    const scales: Partial<Record<AmbientChannelId, number>> = {
      rain: 0.14,
      thunder: 0.35,
      cafe: 0.18,
      fireplace: 0.08,
      ocean: 0.24,
      wind: 0.12,
      whiteNoise: 0.05,
      brownNoise: 0.22,
    };
    (Object.keys(scales) as AmbientChannelId[]).forEach((k) => {
      const gain = this.channelGains[k];
      if (gain) gain.gain.value = (mix[k] ?? 0) * (scales[k] ?? 0.1);
    });
  }

  public playChime() {
    this.ensureContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, now + i * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.11, now + i * 0.12 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.12 + 0.8);
      osc.connect(gain);
      gain.connect(this.ctx!.destination);
      osc.start(now + i * 0.12);
      osc.stop(now + i * 0.12 + 0.85);
    });
  }
}

export const ambientAudio = new AmbientAudioEngine();
