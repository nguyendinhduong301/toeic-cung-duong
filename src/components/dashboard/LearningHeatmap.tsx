"use client";

import React from "react";
import { daysAgoISO } from "@/lib/utils";

export function LearningHeatmap({
  studySecondsByDate,
  days = 84,
}: {
  studySecondsByDate: Record<string, number>;
  days?: number;
}) {
  const cells = Array.from({ length: days }, (_, idx) => {
    const date = daysAgoISO(days - 1 - idx);
    const sec = studySecondsByDate[date] ?? 0;
    const min = Math.round(sec / 60);
    let tone = "bg-muted";
    if (min >= 45) tone = "bg-primary";
    else if (min >= 20) tone = "bg-primary/70";
    else if (min >= 5) tone = "bg-primary/40";
    else if (sec > 0) tone = "bg-primary/20";
    return { date, min, tone };
  });

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-12 sm:grid-cols-[repeat(14,minmax(0,1fr))] md:grid-flow-col md:grid-rows-7 gap-1.5 overflow-x-auto pb-1">
        {cells.map((c) => (
          <div
            key={c.date}
            title={`${c.date}: ${c.min} phút học`}
            className={`h-3.5 w-3.5 rounded-[4px] ${c.tone} transition-transform hover:scale-125`}
          />
        ))}
      </div>
      <div className="flex items-center justify-end gap-1.5 text-[10px] text-muted-foreground">
        <span>Ít</span>
        <span className="h-2.5 w-2.5 rounded-[3px] bg-muted" />
        <span className="h-2.5 w-2.5 rounded-[3px] bg-primary/25" />
        <span className="h-2.5 w-2.5 rounded-[3px] bg-primary/50" />
        <span className="h-2.5 w-2.5 rounded-[3px] bg-primary/75" />
        <span className="h-2.5 w-2.5 rounded-[3px] bg-primary" />
        <span>Nhiều</span>
      </div>
    </div>
  );
}
