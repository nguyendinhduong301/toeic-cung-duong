"use client";

import React, { useEffect, useState } from "react";
import { Award, Timer, ShieldAlert, CheckCircle2, Play } from "lucide-react";
import { FULL_TEST_BLUEPRINT, TOEIC_QUESTIONS } from "@/data/toeic-questions";
import { useAppStore } from "@/store/useAppStore";
import { useMusicStore } from "@/store/useMusicStore";
import { estimateToeicScore } from "@/lib/scoring";
import { formatTime } from "@/lib/utils";
import { Card, Button, Badge } from "@/components/ui/primitives";
import { ConfirmModal } from "@/components/shared/EmptyState";
import { ToeicQuestionCard } from "@/components/shared/ToeicQuestionCard";
import { useToast } from "@/components/ui/toast";

export default function FullTestPage() {
  const { toast } = useToast();
  const { recordTestAttempt, recordQuestionAnswer, logMistake } = useAppStore();
  const stopForExam = useMusicStore((s) => s.stopForExam);

  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [remainingSec, setRemainingSec] = useState(120 * 60);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flags, setFlags] = useState<Record<string, boolean>>({});
  const [activeIndex, setActiveIndex] = useState(0);

  const examQuestions = TOEIC_QUESTIONS;

  useEffect(() => {
    if (!started || submitted) return;
    const id = window.setInterval(() => {
      setRemainingSec((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [started, submitted]);

  const handleStart = () => {
    stopForExam();
    setStarted(true);
    setSubmitted(false);
    setAnswers({});
    setFlags({});
    setActiveIndex(0);
    setRemainingSec(45 * 60);
    toast("Chế độ thi nghiêm túc đã bật: Nhạc nền & AI gợi ý đã tạm khóa.", "info");
  };

  const finalizeExam = () => {
    setConfirmSubmit(false);
    setSubmitted(true);
    let lC = 0, lT = 0, rC = 0, rT = 0;
    const partMap: Record<string, { correct: number; total: number }> = {};

    examQuestions.forEach((q) => {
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
      title: "Full Test Simulator (bộ câu gốc mô phỏng)",
      kind: "full",
      durationSec: Math.max(30, 45 * 60 - remainingSec),
      listeningCorrect: lC,
      listeningTotal: lT,
      readingCorrect: rC,
      readingTotal: rT,
      partBreakdown: partMap,
      estimatedTotal: est?.total ?? 0,
    });
    toast("Đã nộp bài Full Test Simulator!", "success");
  };

  if (!started) {
    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
            <Award className="h-7 w-7 text-primary" />
            Full Test Simulator
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Cấu trúc chuẩn bài thi Listening & Reading 200 câu / 120 phút. Trong chế độ thi nghiêm túc, nhạc nền và Dương AI được khóa tự động.
          </p>
        </div>

        <Card className="p-6 space-y-4">
          <div className="flex items-start gap-3 rounded-2xl bg-warning/10 border border-warning/30 p-4 text-xs text-foreground">
            <ShieldAlert className="h-5 w-5 text-warning shrink-0" />
            <div>
              <strong>Ghi chú minh bạch về dữ liệu đề mẫu:</strong> Bộ câu hỏi gốc tự biên soạn hiện có sẵn{" "}
              <strong>{examQuestions.length} câu hỏi đầy đủ Part 1–7</strong> (không sao chép ETS). Giao diện, đồng hồ, bảng điều hướng câu hỏi, đánh dấu xem lại, khóa AI/nhạc nền và bảng quy đổi điểm ước tính đã hoàn thiện sẵn sàng để Admin nạp đủ 200 câu thực tế qua Supabase/CSV.
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {FULL_TEST_BLUEPRINT.map((b) => (
              <div key={b.part} className="rounded-xl border border-border bg-background p-3">
                <div className="text-xs font-bold text-primary">Part {b.part} · {b.section}</div>
                <div className="text-sm font-semibold mt-0.5">{b.label}</div>
                <div className="text-[11px] text-muted-foreground">Chuẩn đề: {b.officialCount} câu</div>
              </div>
            ))}
          </div>

          <Button variant="gradient" size="lg" onClick={handleStart}>
            <Play className="h-4 w-4" /> Bắt đầu phiên thi nghiêm túc
          </Button>
        </Card>
      </div>
    );
  }

  const currentQ = examQuestions[activeIndex];
  const lC = examQuestions.filter((q) => q.section === "Listening" && answers[q.id] === q.correctIndex).length;
  const lT = examQuestions.filter((q) => q.section === "Listening").length;
  const rC = examQuestions.filter((q) => q.section === "Reading" && answers[q.id] === q.correctIndex).length;
  const rT = examQuestions.filter((q) => q.section === "Reading").length;
  const est = estimateToeicScore({ listeningCorrect: lC, listeningTotal: lT, readingCorrect: rC, readingTotal: rT });

  return (
    <div className="space-y-5">
      <Card className="p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-bold text-sm">Full Test Simulator — Chế độ nghiêm túc</div>
          <div className="text-xs text-muted-foreground">
            Đã trả lời {Object.keys(answers).length}/{examQuestions.length} câu · Đã đánh dấu {Object.values(flags).filter(Boolean).length}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant={remainingSec < 120 ? "destructive" : "default"}>
            <Timer className="h-3.5 w-3.5" /> {formatTime(remainingSec)}
          </Badge>
          {!submitted ? (
            <Button variant="gradient" size="sm" onClick={() => setConfirmSubmit(true)}>
              <CheckCircle2 className="h-4 w-4" /> Nộp bài
            </Button>
          ) : (
            <Button variant="outline" size="sm" onClick={() => setStarted(false)}>Thoát</Button>
          )}
        </div>
      </Card>

      {submitted && (
        <Card className="p-6 bg-primary/10 border-primary/25 grid sm:grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-xs text-muted-foreground">Listening ước tính</div>
            <div className="font-heading text-3xl font-extrabold text-primary">{est?.listening ?? 0}</div>
            <div className="text-xs">{lC}/{lT} câu đúng</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Reading ước tính</div>
            <div className="font-heading text-3xl font-extrabold text-secondary">{est?.reading ?? 0}</div>
            <div className="text-xs">{rC}/{rT} câu đúng</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Tổng TOEIC ước tính*</div>
            <div className="font-heading text-3xl font-extrabold text-foreground">{est?.total ?? 0}</div>
            <div className="text-[10px] text-muted-foreground">*Chỉ mang tính tham khảo</div>
          </div>
        </Card>
      )}

      <div className="grid lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8">
          <ToeicQuestionCard
            question={currentQ}
            index={activeIndex}
            selected={answers[currentQ.id]}
            showResult={submitted}
            examMode={!submitted}
            flagged={Boolean(flags[currentQ.id])}
            onToggleFlag={() => setFlags((f) => ({ ...f, [currentQ.id]: !f[currentQ.id] }))}
            onSelect={(oi) => {
              if (!submitted) setAnswers((p) => ({ ...p, [currentQ.id]: oi }));
            }}
          />
          <div className="mt-4 flex justify-between">
            <Button variant="outline" disabled={activeIndex === 0} onClick={() => setActiveIndex((i) => i - 1)}>
              Câu trước
            </Button>
            <Button
              variant="default"
              disabled={activeIndex >= examQuestions.length - 1}
              onClick={() => setActiveIndex((i) => i + 1)}
            >
              Câu tiếp
            </Button>
          </div>
        </div>

        <Card className="lg:col-span-4 p-4 h-fit space-y-3">
          <h2 className="font-bold text-sm">Bảng điều hướng câu hỏi</h2>
          <div className="grid grid-cols-6 gap-1.5">
            {examQuestions.map((q, i) => {
              const done = answers[q.id] !== undefined;
              const flg = Boolean(flags[q.id]);
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  className={`h-9 rounded-lg text-xs font-bold border transition-all ${
                    i === activeIndex
                      ? "border-primary ring-2 ring-primary/30"
                      : flg
                      ? "border-warning bg-warning/20 text-warning"
                      : done
                      ? "border-success/40 bg-success/15 text-success"
                      : "border-border bg-background text-muted-foreground"
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </Card>
      </div>

      <ConfirmModal
        open={confirmSubmit}
        title="Xác nhận nộp bài?"
        description={`Bạn đã trả lời ${Object.keys(answers).length}/${examQuestions.length} câu. Sau khi nộp, bạn sẽ xem được đáp án và điểm ước tính.`}
        confirmLabel="Nộp bài ngay"
        onCancel={() => setConfirmSubmit(false)}
        onConfirm={finalizeExam}
      />
    </div>
  );
}
