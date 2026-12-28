"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Repeat, CheckCircle2, Sparkles } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { VOCABULARY_BANK } from "@/data/vocabulary";
import { isCardDue, getIntervalLabel, type SrsRating } from "@/lib/srs";
import { todayISO } from "@/lib/utils";
import { Card, Button, Badge } from "@/components/ui/primitives";
import { EmptyState } from "@/components/shared/EmptyState";
import { AudioSpeakButton } from "@/components/shared/AudioSpeakButton";
import { useToast } from "@/components/ui/toast";

export default function ReviewPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { srsCards, settings, updateSettings, reviewWord, savedVocabIds } = useAppStore();
  const today = todayISO();
  const [reveal, setReveal] = useState(false);

  const allCards = Object.values(srsCards);
  const dueCards = allCards
    .filter((c) => isCardDue(c, today))
    .sort((a, b) => b.lapses - a.lapses || a.dueDate.localeCompare(b.dueDate));

  const counts = {
    new: allCards.filter((c) => c.status === "new").length,
    learning: allCards.filter((c) => c.status === "learning").length,
    reviewing: allCards.filter((c) => c.status === "reviewing").length,
    mastered: allCards.filter((c) => c.status === "mastered").length,
  };

  const activeCard = dueCards[0];
  const activeWord = activeCard ? VOCABULARY_BANK.find((v) => v.id === activeCard.wordId) : undefined;

  const handleGrade = (rating: SrsRating) => {
    if (!activeCard) return;
    reviewWord(activeCard.wordId, rating);
    setReveal(false);
    toast(rating >= 4 ? "Tốt lắm! Đã kéo dài khoảng cách ôn tập." : "Đã lên lịch ôn lại sớm hơn!", "success");
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
            <Repeat className="h-7 w-7 text-primary" />
            Ôn tập hôm nay (SM-2 SRS)
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Tự động ưu tiên từ hay quên và giãn cách thông minh cho từ đã thuộc.
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs">
          <span className="text-muted-foreground">Mục tiêu/ngày:</span>
          {([10, 20, 30, 50] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => updateSettings({ dailyReviewGoal: g })}
              className={`rounded-lg border px-2.5 py-1 font-bold ${
                settings.dailyReviewGoal === g ? "bg-primary text-white border-primary" : "border-border bg-card"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Real SRS Status Breakdown */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="p-4 text-center">
          <div className="text-2xl font-extrabold text-primary">{counts.new}</div>
          <div className="text-xs text-muted-foreground">New</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-extrabold text-warning">{counts.learning}</div>
          <div className="text-xs text-muted-foreground">Learning</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-extrabold text-secondary">{counts.reviewing}</div>
          <div className="text-xs text-muted-foreground">Reviewing</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-extrabold text-success">{counts.mastered}</div>
          <div className="text-xs text-muted-foreground">Mastered</div>
        </Card>
      </div>

      {!activeCard || !activeWord ? (
        <EmptyState
          icon={<CheckCircle2 className="h-8 w-8 text-success" />}
          title={savedVocabIds.length === 0 ? "Chưa có từ nào trong hàng đợi SRS" : "Hoàn tất toàn bộ từ đến hạn hôm nay!"}
          description={
            savedVocabIds.length === 0
              ? "Hãy ghé Kho từ vựng TOEIC và nhấn 'Lưu SRS' hoặc luyện Flashcard để bắt đầu lịch ôn ngắt quãng."
              : "Tuyệt vời! Bạn đã ôn xong mọi từ đến hạn. Quay lại vào ngày mai hoặc học thêm từ mới nhé."
          }
          actionLabel="Mở Kho từ vựng"
          onAction={() => router.push("/vocabulary")}
        />
      ) : (
        <Card className="p-6 sm:p-8 text-center space-y-5">
          <div className="flex items-center justify-center gap-2">
            <Badge>Còn {dueCards.length} từ cần ôn</Badge>
            <Badge variant="secondary">Ease: {activeCard.easeFactor.toFixed(2)}</Badge>
          </div>
          <div className="font-heading text-4xl sm:text-5xl font-extrabold">{activeWord.word}</div>
          <div className="font-mono text-sm text-muted-foreground">{activeWord.pos} · {activeWord.ukIpa}</div>
          <div className="flex justify-center"><AudioSpeakButton text={activeWord.word} accent="en-GB" size="md" label="Nghe phát âm UK" /></div>

          {!reveal ? (
            <Button variant="gradient" size="lg" onClick={() => setReveal(true)}>
              <Sparkles className="h-4 w-4" /> Hiện đáp án & Đánh giá
            </Button>
          ) : (
            <div className="space-y-5 pt-2 border-t border-border">
              <div>
                <div className="text-2xl font-bold text-primary">{activeWord.meaning}</div>
                <p className="mt-2 text-sm italic text-muted-foreground">&ldquo;{activeWord.example}&rdquo;</p>
                <p className="text-xs text-muted-foreground">{activeWord.translation}</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {([
                  { r: 0 as SrsRating, label: "Again (Chưa nhớ)", cls: "border-destructive/40 text-destructive hover:bg-destructive/10" },
                  { r: 3 as SrsRating, label: "Hard (Khó)", cls: "border-warning/40 text-warning hover:bg-warning/10" },
                  { r: 4 as SrsRating, label: "Good (Đã nhớ)", cls: "border-primary/40 text-primary hover:bg-primary/10" },
                  { r: 5 as SrsRating, label: "Easy (Rất dễ)", cls: "border-success/40 text-success hover:bg-success/10" },
                ]).map((b) => (
                  <button
                    key={b.r}
                    type="button"
                    onClick={() => handleGrade(b.r)}
                    className={`rounded-2xl border bg-card p-3 transition-colors ${b.cls}`}
                  >
                    <div className="text-xs font-bold">{b.label}</div>
                    <div className="text-[10px] text-muted-foreground mt-0.5">{getIntervalLabel(b.r, activeCard)}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </Card>
      )}

      <div className="text-center text-xs text-muted-foreground">
        Muốn luyện phản xạ nhanh hơn? <Link href="/flashcards" className="text-primary font-semibold hover:underline">Mở Flashcard Games →</Link>
      </div>
    </div>
  );
}
