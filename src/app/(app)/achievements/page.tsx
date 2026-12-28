"use client";

import React from "react";
import { Trophy, Lock, CheckCircle2 } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/achievements";
import { useAppStore } from "@/store/useAppStore";
import { calculateStreak } from "@/lib/scoring";
import { Card, Badge, Progress } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

export default function AchievementsPage() {
  const {
    xp,
    activeDates,
    savedVocabIds,
    customVocab,
    dictationAttempts,
    testAttempts,
    pomodoroSessions,
    xpTransactions,
  } = useAppStore();

  const streak = calculateStreak(activeDates);
  const totalVocab = savedVocabIds.length + customVocab.length;
  const perfectDict = dictationAttempts.filter((a) => a.isPerfect).length;
  const fullTests = testAttempts.filter((t) => t.kind === "full").length;

  const getCurrentValue = (id: string): number => {
    switch (id) {
      case "first-step": return xp > 0 ? 1 : 0;
      case "vocab-10":
      case "vocab-50":
      case "vocab-100":
      case "vocab-500": return totalVocab;
      case "dict-1":
      case "dict-10": return dictationAttempts.length;
      case "dict-perfect": return perfectDict;
      case "streak-3":
      case "streak-7":
      case "streak-30": return streak;
      case "test-1": return testAttempts.length;
      case "full-test-1": return fullTests;
      case "pomodoro-3": return pomodoroSessions;
      default: return 0;
    }
  };

  const unlockedCount = ACHIEVEMENTS.filter((a) => getCurrentValue(a.id) >= a.target).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
            <Trophy className="h-7 w-7 text-warning" />
            Thành tích & Huy hiệu
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Mở khóa dựa trên 100% dữ liệu học thực tế. Hiện đã mở: <strong>{unlockedCount}/{ACHIEVEMENTS.length}</strong> huy hiệu.
          </p>
        </div>
        <Badge>{xp} XP tích lũy</Badge>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ACHIEVEMENTS.map((a) => {
          const val = getCurrentValue(a.id);
          const unlocked = val >= a.target;
          const pct = Math.min(100, Math.round((val / a.target) * 100));
          return (
            <Card
              key={a.id}
              className={cn(
                "p-5 space-y-3 transition-all",
                unlocked ? "border-primary/40 bg-primary/5" : "opacity-80"
              )}
            >
              <div className="flex items-start justify-between">
                <span className="text-3xl" aria-hidden="true">{a.icon}</span>
                {unlocked ? (
                  <Badge variant="success"><CheckCircle2 className="h-3 w-3" /> Đã mở</Badge>
                ) : (
                  <Badge variant="secondary"><Lock className="h-3 w-3" /> {val}/{a.target}</Badge>
                )}
              </div>
              <div>
                <h2 className="font-heading font-bold text-base">{a.title}</h2>
                <p className="text-xs text-muted-foreground mt-0.5">{a.description}</p>
              </div>
              <div className="space-y-1">
                <Progress value={pct} />
                <div className="text-[11px] font-semibold text-primary">Thưởng: +{a.xpReward} XP</div>
              </div>
            </Card>
          );
        })}
      </div>

      {xpTransactions.length > 0 && (
        <Card className="p-5 space-y-3">
          <h2 className="font-heading text-base font-bold">Lịch sử cộng XP gần đây</h2>
          <div className="space-y-1.5 max-h-60 overflow-y-auto text-xs">
            {xpTransactions.slice(0, 15).map((tx) => (
              <div key={tx.id} className="flex items-center justify-between border-b border-border/60 py-1.5">
                <span>{tx.reason}</span>
                <span className="font-bold text-success">+{tx.amount} XP · {tx.date}</span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
