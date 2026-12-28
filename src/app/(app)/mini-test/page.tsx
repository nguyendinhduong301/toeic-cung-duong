"use client";

import React, { useEffect, useState } from "react";
import { ClipboardCheck, Timer, Play, CheckCircle2 } from "lucide-react";
import { MINI_TEST_PRESETS, TOEIC_QUESTIONS, type MiniTestPreset } from "@/data/toeic-questions";
import { useAppStore } from "@/store/useAppStore";
import { useMusicStore } from "@/store/useMusicStore";
import { estimateToeicScore } from "@/lib/scoring";
import { formatTime } from "@/lib/utils";
import { Card, Button, Badge } from "@/components/ui/primitives";
import { ToeicQuestionCard } from "@/components/shared/ToeicQuestionCard";
import { useToast } from "@/components/ui/toast";

export default function MiniTestPage() {
  const { toast } = useToast();
  const { recordTestAttempt, recordQuestionAnswer, logMistake } = useAppStore();
  const stopForExam = useMusicStore((s) => s.stopForExam);

  const [activePreset, setActivePreset] = useState<MiniTestPreset | null>(null);
  const [questions, setQuestions] = useState(TOEIC_QUESTIONS.slice(0, 10));
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [remainingSec, setRemainingSec] = useState(0);

  useEffect(() => {
    if (!activePreset || submitted) return;
    const id = window.setInterval(() => {
      setRemainingSec((s) => {
        if (s <= 1) {
          handleSubmit();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activePreset, submitted]);

  const startTest = (preset: MiniTestPreset) => {
    stopForExam();
    const pool = TOEIC_QUESTIONS.filter((q) => preset.parts.includes(q.part)).slice(0, preset.questionCount);
    setQuestions(pool);
    setAnswers({});
    setSubmitted(false);
    setRemainingSec(preset.minutes * 60);
    setActivePreset(preset);
    toast("Bắt đầu Mini Test — đã tạm tắt nhạc nền để tập trung.", "info");
  };

  const handleSubmit = () => {
    if (!activePreset || submitted) return;
    setSubmitted(true);
    let lC = 0, lT = 0, rC = 0, rT = 0;
    const partMap: Record<string, { correct: number; total: number }> = {};

    questions.forEach((q) => {
      const ok = answers[q.id] === q.correctIndex;
      recordQuestionAnswer(q.part, ok);
      const pk = String(q.part);
      partMap[pk] = {
        correct: (partMap[pk]?.correct ?? 0) + (ok ? 1 : 0),
        total: (partMap[pk]?.total ?? 0) + 1,
      };
      if (q.section === "Listening") { lT++; if (ok) lC++; }
      else { rT++; if (ok) rC++; }
      if (!ok) {
        logMistake({
          questionId: q.id,
          part: q.part,
          category: "Mắc bẫy đáp án",
          prompt: q.prompt,
          userAnswer: answers[q.id] !== undefined ? String.fromCharCode(65 + answers[q.id]) : "Bỏ trống",
          correctAnswer: String.fromCharCode(65 + q.correctIndex),
          explanation: q.explanation,
        });
      }
    });

    const est = estimateToeicScore({ listeningCorrect: lC, listeningTotal: lT, readingCorrect: rC, readingTotal: rT });
    recordTestAttempt({
      title: activePreset.title,
      kind: "mini",
      durationSec: Math.max(15, activePreset.minutes * 60 - remainingSec),
      listeningCorrect: lC,
      listeningTotal: lT,
      readingCorrect: rC,
      readingTotal: rT,
      partBreakdown: partMap,
      estimatedTotal: est?.total ?? 0,
    });
    toast("Đã nộp bài và lưu kết quả!", "success");
  };

  if (!activePreset) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
            <ClipboardCheck className="h-7 w-7 text-primary" />
            Mini Test bấm giờ
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Chọn bộ đề ngắn theo Part để rèn áp lực thời gian và tự động lưu lịch sử.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MINI_TEST_PRESETS.map((p) => (
            <Card key={p.id} className="p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge>{p.difficulty}</Badge>
                  <span className="text-xs font-mono text-muted-foreground">{p.minutes} phút</span>
                </div>
                <h2 className="mt-3 font-heading text-lg font-bold">{p.title}</h2>
                <p className="mt-1 text-xs text-muted-foreground">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {p.parts.map((pt) => (
                    <Badge key={pt} variant="secondary">Part {pt}</Badge>
                  ))}
                </div>
              </div>
              <Button variant="gradient" onClick={() => startTest(p)}>
                <Play className="h-4 w-4" /> Bắt đầu làm bài
              </Button>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  const correctTotal = questions.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <div className="space-y-5">
      <Card className="sticky top-20 z-10 p-4 flex flex-wrap items-center justify-between gap-3 bg-card/95 backdrop-blur-xl">
        <div>
          <div className="font-bold text-sm">{activePreset.title}</div>
          <div className="text-xs text-muted-foreground">
            Đã làm {Object.keys(answers).length}/{questions.length} câu
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant={remainingSec < 60 ? "destructive" : "default"}>
            <Timer className="h-3.5 w-3.5" /> {formatTime(remainingSec)}
          </Badge>
          {!submitted ? (
            <Button variant="gradient" size="sm" onClick={handleSubmit}>
              <CheckCircle2 className="h-4 w-4" /> Nộp bài
            </Button>
          ) : (
            <Button variant="outline" size="sm" onClick={() => setActivePreset(null)}>
              Chọn đề khác
            </Button>
          )}
        </div>
      </Card>

      {submitted && (
        <Card className="p-5 bg-primary/10 border-primary/25 text-center space-y-1">
          <div className="font-heading text-2xl font-extrabold text-primary">
            Kết quả: {correctTotal} / {questions.length} câu đúng ({Math.round((correctTotal / Math.max(1, questions.length)) * 100)}%)
          </div>
          <p className="text-xs text-muted-foreground">
            Đây là điểm mô phỏng tham khảo. Các câu làm sai đã được lưu tự động vào Sổ tay lỗi sai.
          </p>
        </Card>
      )}

      <div className="space-y-5">
        {questions.map((q, idx) => (
          <ToeicQuestionCard
            key={q.id}
            question={q}
            index={idx}
            selected={answers[q.id]}
            showResult={submitted}
            examMode={!submitted}
            onSelect={(oi) => {
              if (!submitted) setAnswers((p) => ({ ...p, [q.id]: oi }));
            }}
          />
        ))}
      </div>
    </div>
  );
}
