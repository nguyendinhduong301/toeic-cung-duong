"use client";

import React, { useMemo, useState } from "react";
import { FileText } from "lucide-react";
import { TOEIC_QUESTIONS, type ToeicPart } from "@/data/toeic-questions";
import { useAppStore } from "@/store/useAppStore";
import { ToeicQuestionCard } from "@/components/shared/ToeicQuestionCard";
import { cn } from "@/lib/utils";

export default function ReadingPage() {
  const { settings, updateSettings, recordQuestionAnswer, logMistake, awardXp } = useAppStore();
  const [partFilter, setPartFilter] = useState<ToeicPart | 0>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flags, setFlags] = useState<Record<string, boolean>>({});

  const questions = useMemo(
    () =>
      TOEIC_QUESTIONS.filter(
        (q) => q.section === "Reading" && (partFilter === 0 || q.part === partFilter)
      ),
    [partFilter]
  );

  const handleSelect = (qId: string, oi: number) => {
    if (answers[qId] !== undefined) return;
    const q = TOEIC_QUESTIONS.find((x) => x.id === qId);
    if (!q) return;
    setAnswers((prev) => ({ ...prev, [qId]: oi }));
    const ok = oi === q.correctIndex;
    recordQuestionAnswer(q.part, ok);
    awardXp(`ans_${qId}`, ok ? 10 : 3, `Luyện Reading Part ${q.part}`);
    if (!ok) {
      logMistake({
        questionId: q.id,
        part: q.part,
        category: q.part === 5 ? "Sai ngữ pháp" : "Đọc không kỹ",
        prompt: q.prompt,
        userAnswer: `${String.fromCharCode(65 + oi)}. ${q.options[oi]}`,
        correctAnswer: `${String.fromCharCode(65 + q.correctIndex)}. ${q.options[q.correctIndex]}`,
        explanation: q.explanation,
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
            <FileText className="h-7 w-7 text-primary" />
            TOEIC Reading (Parts 5 – 7)
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Mẹo: Bôi đen bất kỳ từ tiếng Anh nào trong câu hỏi/đoạn văn để tra cứu nhanh IPA Anh-Anh và lưu vào sổ tay!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex gap-1">
            {[0, 5, 6, 7].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPartFilter(p as ToeicPart | 0)}
                className={cn(
                  "rounded-xl px-3 py-1.5 text-xs font-bold border",
                  partFilter === p ? "bg-primary text-white border-primary" : "bg-card border-border hover:bg-muted"
                )}
              >
                {p === 0 ? "Tất cả" : `Part ${p}`}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1 pl-2 border-l border-border">
            {[14, 16, 18, 20].map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => updateSettings({ fontSize: sz })}
                className={cn(
                  "rounded-lg px-2 py-1 text-xs font-bold border",
                  settings.fontSize === sz ? "bg-primary text-white border-primary" : "bg-card border-border"
                )}
              >
                A{sz === 14 ? "-" : sz === 16 ? "" : sz === 18 ? "+" : "++"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-5">
        {questions.map((q, idx) => (
          <ToeicQuestionCard
            key={q.id}
            question={q}
            index={idx}
            selected={answers[q.id]}
            showResult={answers[q.id] !== undefined}
            flagged={Boolean(flags[q.id])}
            onToggleFlag={() => setFlags((f) => ({ ...f, [q.id]: !f[q.id] }))}
            onSelect={(oi) => handleSelect(q.id, oi)}
          />
        ))}
      </div>
    </div>
  );
}
