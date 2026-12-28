"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Repeat,
  Repeat1,
  Shuffle,
  Heart,
  ChevronDown,
  ChevronUp,
  Timer,
  Music2,
  Sparkles,
} from "lucide-react";
import { useMusicStore } from "@/store/useMusicStore";
import { MUSIC_TRACKS } from "@/lib/ambient-audio";
import { cn, formatTime } from "@/lib/utils";

export function GlobalMusicPlayer() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const {
    isPlaying,
    isExpanded,
    isMuted,
    trackId,
    volume,
    repeatMode,
    shuffle,
    favorites,
    sleepEndAt,
    examMuted,
    togglePlay,
    nextTrack,
    prevTrack,
    setTrack,
    setVolume,
    toggleMute,
    cycleRepeat,
    toggleShuffle,
    toggleFavorite,
    setExpanded,
    setSleepTimer,
  } = useMusicStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isLanding = pathname === "/" || pathname === "/login" || pathname === "/register" || pathname === "/reset-password";
  if (isLanding && !isPlaying) return null;

  const currentTrack = MUSIC_TRACKS.find((t) => t.id === trackId) ?? MUSIC_TRACKS[0];
  const isFav = favorites.includes(currentTrack.id);
  const sleepMinLeft = sleepEndAt ? Math.max(0, Math.ceil((sleepEndAt - Date.now()) / 60000)) : 0;

  return (
    <div
      className={cn(
        "fixed bottom-16 lg:bottom-4 right-3 sm:right-4 z-40 transition-all duration-300",
        isExpanded ? "w-[calc(100vw-1.5rem)] max-w-sm" : "w-auto max-w-[calc(100vw-1.5rem)]"
      )}
    >
      <div className="glass rounded-2xl shadow-2xl overflow-hidden border border-border/80">
        {/* Compact Mini Bar */}
        <div className="flex items-center gap-2.5 px-3 py-2">
          <button
            type="button"
            onClick={togglePlay}
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow transition-transform hover:scale-105 bg-gradient-to-br",
              currentTrack.coverGradient
            )}
            aria-label={isPlaying ? "Tạm dừng nhạc nền" : "Phát nhạc nền"}
          >
            {isPlaying ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current ml-0.5" />}
          </button>

          <button
            type="button"
            onClick={() => setExpanded(!isExpanded)}
            className="min-w-0 text-left pr-1"
            aria-label={isExpanded ? "Thu gọn trình phát nhạc" : "Mở rộng trình phát nhạc"}
          >
            <div className="flex items-center gap-1.5">
              <span className="truncate text-xs font-bold text-foreground max-w-[130px] sm:max-w-[165px]">
                {currentTrack.title}
              </span>
              {isPlaying && (
                <span className="inline-flex items-end gap-0.5 h-3" aria-hidden="true">
                  <span className="w-0.5 h-2 bg-primary rounded-full animate-pulse" />
                  <span className="w-0.5 h-3 bg-secondary rounded-full animate-pulse" />
                  <span className="w-0.5 h-1.5 bg-accent rounded-full animate-pulse" />
                </span>
              )}
            </div>
            <p className="truncate text-[10px] text-muted-foreground">
              {examMuted ? "Đã tắt trong chế độ thi" : currentTrack.genre}
            </p>
          </button>

          <div className="hidden sm:flex items-center gap-0.5">
            <button
              type="button"
              onClick={prevTrack}
              className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label="Bài trước"
            >
              <SkipBack className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={nextTrack}
              className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label="Bài tiếp"
            >
              <SkipForward className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setExpanded(!isExpanded)}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
            aria-label="Mở rộng / Thu gọn"
          >
            {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
          </button>
        </div>

        {/* Expanded Panel */}
        {isExpanded && (
          <div className="border-t border-border/70 p-4 space-y-3.5 bg-card/90">
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "h-12 w-12 shrink-0 rounded-xl flex items-center justify-center text-white bg-gradient-to-br shadow",
                  currentTrack.coverGradient
                )}
              >
                <Music2 className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-bold text-sm truncate text-foreground">{currentTrack.title}</div>
                <div className="text-xs text-muted-foreground truncate">{currentTrack.artist}</div>
                <div className="text-[10px] text-primary mt-0.5 truncate">{currentTrack.license}</div>
              </div>
              <button
                type="button"
                onClick={() => toggleFavorite(currentTrack.id)}
                className={cn(
                  "rounded-xl p-2 hover:bg-muted transition-colors",
                  isFav ? "text-rose-500" : "text-muted-foreground"
                )}
                aria-label="Yêu thích bài nhạc"
              >
                <Heart className={cn("h-4 w-4", isFav && "fill-current")} />
              </button>
            </div>

            {/* Playback controls */}
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={toggleShuffle}
                className={cn("p-2 rounded-lg hover:bg-muted", shuffle ? "text-primary" : "text-muted-foreground")}
                aria-label="Phát ngẫu nhiên"
              >
                <Shuffle className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevTrack}
                  className="p-2 rounded-xl hover:bg-muted text-foreground"
                  aria-label="Bài trước"
                >
                  <SkipBack className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  className="h-10 w-10 rounded-full gradient-bg text-white flex items-center justify-center shadow-glow"
                  aria-label={isPlaying ? "Tạm dừng" : "Phát"}
                >
                  {isPlaying ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current ml-0.5" />}
                </button>
                <button
                  type="button"
                  onClick={nextTrack}
                  className="p-2 rounded-xl hover:bg-muted text-foreground"
                  aria-label="Bài tiếp"
                >
                  <SkipForward className="h-4 w-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={cycleRepeat}
                className={cn("p-2 rounded-lg hover:bg-muted", repeatMode !== "off" ? "text-primary" : "text-muted-foreground")}
                aria-label="Chế độ lặp"
              >
                {repeatMode === "one" ? <Repeat1 className="h-4 w-4" /> : <Repeat className="h-4 w-4" />}
              </button>
            </div>

            {/* Volume */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMute}
                className="text-muted-foreground hover:text-foreground"
                aria-label="Bật / Tắt tiếng"
              >
                {isMuted || volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={isMuted ? 0 : volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="flex-1 accent-indigo-500 h-1.5 cursor-pointer"
                aria-label="Âm lượng nhạc nền"
              />
              <span className="text-[11px] font-mono text-muted-foreground w-8 text-right">
                {Math.round((isMuted ? 0 : volume) * 100)}%
              </span>
            </div>

            {/* Sleep timer */}
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1 text-muted-foreground">
                <Timer className="h-3.5 w-3.5" />
                Hẹn tắt:
              </span>
              <div className="flex gap-1 flex-wrap justify-end">
                {[15, 30, 45, 60].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setSleepTimer(m)}
                    className="rounded-lg border border-border px-2 py-0.5 text-[10px] hover:bg-muted text-foreground"
                  >
                    {m}p
                  </button>
                ))}
                {sleepEndAt && (
                  <button
                    type="button"
                    onClick={() => setSleepTimer(null)}
                    className="rounded-lg bg-primary/15 px-2 py-0.5 text-[10px] text-primary font-semibold"
                  >
                    {sleepMinLeft}p ×
                  </button>
                )}
              </div>
            </div>

            {/* Playlist */}
            <div className="max-h-36 overflow-y-auto space-y-1 pr-1">
              {MUSIC_TRACKS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTrack(t.id)}
                  className={cn(
                    "w-full flex items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-xs transition-colors",
                    t.id === trackId ? "bg-primary/10 text-primary font-semibold" : "hover:bg-muted text-foreground"
                  )}
                >
                  <span className="truncate">{t.title}</span>
                  <span className="text-[10px] text-muted-foreground ml-2 shrink-0">{formatTime(t.durationSec)}</span>
                </button>
              ))}
            </div>

            <Link
              href="/study-space"
              onClick={() => setExpanded(false)}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-muted py-2 text-xs font-semibold text-foreground hover:bg-muted/80"
            >
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Mở Góc học tập & Ambient Mixer
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
