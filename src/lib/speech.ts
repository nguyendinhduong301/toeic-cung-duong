"use client";

import { ambientAudio } from "./ambient-audio";

export type VoiceAccent = "en-GB" | "en-US" | "en-CA" | "en-AU";

export const VOICE_ACCENTS: { code: VoiceAccent; label: string; short: string }[] = [
  { code: "en-GB", label: "Anh – Anh (UK)", short: "UK" },
  { code: "en-US", label: "Anh – Mỹ (US)", short: "US" },
  { code: "en-CA", label: "Anh – Canada (CA)", short: "CA" },
  { code: "en-AU", label: "Anh – Úc (AU)", short: "AU" },
];

export function isSpeechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

let activeDuckCount = 0;

function acquireAudioPriority() {
  activeDuckCount += 1;
  ambientAudio.setDuck(true);
}

function releaseAudioPriority() {
  activeDuckCount = Math.max(0, activeDuckCount - 1);
  if (activeDuckCount === 0) {
    ambientAudio.setDuck(false);
  }
}

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return;
  window.speechSynthesis.cancel();
  activeDuckCount = 0;
  ambientAudio.setDuck(false);
}

/**
 * Speaks English text via Web Speech API with Audio Priority Management.
 * Defaults to en-GB for vocabulary Oxford-aligned pronunciation goal.
 * Clearly uses browser TTS — never falsely labeled as Oxford audio.
 */
export function speakText(
  text: string,
  options?: {
    accent?: VoiceAccent;
    rate?: number;
    volume?: number;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: () => void;
  }
): void {
  if (!isSpeechSupported()) {
    options?.onError?.();
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  const accent = options?.accent ?? "en-GB";
  utterance.lang = accent;
  utterance.rate = Math.max(0.5, Math.min(1.5, options?.rate ?? 1));
  utterance.volume = Math.max(0, Math.min(1, options?.volume ?? 1));

  const voices = window.speechSynthesis.getVoices();
  const exact = voices.find((v) => v.lang.toLowerCase() === accent.toLowerCase());
  const prefix = voices.find((v) =>
    v.lang.toLowerCase().startsWith(accent.slice(0, 2).toLowerCase())
  );
  if (exact) utterance.voice = exact;
  else if (prefix) utterance.voice = prefix;

  let released = false;
  const finish = () => {
    if (!released) {
      released = true;
      releaseAudioPriority();
    }
  };

  utterance.onstart = () => {
    acquireAudioPriority();
    options?.onStart?.();
  };
  utterance.onend = () => {
    finish();
    options?.onEnd?.();
  };
  utterance.onerror = () => {
    finish();
    options?.onError?.();
  };

  window.speechSynthesis.speak(utterance);
}

export function getOxfordDictionaryUrl(word: string): string {
  const slug = word
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
  return `https://www.oxfordlearnersdictionaries.com/definition/english/${encodeURIComponent(slug)}`;
}
