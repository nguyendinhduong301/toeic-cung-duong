"use client";

import React, { useMemo, useState } from "react";
import { Layers, RotateCw, ChevronLeft, ChevronRight, Shuffle, CheckCircle2 } from "lucide-react";
import { VOCABULARY_BANK } from "@/data/vocabulary";
import { useAppStore } from "@/store/useAppStore";
import { createInitialSrsCard, getIntervalLabel, type SrsRating } from "@/lib/srs";
import { todayISO, cn } from "@/lib/utils";
import { Card, Button, Badge, Input } from "@/components/ui/primitives";
import { AudioSpeakButton } from "@/components/shared/AudioSpeakButton";
import { useToast } from "@/components/ui/toast";

type GameMode = "flip-en-vi" | "flip-vi-en" | "quiz" | "typing" | "listening" | "matching";

export default function FlashcardsPage() {
  const { toast } = useToast();
  const { savedVocabIds, srsCards, reviewWord } = useAppStore();

  const [source, setSource] = useState<"all" | "saved">("all");
  const [mode, setMode] = useState<GameMode>("flip-en-vi");
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [typed, setTyped] = useState("");
  const [quizFeedback, setQuizFeedback] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);

  const deck = useMemo(() => {
    const base =
      source === "saved" && savedVocabIds.length > 0
        ? VOCABULARY_BANK.filter((v) => savedVocabIds.includes(v.id))
        : VOCABULARY_BANK.slice(0, 30);
    return base;
  }, [source, savedVocabIds]);

  const current = deck[idx % deck.length] ?? VOCABULARY_BANK[0];
  const cardState = srsCards[current.id] ?? createInitialSrsCard(current.id, todayISO());

  const quizOptions = useMemo(() => {
    const others = VOCABULARY_BANK.filter((v) => v.id !== current.id)
      .slice((idx * 3) % 40, ((idx * 3) % 40) + 3);
    return [current, ...others].sort((a, b) => a.word.localeCompare(b.word));
  }, [current, idx]);

  const matchSet = useMemo(() => deck.slice(0, 5), [deck]);

  const handleRate = (rating: SrsRating) => {
    reviewWord(current.id, rating);
    setFlipped(false);
    setQuizFeedback(null);
    setTyped("");
    setIdx((i) => (i + 1) % deck.length);
    toast("Đã cập nhật lịch ôn ngắt quãng (SM-2)!", "success");
  };

  const handleCheckTyping = () => {
    if (typed.trim().toLowerCase() === current.word.toLowerCase()) {
      setQuizFeedback("correct");
      reviewWord(current.id, 4);
      toast("Chính xác! +10 XP", "success");
    } else {
      setQuizFeedback(`Đáp án đúng: ${current.word}`);
      reviewWord(current.id, 0);
    }
  };

  const handleMatchRight = (rightId: string) => {
    if (!selectedLeft) return;
    if (selectedLeft === rightId) {
      setMatchedIds((prev) => [...prev, rightId]);
      toast("Ghép đúng cặp!", "success");
    } else {
      toast("Chưa khớp, thử lại nhé!", "error");
    }
    setSelectedLeft(null);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
            <Layers className="h-7 w-7 text-primary" />
            Flashcard & Vocabulary Games
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Lật thẻ 3D mượt mà, đa chế độ luyện và đánh giá SM-2 để lên lịch ôn tập thông minh.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant={source === "all" ? "default" : "outline"} size="sm" onClick={() => { setSource("all"); setIdx(0); }}>
            Bộ cốt lõi (30 từ)
          </Button>
          <Button variant={source === "saved" ? "default" : "outline"} size="sm" onClick={() => { setSource("saved"); setIdx(0); }}>
            Đã lưu ({savedVocabIds.length})
          </Button>
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "flip-en-vi", label: "EN → VI" },
          { id: "flip-vi-en", label: "VI → EN" },
          { id: "listening", label: "Listening to Word" },
          { id: "quiz", label: "Multiple Choice" },
          { id: "typing", label: "Typing / Spelling" },
          { id: "matching", label: "Matching Game" },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              setMode(m.id as GameMode);
              setFlipped(false);
              setQuizFeedback(null);
              setTyped("");
              setMatchedIds([]);
            }}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors",
              mode === m.id ? "border-primary bg-primary text-white" : "border-border bg-card hover:bg-muted"
            )}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* FLIP MODES */}
      {(mode === "flip-en-vi" || mode === "flip-vi-en" || mode === "listening") && (
        <div className="space-y-5">
          <div
            onClick={() => setFlipped((f) => !f)}
            className="perspective-1000 cursor-pointer h-80 sm:h-96"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); setFlipped((f) => !f); } }}
            aria-label="Lật thẻ flashcard"
          >
            <div className={cn("relative h-full w-full preserve-3d transition-transform duration-500", flipped && "rotate-y-180")}>
              {/* Front */}
              <Card className="absolute inset-0 backface-hidden flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-card via-card to-primary/5 border-primary/20">
                <Badge variant="secondary">{current.topic} · {idx + 1}/{deck.length}</Badge>
                {mode === "flip-en-vi" && (
                  <>
                    <div className="mt-5 font-heading text-4xl sm:text-5xl font-extrabold text-foreground">{current.word}</div>
                    <div className="mt-2 font-mono text-sm text-muted-foreground">{current.pos} · {current.ukIpa}</div>
                    <div className="mt-5"><AudioSpeakButton text={current.word} accent="en-GB" size="md" label="Nghe Anh-Anh" /></div>
                  </>
                )}
                {mode === "flip-vi-en" && (
                  <div className="mt-5 font-heading text-2xl sm:text-3xl font-extrabold text-foreground">{current.meaning}</div>
                )}
                {mode === "listening" && (
                  <div className="mt-6 space-y-3">
                    <div className="text-sm text-muted-foreground">Nhấn nghe rồi đoán nghĩa trước khi lật thẻ!</div>
                    <AudioSpeakButton text={current.word} accent="en-GB" size="md" label="Phát âm từ vựng" />
                  </div>
                )}
                <div className="mt-6 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <RotateCw className="h-3.5 w-3.5" /> Chạm thẻ hoặc nhấn Space để lật
                </div>
              </Card>

              {/* Back */}
              <Card className="absolute inset-0 backface-hidden rotate-y-180 flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-primary/10 via-secondary/5 to-card border-primary/30">
                <div className="font-heading text-2xl font-extrabold text-primary">{current.word}</div>
                <div className="text-xs font-mono text-muted-foreground mt-1">{current.pos} · {current.ukIpa}</div>
                <div className="mt-4 text-xl font-bold text-foreground">{current.meaning}</div>
                <div className="mt-3 rounded-xl bg-background/80 border border-border p-3 text-xs max-w-md space-y-1">
                  <p className="italic">&ldquo;{current.example}&rdquo;</p>
                  <p className="text-muted-foreground">{current.translation}</p>
                </div>
                {current.collocations.length > 0 && (
                  <div className="mt-3 text-xs text-muted-foreground">
                    <strong>Collocations:</strong> {current.collocations.join(" · ")}
                  </div>
                )}
              </Card>
            </div>
          </div>

          {/* SM-2 Rating Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {([
              { r: 0 as SrsRating, label: "Again – Chưa nhớ", cls: "border-destructive/40 text-destructive hover:bg-destructive/10" },
              { r: 3 as SrsRating, label: "Hard – Khó", cls: "border-warning/40 text-warning hover:bg-warning/10" },
              { r: 4 as SrsRating, label: "Good – Đã nhớ", cls: "border-primary/40 text-primary hover:bg-primary/10" },
              { r: 5 as SrsRating, label: "Easy – Rất dễ", cls: "border-success/40 text-success hover:bg-success/10" },
            ]).map((btn) => (
              <button
                key={btn.r}
                type="button"
                onClick={() => handleRate(btn.r)}
                className={cn("rounded-2xl border bg-card p-3 text-center transition-colors", btn.cls)}
              >
                <div className="text-xs font-bold">{btn.label}</div>
                <div className="text-[10px] text-muted-foreground mt-0.5">{getIntervalLabel(btn.r, cardState)}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* QUIZ MODE */}
      {mode === "quiz" && (
        <Card className="p-6 space-y-5 text-center">
          <Badge variant="secondary">Multiple Choice · {idx + 1}/{deck.length}</Badge>
          <div className="font-heading text-3xl font-extrabold">{current.word}</div>
          <div className="text-xs font-mono text-muted-foreground">{current.pos} · {current.ukIpa}</div>
          <div className="flex justify-center"><AudioSpeakButton text={current.word} accent="en-GB" label="Nghe phát âm" /></div>
          <div className="grid sm:grid-cols-2 gap-3 text-left">
            {quizOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  const ok = opt.id === current.id;
                  setQuizFeedback(ok ? "correct" : `Chưa đúng! Đáp án là: ${current.meaning}`);
                  reviewWord(current.id, ok ? 4 : 0);
                }}
                className="rounded-xl border border-border bg-background p-4 text-sm font-semibold hover:border-primary/50 hover:bg-primary/5"
              >
                {opt.meaning}
              </button>
            ))}
          </div>
          {quizFeedback && (
            <div className={cn("rounded-xl p-3 text-sm font-bold", quizFeedback === "correct" ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive")}>
              {quizFeedback === "correct" ? "Chính xác! +10 XP" : quizFeedback}
            </div>
          )}
        </Card>
      )}

      {/* TYPING MODE */}
      {mode === "typing" && (
        <Card className="p-6 space-y-4 text-center">
          <Badge variant="secondary">Gõ lại từ vựng theo nghĩa & phát âm</Badge>
          <div className="text-xl font-bold">{current.meaning}</div>
          <div className="flex justify-center gap-2">
            <AudioSpeakButton text={current.word} accent="en-GB" label="Gợi ý âm thanh" />
            <span className="text-xs font-mono text-muted-foreground self-center">{current.pos} · {current.word.length} ký tự</span>
          </div>
          <div className="max-w-sm mx-auto flex gap-2">
            <Input
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") handleCheckTyping(); }}
              placeholder="Gõ từ tiếng Anh..."
            />
            <Button onClick={handleCheckTyping}>Kiểm tra</Button>
          </div>
          {quizFeedback && (
            <div className={cn("text-sm font-bold", quizFeedback === "correct" ? "text-success" : "text-destructive")}>
              {quizFeedback === "correct" ? "Tuyệt vời! Bạn nhớ chính tả rất chuẩn." : quizFeedback}
            </div>
          )}
        </Card>
      )}

      {/* MATCHING GAME */}
      {mode === "matching" && (
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-lg font-bold">Nối từ tiếng Anh với nghĩa tiếng Việt</h2>
            <Badge variant="success">{matchedIds.length}/{matchSet.length} cặp</Badge>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              {matchSet.map((w) => {
                const done = matchedIds.includes(w.id);
                return (
                  <button
                    key={w.id}
                    disabled={done}
                    type="button"
                    onClick={() => setSelectedLeft(w.id)}
                    className={cn(
                      "w-full rounded-xl border p-3 text-sm font-bold transition-all",
                      done && "bg-success/15 border-success/30 text-success opacity-70",
                      selectedLeft === w.id && "border-primary bg-primary/15 text-primary",
                      !done && selectedLeft !== w.id && "border-border hover:bg-muted"
                    )}
                  >
                    {done && <CheckCircle2 className="inline h-4 w-4 mr-1" />}
                    {w.word}
                  </button>
                );
              })}
            </div>
            <div className="space-y-2">
              {[...matchSet].reverse().map((w) => {
                const done = matchedIds.includes(w.id);
                return (
                  <button
                    key={w.id}
                    disabled={done}
                    type="button"
                    onClick={() => handleMatchRight(w.id)}
                    className={cn(
                      "w-full rounded-xl border p-3 text-xs font-semibold transition-all text-left",
                      done && "bg-success/15 border-success/30 text-success opacity-70",
                      !done && "border-border hover:bg-muted"
                    )}
                  >
                    {w.meaning}
                  </button>
                );
              })}
            </div>
          </div>
        </Card>
      )}

      {/* Prev / Next Navigation */}
      <div className="flex items-center justify-center gap-3">
        <Button variant="outline" size="sm" onClick={() => { setIdx((i) => (i - 1 + deck.length) % deck.length); setFlipped(false); setQuizFeedback(null); }}>
          <ChevronLeft className="h-4 w-4" /> Thẻ trước
        </Button>
        <Button variant="outline" size="sm" onClick={() => { setIdx(Math.floor(Math.random() * deck.length)); setFlipped(false); setQuizFeedback(null); }}>
          <Shuffle className="h-4 w-4" /> Ngẫu nhiên
        </Button>
        <Button variant="outline" size="sm" onClick={() => { setIdx((i) => (i + 1) % deck.length); setFlipped(false); setQuizFeedback(null); }}>
          Thẻ sau <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
