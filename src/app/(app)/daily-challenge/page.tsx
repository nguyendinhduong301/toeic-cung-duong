"use client";

import React, { useState } from "react";
import { Flame, CheckCircle2, Trophy } from "lucide-react";
import { TOEIC_QUESTIONS } from "@/data/toeic-questions";
import { DICTATION_LESSONS } from "@/data/dictation-lessons";
import { useAppStore } from "@/store/useAppStore";
import { todayISO, cn } from "@/lib/utils";
import { Card, Button, Badge, Input } from "@/components/ui/primitives";
import { AudioSpeakButton } from "@/components/shared/AudioSpeakButton";
import { useToast } from "@/components/ui/toast";

export default function DailyChallengePage() {
  const { toast } = useToast();
  const { dailyChallengeClaimedDates, claimDailyChallenge } = useAppStore();
  const today = todayISO();
  const claimed = dailyChallengeClaimedDates.includes(today);

  const daySeed = Number(today.replace(/-/g, "")) || 1;
  const part5Pool = TOEIC_QUESTIONS.filter((q) => q.part === 5);
  const dailyQ = part5Pool[daySeed % part5Pool.length] ?? part5Pool[0];
  const dailyDict = DICTATION_LESSONS[daySeed % DICTATION_LESSONS.length].sentences[0];

  const [picked, setPicked] = useState<number | null>(null);
  const [dictInput, setDictInput] = useState("");
  const [dictOk, setDictOk] = useState(false);

  const handleFinish = () => {
    const ok = claimDailyChallenge(today);
    if (ok) toast("Chúc mừng! Hoàn thành thử thách ngày hôm nay (+100 XP)!", "success");
    else toast("Bạn đã nhận thưởng thử thách hôm nay rồi!", "info");
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
            <Flame className="h-7 w-7 text-warning fill-current" />
            Thử thách mỗi ngày ({today})
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Hoàn thành thử thách nhanh hàng ngày để giữ streak và nhận +100 XP (chống cộng trùng).
          </p>
        </div>
        {claimed && <Badge variant="success"><CheckCircle2 className="h-3.5 w-3.5" /> Đã hoàn thành hôm nay</Badge>}
      </div>

      <Card className="p-6 space-y-4">
        <Badge>Nhiệm vụ 1 · Reading Part 5</Badge>
        <p className="font-semibold text-sm">{dailyQ.prompt}</p>
        <div className="grid sm:grid-cols-2 gap-2">
          {dailyQ.options.map((opt, oi) => (
            <button
              key={oi}
              type="button"
              onClick={() => setPicked(oi)}
              className={cn(
                "rounded-xl border px-3 py-2.5 text-left text-xs font-semibold",
                picked === null && "border-border hover:bg-muted",
                picked !== null && oi === dailyQ.correctIndex && "border-success bg-success/15 text-success",
                picked === oi && oi !== dailyQ.correctIndex && "border-destructive bg-destructive/15 text-destructive"
              )}
            >
              {String.fromCharCode(65 + oi)}. {opt}
            </button>
          ))}
        </div>
        {picked !== null && <p className="text-xs text-muted-foreground">{dailyQ.explanation}</p>}
      </Card>

      <Card className="p-6 space-y-4">
        <Badge>Nhiệm vụ 2 · Nghe chép 1 câu</Badge>
        <div><AudioSpeakButton text={dailyDict.text} accent="en-GB" size="md" label="Nghe câu thử thách" /></div>
        <div className="flex gap-2">
          <Input
            value={dictInput}
            onChange={(e) => setDictInput(e.target.value)}
            placeholder="Nhập câu bạn nghe được..."
          />
          <Button
            onClick={() => {
              const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s]/g, "").trim();
              if (clean(dictInput) === clean(dailyDict.text)) {
                setDictOk(true);
                toast("Nghe chép chính xác!", "success");
              } else {
                toast(`Gợi ý đáp án: ${dailyDict.text}`, "info");
                setDictOk(true);
              }
            }}
          >
            Kiểm tra
          </Button>
        </div>
      </Card>

      <Card className="p-6 text-center space-y-3 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
        <Trophy className="h-9 w-9 text-warning mx-auto" />
        <div className="font-heading text-lg font-bold">
          {claimed ? "Hẹn gặp lại bạn vào thử thách ngày mai!" : "Nhận thưởng +100 XP & giữ chuỗi Streak"}
        </div>
        <Button
          variant="gradient"
          size="lg"
          disabled={claimed || picked === null || !dictOk}
          onClick={handleFinish}
        >
          {claimed ? "Đã nhận thưởng" : "Hoàn thành & Nhận +100 XP"}
        </Button>
      </Card>
    </div>
  );
}
