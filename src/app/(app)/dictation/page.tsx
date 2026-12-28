"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  SkipBack,
  SkipForward,
  Rewind,
  FastForward,
  Repeat,
  Lightbulb,
  Eye,
  BookmarkPlus,
  CheckCircle2,
  Headphones,
  Volume2,
  Sparkles,
  History,
} from "lucide-react";
import {
  DICTATION_LESSONS,
  DICTATION_LEVEL_LABELS,
  DICTATION_TOPICS,
  type DictationTopic,
} from "@/data/dictation-lessons";
import {
  buildFirstLetterHint,
  evaluateDictation,
  tokenizeSentence,
  type DictationResult,
} from "@/lib/dictation";
import { speakText, stopSpeaking, VOICE_ACCENTS, type VoiceAccent } from "@/lib/speech";
import { useAppStore } from "@/store/useAppStore";
import { Card, Button, Badge, Textarea } from "@/components/ui/primitives";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

type PracticeMode = "full" | "blank" | "keyword" | "paragraph" | "challenge";

export default function DictationPage() {
  const { toast } = useToast();
  const {
    settings,
    dictationAttempts,
    recordDictationAttempt,
    logMistake,
    addCustomVocab,
    updateSettings,
  } = useAppStore();

  const [levelFilter, setLevelFilter] = useState<number>(0);
  const [topicFilter, setTopicFilter] = useState<string>("all");
  const [selectedLessonId, setSelectedLessonId] = useState<string>(DICTATION_LESSONS[0].id);
  const [sentenceIdx, setSentenceIdx] = useState(0);
  const [mode, setMode] = useState<PracticeMode>("full");

  const [accent, setAccent] = useState<VoiceAccent>(settings.preferredAccent);
  const [rate, setRate] = useState<number>(1);
  const [volume, setVolume] = useState<number>(1);
  const [loop, setLoop] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const [userInput, setUserInput] = useState("");
  const [result, setResult] = useState<DictationResult | null>(null);
  const [hintMode, setHintMode] = useState<"none" | "count" | "letters">("none");
  const [showAnswer, setShowAnswer] = useState(false);
  const [listens, setListens] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const startTimeRef = useRef<number>(Date.now());
  const loopRef = useRef(loop);
  loopRef.current = loop;

  const filteredLessons = useMemo(
    () =>
      DICTATION_LESSONS.filter(
        (l) =>
          (levelFilter === 0 || l.level === levelFilter) &&
          (topicFilter === "all" || l.topic === (topicFilter as DictationTopic))
      ),
    [levelFilter, topicFilter]
  );

  const activeLesson =
    DICTATION_LESSONS.find((l) => l.id === selectedLessonId) ?? DICTATION_LESSONS[0];
  const activeSentence = activeLesson.sentences[sentenceIdx] ?? activeLesson.sentences[0];

  const targetText =
    mode === "paragraph"
      ? activeLesson.sentences.map((s) => s.text).join(" ")
      : activeSentence.text;

  // Prepare masked text for Fill-in-the-blank & Keyword modes
  const maskedPrompt = useMemo(() => {
    const words = tokenizeSentence(activeSentence.text);
    if (mode === "blank") {
      return words
        .map((w, i) => (i % 3 === 1 && w.length > 2 ? "_____" : w))
        .join(" ");
    }
    if (mode === "keyword") {
      return words
        .map((w) => (w.replace(/[^a-zA-Z]/g, "").length >= 6 ? "_____" : w))
        .join(" ");
    }
    return "";
  }, [activeSentence.text, mode]);

  const resetSentenceState = useCallback(() => {
    stopSpeaking();
    setIsSpeaking(false);
    setUserInput("");
    setResult(null);
    setHintMode("none");
    setShowAnswer(false);
    setListens(0);
    setAttempts(0);
    startTimeRef.current = Date.now();
  }, []);

  const handleSelectLesson = (id: string) => {
    setSelectedLessonId(id);
    setSentenceIdx(0);
    resetSentenceState();
  };

  const playCurrent = useCallback(
    (customRate?: number) => {
      setListens((n) => n + 1);
      speakText(targetText, {
        accent,
        rate: customRate ?? rate,
        volume,
        onStart: () => setIsSpeaking(true),
        onEnd: () => {
          setIsSpeaking(false);
          if (loopRef.current) {
            window.setTimeout(() => {
              if (loopRef.current) playCurrent(customRate);
            }, 900);
          }
        },
        onError: () => setIsSpeaking(false),
      });
    },
    [targetText, accent, rate, volume]
  );

  // Keyboard shortcuts (Ctrl+Space play, Alt+R replay, Ctrl+Enter check)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey && e.key.toLowerCase() === "r") {
        e.preventDefault();
        playCurrent();
      } else if (e.ctrlKey && e.code === "Space") {
        e.preventDefault();
        if (isSpeaking) {
          stopSpeaking();
          setIsSpeaking(false);
        } else {
          playCurrent();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isSpeaking, playCurrent]);

  const handleCheck = () => {
    if (!userInput.trim()) {
      toast("Hãy nhập nội dung bạn nghe được trước khi chấm nhé!", "info");
      return;
    }
    const evaluated = evaluateDictation(targetText, userInput);
    setResult(evaluated);
    setAttempts((n) => n + 1);
    const durationSec = Math.max(5, Math.round((Date.now() - startTimeRef.current) / 1000));
    recordDictationAttempt({
      lessonId: activeLesson.id,
      sentenceId: mode === "paragraph" ? `${activeLesson.id}-para` : activeSentence.id,
      accuracy: evaluated.accuracy,
      listens: Math.max(1, listens),
      attempts: attempts + 1,
      durationSec,
      userInput,
      isPerfect: evaluated.isPerfect,
    });

    if (evaluated.isPerfect) {
      toast("Xuất sắc! Chính xác 100%!", "success");
      if (settings.autoPlayNextSentence && mode !== "paragraph" && sentenceIdx < activeLesson.sentences.length - 1) {
        window.setTimeout(() => {
          setSentenceIdx((i) => i + 1);
          resetSentenceState();
        }, 1600);
      }
    } else if (evaluated.accuracy < 75) {
      logMistake({
        questionId: `dict_${activeSentence.id}`,
        part: 0,
        category: evaluated.typoCount > evaluated.missingCount ? "Sai chính tả" : "Nghe nhầm",
        prompt: `Nghe chép: ${activeLesson.title} (Câu ${sentenceIdx + 1})`,
        userAnswer: userInput,
        correctAnswer: targetText,
        explanation: `${activeSentence.translation} — ${activeSentence.grammarNote}`,
      });
    }
  };

  const handleSaveVocabNote = () => {
    const firstKey = activeSentence.vocabNote.split(":")[0]?.trim();
    const word = firstKey?.split(" ")[0]?.replace(/[^a-zA-Z-]/g, "") || "";
    if (!word) return;
    const res = addCustomVocab({
      word,
      pos: "TOEIC",
      ukIpa: "",
      meaning: activeSentence.vocabNote,
      example: activeSentence.text,
      translation: activeSentence.translation,
      wordFamily: [],
      collocations: [],
      synonyms: [],
      antonyms: [],
      topic: activeLesson.topic,
      setName: "Nghe chép chính tả",
      note: `Từ bài: ${activeLesson.title}`,
      favorite: false,
      source: "Lưu từ Dictation",
    });
    toast(res.ok ? `Đã lưu "${word}" vào Sổ tay từ vựng!` : res.error || "Đã tồn tại", res.ok ? "success" : "info");
  };

  const weakSentenceIds = new Set(
    dictationAttempts.filter((a) => a.accuracy < 80).map((a) => a.sentenceId)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
            <Headphones className="h-7 w-7 text-primary" />
            Nghe chép chính tả (Dictation)
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Chấm bài theo từng từ bằng thuật toán Levenshtein Distance · Phím tắt: <kbd className="rounded bg-muted px-1.5 py-0.5 text-[11px] font-mono">Alt+R</kbd> phát lại · <kbd className="rounded bg-muted px-1.5 py-0.5 text-[11px] font-mono">Ctrl+Space</kbd> phát/dừng.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Cỡ chữ:</span>
          {[14, 16, 18, 20].map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => updateSettings({ fontSize: sz })}
              className={cn(
                "rounded-lg border px-2 py-1 text-xs font-bold",
                settings.fontSize === sz ? "border-primary bg-primary text-white" : "border-border hover:bg-muted"
              )}
            >
              {sz}
            </button>
          ))}
        </div>
      </div>

      {/* Filters & Lesson Picker */}
      <div className="grid lg:grid-cols-12 gap-5">
        <Card className="lg:col-span-4 p-4 space-y-3 h-fit">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setLevelFilter(0)}
              className={cn("rounded-lg px-2.5 py-1 text-xs font-bold", levelFilter === 0 ? "bg-primary text-white" : "bg-muted text-muted-foreground")}
            >
              Tất cả
            </button>
            {[1, 2, 3, 4, 5].map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={cn("rounded-lg px-2.5 py-1 text-xs font-bold", levelFilter === lvl ? "bg-primary text-white" : "bg-muted text-muted-foreground")}
              >
                Lv.{lvl}
              </button>
            ))}
          </div>

          <select
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value)}
            className="w-full rounded-xl border border-input bg-background px-3 py-2 text-xs font-medium"
          >
            <option value="all">Tất cả chủ đề ({DICTATION_LESSONS.length} bài)</option>
            {DICTATION_TOPICS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>

          <div className="max-h-[420px] overflow-y-auto space-y-2 pr-1">
            {filteredLessons.map((lesson) => {
              const isSelected = lesson.id === activeLesson.id;
              const bestAttempt = dictationAttempts
                .filter((a) => a.lessonId === lesson.id)
                .reduce((max, a) => Math.max(max, a.accuracy), 0);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => handleSelectLesson(lesson.id)}
                  className={cn(
                    "w-full rounded-xl border p-3 text-left transition-all",
                    isSelected ? "border-primary bg-primary/10" : "border-border hover:bg-muted"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold text-primary">Lv.{lesson.level} · {lesson.topic}</span>
                    {bestAttempt > 0 && (
                      <Badge variant={bestAttempt === 100 ? "success" : "secondary"}>
                        {bestAttempt}%
                      </Badge>
                    )}
                  </div>
                  <div className="mt-1 font-bold text-sm text-foreground">{lesson.title}</div>
                  <div className="text-[11px] text-muted-foreground mt-0.5">{lesson.sentences.length} câu</div>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Active Practice Area */}
        <div className="lg:col-span-8 space-y-4">
          <Card className="p-5 sm:p-6 space-y-5">
            {/* Lesson Header + Modes */}
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge>{DICTATION_LEVEL_LABELS[activeLesson.level]}</Badge>
                  <Badge variant="secondary">{activeLesson.topic}</Badge>
                  {mode !== "paragraph" && weakSentenceIds.has(activeSentence.id) && (
                    <Badge variant="warning">Câu cần luyện lại</Badge>
                  )}
                </div>
                <h2 className="mt-2 font-heading text-xl font-extrabold">{activeLesson.title}</h2>
                <p className="text-xs text-muted-foreground mt-0.5">{activeLesson.description}</p>
              </div>
              <div className="text-xs font-mono text-muted-foreground">
                {mode === "paragraph" ? "Toàn đoạn" : `Câu ${sentenceIdx + 1} / ${activeLesson.sentences.length}`}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { id: "full", label: "Full Dictation" },
                { id: "blank", label: "Fill in the Blank" },
                { id: "keyword", label: "Keyword Listening" },
                { id: "paragraph", label: "Paragraph" },
                { id: "challenge", label: "Challenge Mode" },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setMode(m.id as PracticeMode);
                    setResult(null);
                    setShowAnswer(false);
                  }}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
                    mode === m.id ? "border-primary bg-primary text-white" : "border-border hover:bg-muted"
                  )}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* Audio Player Panel */}
            <div className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 p-4 space-y-4">
              {/* Animated Waveform */}
              <div className="flex items-center justify-center gap-1 h-10" aria-hidden="true">
                {Array.from({ length: 24 }, (_, i) => (
                  <div
                    key={i}
                    className={cn(
                      "w-1.5 rounded-full transition-all duration-300",
                      isSpeaking ? "gradient-bg animate-pulse" : "bg-primary/25"
                    )}
                    style={{
                      height: isSpeaking ? `${22 + ((i * 19) % 70)}%` : `${18 + ((i * 13) % 30)}%`,
                      animationDelay: `${i * 50}ms`,
                    }}
                  />
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  disabled={mode === "paragraph" || sentenceIdx === 0}
                  onClick={() => {
                    setSentenceIdx((i) => Math.max(0, i - 1));
                    resetSentenceState();
                  }}
                  aria-label="Câu trước"
                >
                  <SkipBack className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => playCurrent(Math.max(0.5, rate - 0.15))}
                  aria-label="Nghe chậm hơn"
                  title="Nghe chậm lại"
                >
                  <Rewind className="h-4 w-4" />
                </Button>
                <Button
                  variant="gradient"
                  size="lg"
                  onClick={() => {
                    if (isSpeaking) {
                      stopSpeaking();
                      setIsSpeaking(false);
                    } else {
                      playCurrent();
                    }
                  }}
                >
                  {isSpeaking ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
                  {isSpeaking ? "Đang phát..." : "Nghe câu"}
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => playCurrent()}
                  aria-label="Phát lại"
                >
                  <RotateCcw className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => playCurrent(Math.min(1.5, rate + 0.15))}
                  aria-label="Nghe nhanh hơn"
                >
                  <FastForward className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  disabled={mode === "paragraph" || sentenceIdx >= activeLesson.sentences.length - 1}
                  onClick={() => {
                    setSentenceIdx((i) => Math.min(activeLesson.sentences.length - 1, i + 1));
                    resetSentenceState();
                  }}
                  aria-label="Câu tiếp theo"
                >
                  <SkipForward className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs pt-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-muted-foreground">Giọng:</span>
                  {VOICE_ACCENTS.map((a) => (
                    <button
                      key={a.code}
                      type="button"
                      onClick={() => setAccent(a.code)}
                      className={cn(
                        "rounded-lg border px-2 py-0.5 font-bold",
                        accent === a.code ? "border-primary bg-primary text-white" : "border-border bg-card"
                      )}
                    >
                      {a.short}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-muted-foreground">Tốc độ:</span>
                  {[0.5, 0.75, 1, 1.25, 1.5].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRate(r)}
                      className={cn(
                        "rounded-lg px-2 py-0.5 font-mono font-bold",
                        rate === r ? "bg-primary text-white" : "bg-card border border-border"
                      )}
                    >
                      {r}x
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setLoop((v) => !v)}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 font-bold",
                      loop ? "border-primary bg-primary/15 text-primary" : "border-border bg-card"
                    )}
                  >
                    <Repeat className="h-3 w-3" /> Lặp
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <Volume2 className="h-3.5 w-3.5 text-muted-foreground" />
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.1}
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    className="w-20 accent-indigo-500"
                    aria-label="Âm lượng giọng đọc"
                  />
                </div>
              </div>
              <p className="text-[10px] text-center text-muted-foreground">
                Audio nguồn: Web Speech API ({accent}) — tự động hạ nhỏ nhạc nền qua Audio Priority Manager khi đang phát.
              </p>
            </div>

            {/* Masked Prompt for Fill-in-the-blank / Keyword */}
            {(mode === "blank" || mode === "keyword") && (
              <div className="rounded-xl border border-border bg-muted/50 p-3.5 study-text font-medium">
                {maskedPrompt}
              </div>
            )}

            {/* User Input */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground">
                Nhập nội dung bạn nghe được (bỏ qua khác biệt hoa/thường & dấu câu):
              </label>
              <Textarea
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.ctrlKey && e.key === "Enter") {
                    e.preventDefault();
                    handleCheck();
                  }
                }}
                placeholder="Gõ câu tiếng Anh bạn nghe được ở đây... (Ctrl + Enter để chấm bài)"
                className="study-text min-h-[100px]"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-2">
                {mode !== "challenge" && (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setHintMode((m) => (m === "count" ? "none" : "count"))}
                    >
                      <Lightbulb className="h-3.5 w-3.5" /> Gợi ý số từ
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setHintMode((m) => (m === "letters" ? "none" : "letters"))}
                    >
                      <Sparkles className="h-3.5 w-3.5" /> Chữ cái đầu
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setShowAnswer((v) => !v)}>
                      <Eye className="h-3.5 w-3.5" /> {showAnswer ? "Ẩn đáp án" : "Hiện đáp án"}
                    </Button>
                  </>
                )}
              </div>
              <Button variant="gradient" onClick={handleCheck}>
                <CheckCircle2 className="h-4 w-4" /> Chấm bài thông minh
              </Button>
            </div>

            {/* Hints / Reveal */}
            {hintMode === "count" && (
              <div className="rounded-xl bg-primary/10 border border-primary/20 p-3 text-xs font-semibold text-primary">
                Câu này có <strong>{tokenizeSentence(targetText).length} từ</strong>.
              </div>
            )}
            {hintMode === "letters" && (
              <div className="rounded-xl bg-primary/10 border border-primary/20 p-3 text-xs font-mono tracking-wide text-foreground">
                {buildFirstLetterHint(targetText)}
              </div>
            )}
            {showAnswer && (
              <div className="rounded-xl bg-muted border border-border p-4 space-y-1.5 text-sm">
                <div className="font-bold text-foreground study-text">{targetText}</div>
                <div className="text-xs text-muted-foreground">Dịch: {activeSentence.translation}</div>
                <div className="text-xs text-primary">Từ vựng: {activeSentence.vocabNote}</div>
                <div className="text-xs text-muted-foreground">Ngữ pháp: {activeSentence.grammarNote}</div>
                <Button variant="outline" size="sm" className="mt-2" onClick={handleSaveVocabNote}>
                  <BookmarkPlus className="h-3.5 w-3.5" /> Lưu từ vào Sổ tay
                </Button>
              </div>
            )}

            {/* Diff Result Viewer */}
            {result && (
              <div className="rounded-2xl border border-border bg-background p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-heading text-xl font-extrabold text-primary">
                      Độ chính xác: {result.accuracy}%
                    </span>
                    {result.isPerfect && <Badge variant="success">Hoàn hảo 100%!</Badge>}
                  </div>
                  <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                    <span>Đúng: <strong className="text-success">{result.exactMatches}</strong></span>
                    <span>Sai chính tả: <strong className="text-destructive">{result.typoCount}</strong></span>
                    <span>Thiếu: <strong className="text-warning">{result.missingCount}</strong></span>
                    <span>Thừa: <strong>{result.extraCount}</strong></span>
                    <span>Lượt nghe: <strong>{listens}</strong></span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 leading-loose">
                  {result.tokens.map((tok, i) => {
                    if (tok.status === "correct") {
                      return (
                        <span key={i} className="rounded-lg bg-success/15 px-2.5 py-1 text-sm font-semibold text-success">
                          {tok.expected}
                        </span>
                      );
                    }
                    if (tok.status === "typo") {
                      return (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1 rounded-lg bg-destructive/15 px-2.5 py-1 text-sm font-semibold text-destructive"
                        >
                          <span className="line-through">{tok.actual}</span>
                          <span className="text-foreground">→ {tok.expected}</span>
                        </span>
                      );
                    }
                    if (tok.status === "missing") {
                      return (
                        <span
                          key={i}
                          className="rounded-lg border border-warning/40 bg-warning/15 px-2.5 py-1 text-sm font-semibold text-warning"
                        >
                          [thiếu: {tok.expected}]
                        </span>
                      );
                    }
                    return (
                      <span
                        key={i}
                        className="rounded-lg bg-muted px-2.5 py-1 text-sm font-semibold text-muted-foreground line-through"
                      >
                        {tok.actual}
                      </span>
                    );
                  })}
                </div>

                <div className="text-xs text-muted-foreground border-t border-border pt-3 space-y-1">
                  <div><strong>Dịch nghĩa:</strong> {activeSentence.translation}</div>
                  <div><strong>Giải thích ngữ pháp:</strong> {activeSentence.grammarNote}</div>
                  <div className="flex gap-2 pt-2">
                    <Button variant="outline" size="sm" onClick={handleSaveVocabNote}>
                      <BookmarkPlus className="h-3.5 w-3.5" /> Lưu từ mới
                    </Button>
                    {!result.isPerfect && (
                      <Button variant="outline" size="sm" onClick={() => setResult(null)}>
                        Luyện lại câu này
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </Card>

          {/* Recent History */}
          {dictationAttempts.length > 0 && (
            <Card className="p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <History className="h-3.5 w-3.5" /> Lịch sử nghe chép gần đây
              </div>
              <div className="grid sm:grid-cols-2 gap-2">
                {dictationAttempts.slice(0, 4).map((a) => {
                  const l = DICTATION_LESSONS.find((x) => x.id === a.lessonId);
                  return (
                    <div key={a.id} className="rounded-xl border border-border p-2.5 flex items-center justify-between text-xs">
                      <div className="min-w-0">
                        <div className="font-bold truncate">{l?.title ?? a.lessonId}</div>
                        <div className="text-[11px] text-muted-foreground">{a.date} · {a.listens} lượt nghe</div>
                      </div>
                      <Badge variant={a.accuracy === 100 ? "success" : a.accuracy >= 75 ? "default" : "warning"}>
                        {a.accuracy}%
                      </Badge>
                    </div>
                  );
                })}
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
