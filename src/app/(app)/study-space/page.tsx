"use client";

import React, { useEffect, useState } from "react";
import {
  Coffee,
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  Maximize2,
  Minimize2,
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
  Music2,
  Save,
} from "lucide-react";
import { STUDY_BACKGROUNDS, MOTIVATIONAL_QUOTES } from "@/data/study-space";
import { AMBIENT_CHANNELS, MUSIC_TRACKS } from "@/lib/ambient-audio";
import { useMusicStore } from "@/store/useMusicStore";
import { useAppStore } from "@/store/useAppStore";
import { Card, Button, Input, Badge } from "@/components/ui/primitives";
import { useToast } from "@/components/ui/toast";
import { cn, formatTime } from "@/lib/utils";

export default function StudySpacePage() {
  const { toast } = useToast();
  const {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    studyBackgroundId,
    setStudyBackground,
    pomodoroSessions,
    pomodoroMinutes,
  } = useAppStore();

  const {
    isPlaying,
    trackId,
    mix,
    presets,
    pomoDurationMin,
    pomoMode,
    pomoRunning,
    pomoRemainingSec,
    togglePlay,
    setTrack,
    setChannelLevel,
    savePreset,
    applyPreset,
    deletePreset,
    setPomoConfig,
    startPomo,
    pausePomo,
    resetPomo,
    skipPomo,
  } = useMusicStore();

  const [clock, setClock] = useState("");
  const [todoText, setTodoText] = useState("");
  const [presetName, setPresetName] = useState("");
  const [focusMode, setFocusMode] = useState(false);
  const [quoteIdx, setQuoteIdx] = useState(0);

  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString("vi-VN", { hour12: false }));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const bg = STUDY_BACKGROUNDS.find((b) => b.id === studyBackgroundId) ?? STUDY_BACKGROUNDS[0];
  const quote = MOTIVATIONAL_QUOTES[quoteIdx % MOTIVATIONAL_QUOTES.length];

  return (
    <div
      className={cn(
        "space-y-6 transition-all",
        focusMode && "fixed inset-0 z-[60] overflow-y-auto bg-slate-950 p-6 sm:p-10 text-white"
      )}
    >
      {/* Scenic Hero Room */}
      <div
        className={cn(
          "relative overflow-hidden rounded-3xl p-6 sm:p-8 text-white shadow-2xl bg-gradient-to-br border border-white/10",
          bg.gradient
        )}
      >
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full blur-3xl"
          style={{ background: bg.accentGlow }}
        />
        <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs font-bold">
                <Coffee className="h-3.5 w-3.5" /> Dương&apos;s Study Space · {bg.name}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-mono">
                {clock || "--:--:--"}
              </span>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold">{bg.mood}</h1>
            <button
              type="button"
              onClick={() => setQuoteIdx((i) => (i + 1) % MOTIVATIONAL_QUOTES.length)}
              className="text-left text-sm italic text-white/85 hover:text-white transition-colors"
              title="Nhấn để đổi câu động viên"
            >
              &ldquo;{quote.text}&rdquo; — <span className="not-italic font-semibold">{quote.author}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="outline"
              className="bg-white/15 border-white/25 text-white hover:bg-white/25"
              onClick={togglePlay}
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {isPlaying ? "Tạm dừng nhạc" : "Bật nhạc Lo-fi"}
            </Button>
            <Button
              variant="outline"
              className="bg-white/15 border-white/25 text-white hover:bg-white/25"
              onClick={() => setFocusMode((f) => !f)}
            >
              {focusMode ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              {focusMode ? "Thoát Focus" : "Focus Mode"}
            </Button>
          </div>
        </div>

        {/* Scene Picker */}
        <div className="relative mt-6 flex flex-wrap gap-2">
          {STUDY_BACKGROUNDS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setStudyBackground(item.id)}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-semibold transition-all border",
                item.id === bg.id
                  ? "bg-white text-slate-950 border-white"
                  : "bg-white/10 text-white/85 border-white/15 hover:bg-white/20"
              )}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-5">
        {/* Pomodoro Timer */}
        <Card className="lg:col-span-5 p-6 flex flex-col justify-between gap-5 text-center">
          <div className="flex items-center justify-between">
            <Badge variant={pomoMode === "focus" ? "default" : "success"}>
              {pomoMode === "focus" ? "Phiên tập trung" : "Nghỉ giải lao"}
            </Badge>
            <span className="text-xs text-muted-foreground">
              Đã xong: <strong>{pomodoroSessions} phiên</strong> ({pomodoroMinutes}p)
            </span>
          </div>

          <div className="font-mono text-6xl font-extrabold tracking-tight text-foreground">
            {formatTime(pomoRemainingSec)}
          </div>

          <div className="flex justify-center gap-2">
            <Button
              variant="gradient"
              size="lg"
              onClick={() => (pomoRunning ? pausePomo() : startPomo())}
            >
              {pomoRunning ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
              {pomoRunning ? "Tạm dừng" : "Bắt đầu"}
            </Button>
            <Button variant="outline" size="icon" className="h-12 w-12" onClick={resetPomo} aria-label="Đặt lại đồng hồ">
              <RotateCcw className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-12 w-12" onClick={skipPomo} aria-label="Bỏ qua phiên">
              <SkipForward className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-2 pt-2 border-t border-border">
            {[
              { f: 25, b: 5, label: "25 / 5" },
              { f: 50, b: 10, label: "50 / 10" },
              { f: 90, b: 15, label: "90 / 15" },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setPomoConfig(p.f, p.b)}
                className={cn(
                  "rounded-xl border px-3 py-1.5 text-xs font-bold",
                  pomoDurationMin === p.f ? "border-primary bg-primary text-white" : "border-border hover:bg-muted"
                )}
              >
                {p.label}
              </button>
            ))}
          </div>
          <p className="text-[10px] text-muted-foreground">
            Dùng timestamp thực tế nên đồng hồ chạy chuẩn xác ngay cả khi chuyển trang hoặc mở tab khác.
          </p>
        </Card>

        {/* Ambient Sound Mixer (9 channels) */}
        <Card className="lg:col-span-7 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-heading text-lg font-bold">Ambient Sound Mixer (9 kênh Web Audio)</h2>
              <p className="text-xs text-muted-foreground">Bật nhạc ở trên để nghe trực tiếp mọi kênh âm thanh môi trường.</p>
            </div>
            <div className="flex gap-1.5">
              <Input
                value={presetName}
                onChange={(e) => setPresetName(e.target.value)}
                placeholder="Tên preset..."
                className="h-8 text-xs w-36"
              />
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  if (!presetName.trim()) return;
                  savePreset(presetName);
                  setPresetName("");
                  toast("Đã lưu preset âm thanh!", "success");
                }}
              >
                <Save className="h-3.5 w-3.5" /> Lưu
              </Button>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            {AMBIENT_CHANNELS.map((ch) => (
              <div key={ch.id} className="rounded-xl border border-border bg-background p-3 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span>{ch.emoji} {ch.label}</span>
                  <span className="font-mono text-muted-foreground">{Math.round((mix[ch.id] ?? 0) * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={mix[ch.id] ?? 0}
                  onChange={(e) => setChannelLevel(ch.id, Number(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer"
                  aria-label={ch.label}
                />
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {presets.map((pr) => (
              <div key={pr.id} className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs">
                <button type="button" onClick={() => applyPreset(pr.mix)} className="font-semibold hover:text-primary">
                  {pr.name}
                </button>
                <button type="button" onClick={() => deletePreset(pr.id)} className="text-muted-foreground hover:text-destructive ml-1" aria-label="Xóa preset">
                  ×
                </button>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Bottom Row: Playlist & To-do List */}
      <div className="grid lg:grid-cols-12 gap-5">
        <Card className="lg:col-span-6 p-5 space-y-3">
          <h2 className="font-heading text-base font-bold flex items-center gap-2">
            <Music2 className="h-4 w-4 text-primary" /> Nhạc nền không lời (100% miễn bản quyền)
          </h2>
          <div className="space-y-2">
            {MUSIC_TRACKS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTrack(t.id);
                  if (!isPlaying) togglePlay();
                }}
                className={cn(
                  "w-full flex items-center justify-between rounded-xl border p-3 text-left transition-all",
                  t.id === trackId ? "border-primary bg-primary/10" : "border-border hover:bg-muted"
                )}
              >
                <div>
                  <div className="text-sm font-bold">{t.title}</div>
                  <div className="text-[11px] text-muted-foreground">{t.genre} · {t.artist}</div>
                </div>
                <Badge variant={t.id === trackId && isPlaying ? "success" : "secondary"}>
                  {t.id === trackId && isPlaying ? "Đang phát" : formatTime(t.durationSec)}
                </Badge>
              </button>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-6 p-5 space-y-3">
          <h2 className="font-heading text-base font-bold">To-do List buổi học</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!todoText.trim()) return;
              addTodo(todoText);
              setTodoText("");
            }}
            className="flex gap-2"
          >
            <Input value={todoText} onChange={(e) => setTodoText(e.target.value)} placeholder="Thêm việc cần làm hôm nay..." />
            <Button type="submit"><Plus className="h-4 w-4" /></Button>
          </form>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {todos.map((td) => (
              <div key={td.id} className="flex items-center justify-between gap-2 rounded-xl border border-border p-2.5 text-sm">
                <button type="button" onClick={() => toggleTodo(td.id)} className="flex items-center gap-2 text-left flex-1 min-w-0">
                  {td.done ? <CheckCircle2 className="h-4 w-4 text-success shrink-0" /> : <Circle className="h-4 w-4 text-muted-foreground shrink-0" />}
                  <span className={cn("truncate", td.done && "line-through text-muted-foreground")}>{td.text}</span>
                </button>
                <button type="button" onClick={() => deleteTodo(td.id)} className="text-muted-foreground hover:text-destructive" aria-label="Xóa nhiệm vụ">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
