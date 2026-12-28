"use client";

import React, { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";
import { BarChart3 } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { Card, Badge } from "@/components/ui/primitives";
import { LearningHeatmap } from "@/components/dashboard/LearningHeatmap";
import { daysAgoISO, formatDurationHM } from "@/lib/utils";

export default function StatsPage() {
  const [range, setRange] = useState<7 | 30 | 90>(30);
  const {
    studySecondsByDate,
    partStats,
    listeningStats,
    readingStats,
    dictationAttempts,
    testAttempts,
    mistakes,
    savedVocabIds,
    customVocab,
    srsCards,
  } = useAppStore();

  const radarData = [1, 2, 3, 4, 5, 6, 7].map((p) => {
    const st = partStats[String(p)] ?? { correct: 0, total: 0 };
    return {
      part: `Part ${p}`,
      accuracy: st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0,
    };
  });

  const trendData = useMemo(
    () =>
      Array.from({ length: Math.min(range, 30) }, (_, i) => {
        const d = daysAgoISO(Math.min(range, 30) - 1 - i);
        return { date: d.slice(5), minutes: Math.round((studySecondsByDate[d] ?? 0) / 60) };
      }),
    [range, studySecondsByDate]
  );

  const testScoreTrend = testAttempts
    .slice()
    .reverse()
    .map((t) => ({ name: t.date.slice(5), score: t.estimatedTotal }));

  const totalStudySec = Object.values(studySecondsByDate).reduce((a, b) => a + b, 0);
  const avgDictAcc =
    dictationAttempts.length > 0
      ? Math.round(dictationAttempts.reduce((s, a) => s + a.accuracy, 0) / dictationAttempts.length)
      : 0;
  const masteredCount = Object.values(srsCards).filter((c) => c.status === "mastered").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
            <BarChart3 className="h-7 w-7 text-primary" />
            Thống kê học tập chuyên sâu
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Toàn bộ biểu đồ được tính trực tiếp từ lịch sử luyện tập thực tế của bạn.
          </p>
        </div>
        <div className="flex gap-1 rounded-xl bg-muted p-1">
          {([7, 30, 90] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setRange(d)}
              className={`rounded-lg px-3 py-1 text-xs font-bold ${
                range === d ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
              }`}
            >
              {d} ngày
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="text-xs text-muted-foreground">Tổng thời gian học</div>
          <div className="mt-1 font-heading text-2xl font-extrabold text-primary">{formatDurationHM(totalStudySec)}</div>
        </Card>
        <Card className="p-4">
          <div className="text-xs text-muted-foreground">Từ vựng đã nhớ / tổng lưu</div>
          <div className="mt-1 font-heading text-2xl font-extrabold text-secondary">
            {masteredCount} / {savedVocabIds.length + customVocab.length}
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-xs text-muted-foreground">Chính xác Dictation TB</div>
          <div className="mt-1 font-heading text-2xl font-extrabold text-accent">{avgDictAcc}%</div>
        </Card>
        <Card className="p-4">
          <div className="text-xs text-muted-foreground">Lỗi sai chưa xử lý</div>
          <div className="mt-1 font-heading text-2xl font-extrabold text-warning">
            {mistakes.filter((m) => !m.understood).length}
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <Card className="p-5 space-y-3">
          <h2 className="font-heading text-base font-bold">Radar năng lực 7 Part (%)</h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="part" tick={{ fontSize: 11 }} />
                <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                <Radar name="Tỷ lệ đúng (%)" dataKey="accuracy" stroke="#6366F1" fill="#6366F1" fillOpacity={0.35} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5 space-y-3">
          <h2 className="font-heading text-base font-bold">Thời gian học theo ngày (phút)</h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="date" tick={{ fontSize: 10 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="minutes" name="Phút" fill="#8B5CF6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <Card className="p-5 space-y-3">
          <h2 className="font-heading text-base font-bold">Biến động điểm ước tính qua các bài Test</h2>
          {testScoreTrend.length === 0 ? (
            <div className="h-44 flex items-center justify-center text-xs text-muted-foreground">
              Chưa có bài kiểm tra nào. Hãy làm Mini Test hoặc Full Test để vẽ biểu đồ điểm thật.
            </div>
          ) : (
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={testScoreTrend}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 990]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="score" name="Điểm ước tính" stroke="#38BDF8" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>

        <Card className="p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-base font-bold">Learning Heatmap</h2>
            <Badge variant="secondary">L: {listeningStats.total} câu · R: {readingStats.total} câu</Badge>
          </div>
          <LearningHeatmap studySecondsByDate={studySecondsByDate} days={84} />
        </Card>
      </div>
    </div>
  );
}
