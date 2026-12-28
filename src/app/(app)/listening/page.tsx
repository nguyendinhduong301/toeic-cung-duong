"use client";

import React, { useMemo, useState } from "react";
import { Volume2 } from "lucide-react";
import { TOEIC_QUESTIONS, type ToeicPart } from "@/data/toeic-questions";
import { useAppStore } from "@/store/useAppStore";
import { ToeicQuestionCard } from "@/components/shared/ToeicQuestionCard";
import { cn } from "@/lib/utils";

export default function ListeningPage() {
  const { recordQuestionAnswer, logMistake, awardXp } = useAppStore();
  const [partFilter, setPartFilter] = useState<ToeicPart | 0>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const questions = useMemo(
    () =>
      TOEIC_QUESTIONS.filter(
        (q) => q.section === "Listening" && (partFilter === 0 || q.part === partFilter)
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
    awardXp(`ans_${qId}`, ok ? 10 : 3, `Luyện Listening Part ${q.part}`);
    if (!ok) {
      logMistake({
        questionId: q.id,
        part: q.part,
        category: "Nghe nhầm",
        prompt: q.prompt,
        userAnswer: String.fromCharCode(65 + oi),
        correctAnswer: String.fromCharCode(65 + q.correctIndex),
        explanation: q.explanation,
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
            <Volume2 className="h-7 w-7 text-primary" />
            TOEIC Listening (Parts 1 – 4)
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Luyện từng Part kèm audio Web Speech đa giọng (US/UK/CA/AU). Transcript chỉ hiện sau khi trả lời.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[0, 1, 2, 3, 4].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPartFilter(p as ToeicPart | 0)}
              className={cn(
                "rounded-xl px-3 py-1.5 text-xs font-bold border transition-colors",
                partFilter === p ? "bg-primary text-white border-primary" : "bg-card border-border hover:bg-muted"
              )}
            >
              {p === 0 ? "Tất cả" : `Part ${p}`}
            </button>
          ))}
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
            onSelect={(oi) => handleSelect(q.id, oi)}
          />
        ))}
      </div>
    </div>
  );
}
