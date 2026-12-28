"use client";

import React, { useState } from "react";
import { Volume2, Square } from "lucide-react";
import { speakText, stopSpeaking, type VoiceAccent } from "@/lib/speech";
import { cn } from "@/lib/utils";

export function AudioSpeakButton({
  text,
  accent = "en-GB",
  rate = 1,
  label,
  className,
  size = "sm",
}: {
  text: string;
  accent?: VoiceAccent;
  rate?: number;
  label?: string;
  className?: string;
  size?: "sm" | "md";
}) {
  const [speaking, setSpeaking] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    speakText(text, {
      accent,
      rate,
      onStart: () => setSpeaking(true),
      onEnd: () => setSpeaking(false),
      onError: () => setSpeaking(false),
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-xl border border-primary/20 bg-primary/10 text-primary font-semibold transition-all hover:bg-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        size === "sm" ? "px-2.5 py-1.5 text-xs" : "px-3.5 py-2 text-sm",
        speaking && "bg-primary text-primary-foreground",
        className
      )}
      aria-label={speaking ? "Dừng đọc" : `Nghe phát âm (${accent})`}
      title={`Phát âm TTS trình duyệt (${accent})`}
    >
      {speaking ? <Square className="h-3.5 w-3.5 fill-current" /> : <Volume2 className="h-3.5 w-3.5" />}
      {label && <span>{label}</span>}
    </button>
  );
}
