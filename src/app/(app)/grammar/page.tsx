"use client";

import React, { useState } from "react";
import { GraduationCap, CheckCircle2, Circle } from "lucide-react";
import { GRAMMAR_LESSONS } from "@/data/grammar";
import { useAppStore } from "@/store/useAppStore";
import { Card, Badge, Button, Progress } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";

export default function GrammarPage() {
  const { toast } = useToast();
  const { completedGrammarIds, toggleGrammarComplete, awardXp } = useAppStore();
  const [selectedId, setSelectedId] = useState(GRAMMAR_LESSONS[0].id);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const active = GRAMMAR_LESSONS.find((g) => g.id === selectedId) ?? GRAMMAR_LESSONS[0];
  const progressPct = Math.round((completedGrammarIds.length / GRAMMAR_LESSONS.length) * 100);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
            <GraduationCap className="h-7 w-7 text-primary" />
            Thư viện Ngữ pháp TOEIC ({GRAMMAR_LESSONS.length} chuyên đề)
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Công thức, dấu hiệu nhận biết, bẫy thường gặp và bài tập kiểm tra nhanh cho từng chủ điểm.
          </p>
        </div>
        <div className="min-w-[180px]">
          <div className="flex justify-between text-xs mb-1 font-semibold">
            <span>Tiến độ hoàn thành</span>
            <span className="text-primary">{completedGrammarIds.length}/{GRAMMAR_LESSONS.length}</span>
          </div>
          <Progress value={progressPct} />
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-5">
        <Card className="lg:col-span-4 p-3 max-h-[640px] overflow-y-auto space-y-1">
          {GRAMMAR_LESSONS.map((g) => {
            const done = completedGrammarIds.includes(g.id);
            const activeItem = g.id === active.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setSelectedId(g.id)}
                className={cn(
                  "w-full flex items-center gap-2.5 rounded-xl p-2.5 text-left transition-colors",
                  activeItem ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                )}
              >
                {done ? (
                  <CheckCircle2 className={cn("h-4 w-4 shrink-0", activeItem ? "text-white" : "text-success")} />
                ) : (
                  <Circle className={cn("h-4 w-4 shrink-0", activeItem ? "text-white/70" : "text-muted-foreground")} />
                )}
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-bold truncate">{g.title}</div>
                  <div className={cn("text-[11px] truncate", activeItem ? "text-white/80" : "text-muted-foreground")}>
                    {g.vietnameseTitle}
                  </div>
                </div>
              </button>
            );
          })}
        </Card>

        <Card className="lg:col-span-8 p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex gap-2">
                <Badge>{active.level}</Badge>
                <Badge variant="secondary">{active.category}</Badge>
              </div>
              <h2 className="mt-2 font-heading text-2xl font-extrabold">{active.title}</h2>
              <p className="text-sm text-primary font-semibold">{active.vietnameseTitle}</p>
            </div>
            <Button
              variant={completedGrammarIds.includes(active.id) ? "secondary" : "gradient"}
              size="sm"
              onClick={() => {
                const already = completedGrammarIds.includes(active.id);
                toggleGrammarComplete(active.id);
                if (!already) {
                  awardXp(`gram_${active.id}`, 15, `Hoàn thành ngữ pháp ${active.title}`);
                  toast("Đã đánh dấu hoàn thành! +15 XP", "success");
                }
              }}
            >
              <CheckCircle2 className="h-4 w-4" />
              {completedGrammarIds.includes(active.id) ? "Đã hoàn thành" : "Đánh dấu hoàn thành"}
            </Button>
          </div>

          <p className="text-sm leading-relaxed">{active.summary}</p>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-primary/5 border border-primary/20 p-4 space-y-1.5">
              <div className="text-xs font-bold uppercase text-primary">Công thức cốt lõi</div>
              {active.formulas.map((f) => (
                <div key={f} className="text-xs font-mono bg-card rounded-lg px-2.5 py-1.5 border border-border">
                  {f}
                </div>
              ))}
            </div>
            <div className="rounded-2xl bg-muted/50 border border-border p-4 space-y-1.5">
              <div className="text-xs font-bold uppercase text-foreground">Dấu hiệu nhận biết</div>
              <ul className="list-disc pl-4 space-y-1 text-xs text-muted-foreground">
                {active.signals.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-bold uppercase text-muted-foreground">Ví dụ minh họa</div>
            {active.examples.map((ex) => (
              <div key={ex.en} className="rounded-xl border border-border p-3 text-sm">
                <div className="font-semibold">{ex.en}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{ex.vi}</div>
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-warning/30 bg-warning/10 p-3">
              <strong>Lỗi hay gặp:</strong> {active.commonMistakes.join(" ")}
            </div>
            <div className="rounded-xl border border-success/30 bg-success/10 p-3">
              <strong>Mẹo TOEIC:</strong> {active.toeicTip}
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-border">
            <h3 className="font-heading text-base font-bold">Bài tập thực hành nhanh</h3>
            {active.quizzes.map((qz) => {
              const picked = quizAnswers[qz.id];
              const answered = picked !== undefined;
              return (
                <div key={qz.id} className="rounded-2xl border border-border bg-background p-4 space-y-3">
                  <p className="text-sm font-semibold">{qz.question}</p>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {qz.options.map((o, oi) => (
                      <button
                        key={oi}
                        type="button"
                        onClick={() => setQuizAnswers((p) => ({ ...p, [qz.id]: oi }))}
                        className={cn(
                          "rounded-xl border px-3 py-2 text-left text-xs font-semibold",
                          !answered && "border-border hover:bg-muted",
                          answered && oi === qz.correctIndex && "border-success bg-success/15 text-success",
                          answered && picked === oi && oi !== qz.correctIndex && "border-destructive bg-destructive/15 text-destructive"
                        )}
                      >
                        {String.fromCharCode(65 + oi)}. {o}
                      </button>
                    ))}
                  </div>
                  {answered && (
                    <p className="text-xs text-muted-foreground">
                      <strong>Giải thích:</strong> {qz.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
