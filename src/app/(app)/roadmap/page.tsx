"use client";

import React from "react";
import Link from "next/link";
import { Map, CheckCircle2, Circle, ArrowRight } from "lucide-react";
import { ROADMAP_TRACKS } from "@/data/roadmaps";
import { useAppStore } from "@/store/useAppStore";
import { Card, Badge, Button, Progress } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";

export default function RoadmapPage() {
  const { toast } = useToast();
  const { onboarding, updateOnboarding, completedRoadmapTaskIds, toggleRoadmapTask, awardXp } = useAppStore();
  const activeTrack =
    ROADMAP_TRACKS.find((t) => t.id === onboarding.assignedTrackId) ?? ROADMAP_TRACKS[2];

  const allTasks = activeTrack.weeks.flatMap((w) => w.tasks);
  const doneCount = allTasks.filter((t) => completedRoadmapTaskIds.includes(t.id)).length;
  const pct = allTasks.length > 0 ? Math.round((doneCount / allTasks.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
            <Map className="h-7 w-7 text-primary" />
            Lộ trình học cá nhân hóa
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Chọn chặng phù hợp trình độ hiện tại. Đánh dấu hoàn thành từng nhiệm vụ để theo dõi tiến độ thực tế.
          </p>
        </div>
        <Link href="/onboarding">
          <Button variant="outline" size="sm">Chỉnh mục tiêu / Thi đầu vào</Button>
        </Link>
      </div>

      {/* Track Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        {ROADMAP_TRACKS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => updateOnboarding({ assignedTrackId: t.id })}
            className={cn(
              "rounded-2xl border p-3 text-left transition-all",
              t.id === activeTrack.id ? "border-primary bg-primary/10" : "border-border bg-card hover:bg-muted"
            )}
          >
            <div className="font-heading font-extrabold text-sm text-primary">{t.range}</div>
            <div className="text-xs font-semibold truncate">{t.title}</div>
          </button>
        ))}
      </div>

      <Card className="p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <Badge>Chặng {activeTrack.range} · {activeTrack.durationDays} ngày gợi ý</Badge>
            <h2 className="mt-2 font-heading text-2xl font-extrabold">{activeTrack.title}</h2>
            <p className="text-sm text-muted-foreground">{activeTrack.subtitle}</p>
          </div>
          <div className="min-w-[180px]">
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span>Hoàn thành</span>
              <span className="text-primary">{doneCount}/{allTasks.length}</span>
            </div>
            <Progress value={pct} />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {activeTrack.focusAreas.map((f) => (
            <Badge key={f} variant="secondary">{f}</Badge>
          ))}
        </div>
        <p className="text-xs italic text-muted-foreground">{activeTrack.disclaimer}</p>
      </Card>

      <div className="space-y-4">
        {activeTrack.weeks.map((week) => (
          <Card key={week.week} className="p-5 space-y-3">
            <h3 className="font-heading text-lg font-bold">Tuần {week.week}: {week.theme}</h3>
            <div className="space-y-2.5">
              {week.tasks.map((task) => {
                const done = completedRoadmapTaskIds.includes(task.id);
                return (
                  <div
                    key={task.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-border bg-background p-3.5"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        toggleRoadmapTask(task.id);
                        if (!done) {
                          awardXp(`rm_${task.id}`, 20, `Hoàn thành nhiệm vụ lộ trình: ${task.title}`);
                          toast("Hoàn thành nhiệm vụ! +20 XP", "success");
                        }
                      }}
                      className="flex items-start gap-3 text-left flex-1"
                    >
                      {done ? <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" /> : <Circle className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />}
                      <div>
                        <div className={cn("font-bold text-sm", done && "line-through text-muted-foreground")}>{task.title}</div>
                        <div className="text-xs text-muted-foreground">{task.description} · ~{task.minutes} phút</div>
                      </div>
                    </button>
                    <Link href={task.href}>
                      <Button variant="outline" size="sm">
                        Vào học <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
                  </div>
                );
              })}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
