"use client";

import React, { useState } from "react";
import { Flag, Sparkles, CheckCircle2, XCircle, AlertTriangle } from "lucide-react";
import type { ToeicQuestion } from "@/data/toeic-questions";
import { useAppStore } from "@/store/useAppStore";
import { Card, Badge, Button } from "@/components/ui/primitives";
import { AudioSpeakButton } from "@/components/shared/AudioSpeakButton";
import { SceneIllustration } from "@/components/shared/SceneIllustration";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

export function ToeicQuestionCard({
  question,
  index,
  selected,
  onSelect,
  showResult,
  examMode = false,
  flagged = false,
  onToggleFlag,
}: {
  question: ToeicQuestion;
  index?: number;
  selected?: number;
  onSelect: (optionIndex: number) => void;
  showResult: boolean;
  examMode?: boolean;
  flagged?: boolean;
  onToggleFlag?: () => void;
}) {
  const { toast } = useToast();
  const addContentReport = useAppStore((s) => s.addContentReport);
  const [aiReply, setAiReply] = useState<string>("");
  const [aiLoading, setAiLoading] = useState(false);

  const isCorrect = selected === question.correctIndex;

  const askAiExplain = async () => {
    setAiLoading(true);
    try {
      const ctx = `Câu hỏi Part ${question.part}: ${question.prompt}\nLựa chọn: ${question.options
        .map((o, i) => `${String.fromCharCode(65 + i)}. ${o} (${question.optionTranslations[i] || ""})`)
        .join(" | ")}\nĐáp án đúng đã kiểm duyệt: ${String.fromCharCode(65 + question.correctIndex)}\nDịch câu: ${question.translation}\nGiải thích gốc: ${question.explanation}\nĐiểm ngữ pháp: ${question.grammarPoint || "Ngữ cảnh"}\nMẹo TOEIC: ${question.toeicTip || ""}`;
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "explain",
          message: `Giải thích chi tiết câu hỏi TOEIC Part ${question.part} này cho người Việt mất gốc.`,
          context: ctx,
        }),
      });
      const data = await res.json();
      setAiReply(data.reply || "");
    } catch {
      toast("Không gọi được Dương AI lúc này.", "error");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <Card className="p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {typeof index === "number" && (
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-primary text-white text-xs font-bold">
              {index + 1}
            </span>
          )}
          <Badge>Part {question.part}</Badge>
          <Badge variant="secondary">{question.topic}</Badge>
          <Badge variant="secondary">{question.difficulty}</Badge>
          <span className="text-[10px] text-muted-foreground">{question.contentLabel}</span>
        </div>
        <div className="flex items-center gap-1.5">
          {onToggleFlag && (
            <Button variant={flagged ? "default" : "ghost"} size="sm" onClick={onToggleFlag}>
              <Flag className="h-3.5 w-3.5" /> {flagged ? "Đã đánh dấu" : "Xem lại"}
            </Button>
          )}
          {!examMode && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                addContentReport("question", question.id, "Cần kiểm tra lại câu hỏi/đáp án");
                toast("Đã gửi báo lỗi tới Admin!", "info");
              }}
              title="Báo lỗi câu hỏi"
            >
              <AlertTriangle className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </div>

      {question.sceneKey && <SceneIllustration sceneKey={question.sceneKey} />}

      {question.passageText && (
        <div className="rounded-2xl border border-border bg-muted/40 p-4 space-y-2">
          {question.passageTitle && <div className="text-xs font-bold text-primary uppercase">{question.passageTitle}</div>}
          <p className="whitespace-pre-line study-text text-foreground">{question.passageText}</p>
        </div>
      )}

      {question.audioTranscript && (
        <div className="flex flex-wrap items-center gap-2 rounded-xl bg-primary/10 border border-primary/20 p-3">
          <AudioSpeakButton
            text={question.audioTranscript}
            accent={question.accent || "en-US"}
            size="md"
            label="Phát audio Listening"
          />
          <span className="text-xs text-muted-foreground">
            Giọng {question.accent || "en-US"} · Audio Priority tự giảm nhạc nền khi phát
          </span>
        </div>
      )}

      <p className="font-semibold study-text text-foreground">{question.prompt}</p>

      <div className="grid sm:grid-cols-2 gap-2.5">
        {question.options.map((opt, oi) => {
          const picked = selected === oi;
          const isRightOpt = oi === question.correctIndex;
          return (
            <button
              key={oi}
              type="button"
              disabled={showResult && examMode}
              onClick={() => onSelect(oi)}
              className={cn(
                "flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all",
                !showResult && picked && "border-primary bg-primary/10 text-primary font-bold",
                !showResult && !picked && "border-border bg-background hover:bg-muted",
                showResult && isRightOpt && "border-success bg-success/15 text-success font-bold",
                showResult && picked && !isRightOpt && "border-destructive bg-destructive/15 text-destructive font-bold",
                showResult && !picked && !isRightOpt && "border-border opacity-70"
              )}
            >
              <span>
                <strong>{String.fromCharCode(65 + oi)}.</strong> {opt}
              </span>
              {showResult && isRightOpt && <CheckCircle2 className="h-4 w-4 text-success shrink-0" />}
              {showResult && picked && !isRightOpt && <XCircle className="h-4 w-4 text-destructive shrink-0" />}
            </button>
          );
        })}
      </div>

      {showResult && !examMode && (
        <div className="rounded-2xl border border-border bg-muted/40 p-4 space-y-2 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant={isCorrect ? "success" : "destructive"}>
              {isCorrect ? "Bạn trả lời đúng!" : `Đáp án đúng: ${String.fromCharCode(65 + question.correctIndex)}`}
            </Badge>
            <Button variant="outline" size="sm" onClick={askAiExplain} disabled={aiLoading}>
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              {aiLoading ? "Dương AI đang phân tích..." : "Dương AI giải thích sâu"}
            </Button>
          </div>
          {question.audioTranscript && (
            <div className="text-xs rounded-xl bg-card p-2.5 border border-border">
              <strong>Transcript:</strong> {question.audioTranscript}
            </div>
          )}
          <div className="text-xs"><strong>Dịch nghĩa:</strong> {question.translation}</div>
          <div className="text-xs"><strong>Giải thích:</strong> {question.explanation}</div>
          {question.grammarPoint && <div className="text-xs text-primary"><strong>Ngữ pháp:</strong> {question.grammarPoint}</div>}
          {question.toeicTip && <div className="text-xs text-muted-foreground"><strong>Mẹo TOEIC:</strong> {question.toeicTip}</div>}
          {aiReply && (
            <div className="mt-2 rounded-xl border border-primary/25 bg-card p-3.5 text-xs whitespace-pre-line leading-relaxed">
              {aiReply}
            </div>
          )}
        </div>
      )}
    </Card>
  );
}
