"use client";

import React, { useMemo, useState } from "react";
import { AlertOctagon, CheckCircle2, Trash2 } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { Card, Badge, Button, Input } from "@/components/ui/primitives";
import { EmptyState } from "@/components/shared/EmptyState";
import { useToast } from "@/components/ui/toast";

export default function MistakesPage() {
  const { toast } = useToast();
  const { mistakes, updateMistake, deleteMistake } = useAppStore();
  const [partFilter, setPartFilter] = useState<string>("all");
  const [showOnlyUnresolved, setShowOnlyUnresolved] = useState(false);

  const filtered = useMemo(
    () =>
      mistakes.filter(
        (m) =>
          (partFilter === "all" || String(m.part) === partFilter) &&
          (!showOnlyUnresolved || !m.understood)
      ),
    [mistakes, partFilter, showOnlyUnresolved]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
            <AlertOctagon className="h-7 w-7 text-destructive" />
            Sổ tay lỗi sai
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Tự động ghi lại các câu trả lời sai từ Listening, Reading, Dictation và bài kiểm tra.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <select
            value={partFilter}
            onChange={(e) => setPartFilter(e.target.value)}
            className="rounded-xl border border-input bg-background px-3 py-1.5 text-xs font-semibold"
          >
            <option value="all">Tất cả ({mistakes.length})</option>
            <option value="0">Dictation</option>
            {[1, 2, 3, 4, 5, 6, 7].map((p) => (
              <option key={p} value={String(p)}>Part {p}</option>
            ))}
          </select>
          <Button
            size="sm"
            variant={showOnlyUnresolved ? "default" : "outline"}
            onClick={() => setShowOnlyUnresolved((v) => !v)}
          >
            Chưa hiểu
          </Button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<CheckCircle2 className="h-8 w-8 text-success" />}
          title="Chưa có lỗi sai nào được ghi nhận"
          description="Khi bạn làm sai câu trong Listening, Reading, Mini/Full Test hoặc Dictation, hệ thống sẽ tự động gom về đây để bạn ôn lại."
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((m) => (
            <Card key={m.id} className="p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-2">
                  <Badge variant={m.understood ? "success" : "destructive"}>
                    {m.understood ? "Đã hiểu" : "Cần xem lại"}
                  </Badge>
                  <Badge variant="secondary">{m.part === 0 ? "Dictation" : `Part ${m.part}`}</Badge>
                  <Badge variant="warning">{m.category}</Badge>
                  <span className="text-xs text-muted-foreground">Mắc lại: {m.occurrences} lần · {m.lastSeen}</span>
                </div>
                <div className="flex gap-1.5">
                  <Button
                    size="sm"
                    variant={m.understood ? "secondary" : "default"}
                    onClick={() => {
                      updateMistake(m.id, { understood: !m.understood });
                      toast(m.understood ? "Đã mở lại cần ôn" : "Tuyệt vời! Đã đánh dấu hiểu lỗi sai.", "success");
                    }}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> {m.understood ? "Đã hiểu" : "Đánh dấu hiểu"}
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => deleteMistake(m.id)} aria-label="Xóa lỗi sai">
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>

              <div className="text-sm font-semibold">{m.prompt}</div>
              <div className="grid sm:grid-cols-2 gap-2 text-xs">
                <div className="rounded-xl bg-destructive/10 border border-destructive/20 p-2.5 text-destructive">
                  <strong>Bạn chọn/gõ:</strong> {m.userAnswer}
                </div>
                <div className="rounded-xl bg-success/10 border border-success/20 p-2.5 text-success">
                  <strong>Đáp án đúng:</strong> {m.correctAnswer}
                </div>
              </div>
              <div className="text-xs text-muted-foreground">
                <strong>Giải thích:</strong> {m.explanation}
              </div>
              <Input
                value={m.note}
                onChange={(e) => updateMistake(m.id, { note: e.target.value })}
                placeholder="Ghi chú nguyên nhân cá nhân (VD: đọc sót từ khóa, nhầm thì...)"
                className="text-xs h-9"
              />
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
