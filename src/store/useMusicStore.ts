"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  ambientAudio,
  DEFAULT_AMBIENT_MIX,
  MUSIC_TRACKS,
  type AmbientChannelId,
  type AmbientMix,
  type MusicTrackId,
} from "@/lib/ambient-audio";

export interface AmbientPreset {
  id: string;
  name: string;
  mix: AmbientMix;
}

export type RepeatMode = "off" | "one" | "all";

interface MusicState {
  isPlaying: boolean;
  isExpanded: boolean;
  isMuted: boolean;
  trackId: MusicTrackId;
  volume: number;
  repeatMode: RepeatMode;
  shuffle: boolean;
  favorites: MusicTrackId[];
  mix: AmbientMix;
  presets: AmbientPreset[];
  sleepEndAt: number | null; // timestamp ms
  examMuted: boolean;

  // Timestamp-accurate Pomodoro state (survives route changes)
  pomoDurationMin: number;
  pomoBreakMin: number;
  pomoMode: "focus" | "break";
  pomoRunning: boolean;
  pomoEndAt: number | null;
  pomoRemainingSec: number;

  // Actions
  togglePlay: () => void;
  stopForExam: () => void;
  clearExamMute: () => void;
  setTrack: (id: MusicTrackId) => void;
  nextTrack: () => void;
  prevTrack: () => void;
  setVolume: (v: number) => void;
  toggleMute: () => void;
  cycleRepeat: () => void;
  toggleShuffle: () => void;
  toggleFavorite: (id: MusicTrackId) => void;
  setExpanded: (expanded: boolean) => void;
  setChannelLevel: (channel: AmbientChannelId, value: number) => void;
  savePreset: (name: string) => void;
  applyPreset: (mix: AmbientMix) => void;
  deletePreset: (id: string) => void;
  setSleepTimer: (minutes: number | null) => void;

  // Pomodoro actions
  setPomoConfig: (focusMin: number, breakMin: number) => void;
  startPomo: () => void;
  pausePomo: () => void;
  resetPomo: () => void;
  skipPomo: () => void;
}

export const useMusicStore = create<MusicState>()(
  persist(
    (set, get) => ({
      isPlaying: false,
      isExpanded: false,
      isMuted: false,
      trackId: "lofi-rain",
      volume: 0.4,
      repeatMode: "all",
      shuffle: false,
      favorites: ["lofi-rain"],
      mix: { ...DEFAULT_AMBIENT_MIX },
      presets: [
        {
          id: "preset-rainy",
          name: "Đêm mưa học từ vựng",
          mix: { ...DEFAULT_AMBIENT_MIX, rain: 0.55, thunder: 0.15, brownNoise: 0.2 },
        },
        {
          id: "preset-cafe",
          name: "Quán cà phê sáng",
          mix: { ...DEFAULT_AMBIENT_MIX, cafe: 0.5, rain: 0.1, birds: 0.2, brownNoise: 0 },
        },
      ],
      sleepEndAt: null,
      examMuted: false,

      pomoDurationMin: 25,
      pomoBreakMin: 5,
      pomoMode: "focus",
      pomoRunning: false,
      pomoEndAt: null,
      pomoRemainingSec: 25 * 60,

      togglePlay: () => {
        const s = get();
        if (s.isPlaying) {
          ambientAudio.stop();
          set({ isPlaying: false });
        } else {
          ambientAudio.start(s.trackId, s.isMuted ? 0 : s.volume, s.mix);
          set({ isPlaying: true, examMuted: false });
        }
      },

      stopForExam: () => {
        if (get().isPlaying) {
          ambientAudio.stop();
        }
        set({ isPlaying: false, examMuted: true });
      },

      clearExamMute: () => set({ examMuted: false }),

      setTrack: (id) => {
        const s = get();
        set({ trackId: id });
        if (s.isPlaying) {
          ambientAudio.start(id, s.isMuted ? 0 : s.volume, s.mix);
        }
      },

      nextTrack: () => {
        const s = get();
        const idx = MUSIC_TRACKS.findIndex((t) => t.id === s.trackId);
        const nextIdx = s.shuffle
          ? Math.floor(Math.random() * MUSIC_TRACKS.length)
          : (idx + 1) % MUSIC_TRACKS.length;
        get().setTrack(MUSIC_TRACKS[nextIdx].id);
      },

      prevTrack: () => {
        const s = get();
        const idx = MUSIC_TRACKS.findIndex((t) => t.id === s.trackId);
        const prevIdx = (idx - 1 + MUSIC_TRACKS.length) % MUSIC_TRACKS.length;
        get().setTrack(MUSIC_TRACKS[prevIdx].id);
      },

      setVolume: (v) => {
        const safe = Math.max(0, Math.min(1, v));
        ambientAudio.setVolume(safe);
        set({ volume: safe, isMuted: safe === 0 });
      },

      toggleMute: () => {
        const s = get();
        const nextMuted = !s.isMuted;
        ambientAudio.setVolume(nextMuted ? 0 : s.volume);
        set({ isMuted: nextMuted });
      },

      cycleRepeat: () => {
        const order: RepeatMode[] = ["all", "one", "off"];
        const next = order[(order.indexOf(get().repeatMode) + 1) % order.length];
        set({ repeatMode: next });
      },

      toggleShuffle: () => set((s) => ({ shuffle: !s.shuffle })),

      toggleFavorite: (id) =>
        set((s) => ({
          favorites: s.favorites.includes(id)
            ? s.favorites.filter((f) => f !== id)
            : [...s.favorites, id],
        })),

      setExpanded: (expanded) => set({ isExpanded: expanded }),

      setChannelLevel: (channel, value) => {
        const nextMix = { ...get().mix, [channel]: Math.max(0, Math.min(1, value)) };
        ambientAudio.setMix(nextMix);
        set({ mix: nextMix });
      },

      savePreset: (name) => {
        const clean = name.trim();
        if (!clean) return;
        set((s) => ({
          presets: [
            { id: `pr_${Date.now()}`, name: clean, mix: { ...s.mix } },
            ...s.presets,
          ],
        }));
      },

      applyPreset: (mix) => {
        ambientAudio.setMix(mix);
        set({ mix: { ...mix } });
      },

      deletePreset: (id) =>
        set((s) => ({ presets: s.presets.filter((p) => p.id !== id) })),

      setSleepTimer: (minutes) =>
        set({ sleepEndAt: minutes ? Date.now() + minutes * 60 * 1000 : null }),

      setPomoConfig: (focusMin, breakMin) =>
        set({
          pomoDurationMin: focusMin,
          pomoBreakMin: breakMin,
          pomoRunning: false,
          pomoEndAt: null,
          pomoMode: "focus",
          pomoRemainingSec: focusMin * 60,
        }),

      startPomo: () => {
        const s = get();
        set({
          pomoRunning: true,
          pomoEndAt: Date.now() + s.pomoRemainingSec * 1000,
        });
      },

      pausePomo: () => {
        const s = get();
        const rem = s.pomoEndAt
          ? Math.max(0, Math.ceil((s.pomoEndAt - Date.now()) / 1000))
          : s.pomoRemainingSec;
        set({ pomoRunning: false, pomoEndAt: null, pomoRemainingSec: rem });
      },

      resetPomo: () => {
        const s = get();
        const dur = s.pomoMode === "focus" ? s.pomoDurationMin : s.pomoBreakMin;
        set({ pomoRunning: false, pomoEndAt: null, pomoRemainingSec: dur * 60 });
      },

      skipPomo: () => {
        const s = get();
        const nextMode = s.pomoMode === "focus" ? "break" : "focus";
        const dur = nextMode === "focus" ? s.pomoDurationMin : s.pomoBreakMin;
        set({
          pomoMode: nextMode,
          pomoRunning: false,
          pomoEndAt: null,
          pomoRemainingSec: dur * 60,
        });
      },
    }),
    {
      name: "toeic-with-duong-music-v1",
      partialize: (s) => ({
        trackId: s.trackId,
        volume: s.volume,
        repeatMode: s.repeatMode,
        shuffle: s.shuffle,
        favorites: s.favorites,
        mix: s.mix,
        presets: s.presets,
        pomoDurationMin: s.pomoDurationMin,
        pomoBreakMin: s.pomoBreakMin,
      }),
    }
  )
);
