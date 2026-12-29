"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import {
  Flame,
  Zap,
  BookOpen,
  Headphones,
  Clock,
  Target,
  Repeat,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Circle,
  PlayCircle,
} from "lucide-react";
import { Card, Badge, Progress, Button } from "@/components/ui/primitives";
import { Mascot } from "@/components/brand/Mascot";
import { LearningHeatmap } from "@/components/dashboard/LearningHeatmap";
import { useAppStore } from "@/store/useAppStore";
import { calculateLevel, calculateStreak, estimateToeicScore } from "@/lib/scoring";
import { isCardDue } from "@/lib/srs";
import { daysAgoISO, formatDurationHM, getGreetingByLocalTime, todayISO } from "@/lib/utils";
import { DICTATION_LESSONS } from "@/data/dictation-lessons";

export default function DashboardPage() {
  const [range, setRange] = useState<7 | 30>(7);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  const {
    onboarding,
    accounts,
    currentUserId,
    xp,
    activeDates,
    studySecondsByDate,
    questionsAnsweredByDate,
    listeningStats,
    readingStats,
    partStats,
    savedVocabIds,
    customVocab,
    srsCards,
    dictationAttempts,
    lastDictationLessonId,
    dailyChallengeClaimedDates,
  } = useAppStore();

  const today = todayISO();
  const currentAccount = accounts.find((a) => a.id === currentUserId);
  const displayName = currentAccount?.name || onboarding.learnerName || "Bạn học viên";
  const levelInfo = calculateLevel(xp);
  const streak = calculateStreak(activeDates);

  const studyTodaySec = studySecondsByDate[today] ?? 0;
  const totalVocabLearned = savedVocabIds.length + customVocab.length;
  const dueReviewCount = Object.values(srsCards).filter((c) => isCardDue(c, today)).length;
  const totalQuestions = listeningStats.total + readingStats.total;
  const totalCorrect = listeningStats.correct + readingStats.correct;
  const overallAccuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  const estimated = estimateToeicScore({
    listeningCorrect: listeningStats.correct,
    listeningTotal: listeningStats.total,
    readingCorrect: readingStats.correct,
    readingTotal: readingStats.total,
  });

  const activityData = useMemo(() => {
    return Array.from({ length: range }, (_, i) => {
      const date = daysAgoISO(range - 1 - i);
      return {
        label: date.slice(5),
        minutes: Math.round((studySecondsByDate[date] ?? 0) / 60),
        questions: questionsAnsweredByDate[date]?.total ?? 0,
      };
    });
  }, [range, studySecondsByDate, questionsAnsweredByDate]);

  const lrData = [
    {
      name: "Listening",
      accuracy: listeningStats.total > 0 ? Math.round((listeningStats.correct / listeningStats.total) * 100) : 0,
      answered: listeningStats.total,
    },
    {
      name: "Reading",
      accuracy: readingStats.total > 0 ? Math.round((readingStats.correct / readingStats.total) * 100) : 0,
      answered: readingStats.total,
    },
  ];

  // Real strong/weak part analysis
  const partEntries = Object.entries(partStats)
    .filter(([, v]) => v.total > 0)
    .map(([part, v]) => ({ part: Number(part), pct: Math.round((v.correct / v.total) * 100), total: v.total }))
    .sort((a, b) => b.pct - a.pct);

  const strongest = partEntries[0];
  const weakest = partEntries.length > 1 ? partEntries[partEntries.length - 1] : undefined;

  // Resume lesson
  const lastLesson = DICTATION_LESSONS.find((l) => l.id === lastDictationLessonId) ?? DICTATION_LESSONS[0];

  // Daily Quests computed from real actions today
  const dictToday = dictationAttempts.filter((a) => a.date === today).length;
  const qToday = questionsAnsweredByDate[today]?.total ?? 0;
  const dailyClaimed = dailyChallengeClaimedDates.includes(today);
  const quests = [
    { label: "Nghe chép ít nhất 1 câu", done: dictToday >= 1, href: "/dictation" },
    { label: "Trả lời ít nhất 5 câu Listening/Reading", done: qToday >= 5, href: "/reading" },
    { label: "Hoàn thành Thử thách mỗi ngày", done: dailyClaimed, href: "/daily-challenge" },
  ];

  // AI next-step recommendation based strictly on real state
  const aiRecommendation = useMemo(() => {
    if (dueReviewCount > 0) {
      return {
        text: `Bạn đang có ${dueReviewCount} từ vựng đến hạn ôn tập ngắt quãng (SRS). Ôn ngay 5 phút để giữ trí nhớ dài hạn nhé!`,
        href: "/review",
        cta: "Ôn tập ngay",
      };
    }
    if (dictationAttempts.length === 0) {
      return {
        text: "Bắt đầu hành trình bằng một bài Nghe chép chính tả Level 1 để khởi động tai nghe và cộng XP đầu tiên nào!",
        href: "/dictation",
        cta: "Thử Dictation ngay",
      };
    }
    if (weakest) {
      return {
        text: `Dữ liệu thực tế cho thấy Part ${weakest.part} đang đạt ${weakest.pct}% — hãy ưu tiên luyện thêm phần này để cân bằng điểm số.`,
        href: weakest.part <= 4 ? "/listening" : "/reading",
        cta: `Luyện Part ${weakest.part}`,
      };
    }
    return {
      text: "Hãy thử một Mini Test ngắn để hệ thống thu thập dữ liệu thật và ước tính điểm TOEIC sát hơn cho bạn!",
      href: "/mini-test",
      cta: "Làm Mini Test",
    };
  }, [dueReviewCount, dictationAttempts.length, weakest]);

  if (!mounted) {
    return (
      <div className="space-y-6 animate-pulse">
        <Card className="h-40 bg-muted/40" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="h-24 bg-muted/40" />
          <Card className="h-24 bg-muted/40" />
          <Card className="h-24 bg-muted/40" />
          <Card className="h-24 bg-muted/40" />
        </div>
        <Card className="h-72 bg-muted/40" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Greeting Hero */}
      <Card className="p-5 sm:p-6 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 border-primary/20">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <Mascot size={76} className="shrink-0 hidden sm:block" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge>Level {levelInfo.level} · {levelInfo.title}</Badge>
                <Badge variant="warning"><Flame className="h-3 w-3 fill-current" /> Streak {streak} ngày</Badge>
              </div>
              <h1 className="mt-2 font-heading text-2xl sm:text-3xl font-extrabold">
                {getGreetingByLocalTime()}, {displayName}!
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Mục tiêu hiện tại: <strong className="text-foreground">{onboarding.targetScore} điểm TOEIC</strong> ·{" "}
                Lộ trình: <Link href="/roadmap" className="text-primary font-semibold hover:underline">{onboarding.assignedTrackId}</Link>
              </p>
              <div className="mt-3 max-w-sm">
                <div className="flex justify-between text-[11px] text-muted-foreground mb-1">
                  <span>Tiến độ Level {levelInfo.level}</span>
                  <span>{levelInfo.currentLevelXp} / {levelInfo.nextLevelXp} XP</span>
                </div>
                <Progress value={levelInfo.progressPct} />
              </div>
            </div>
          </div>

          <div className="w-full md:w-auto flex flex-col sm:flex-row md:flex-col gap-2">
            <div className="rounded-2xl border border-border bg-card/90 px-4 py-3 text-center md:text-right">
              <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                Điểm TOEIC ước tính
              </div>
              {estimated ? (
                <>
                  <div className="font-heading text-2xl font-extrabold text-primary font-mono">
                    {estimated.total} <span className="text-xs font-normal text-muted-foreground">/ 990</span>
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    L: {estimated.listening} · R: {estimated.reading} (từ {totalQuestions} câu)
                  </div>
                </>
              ) : (
                <div className="text-xs text-muted-foreground mt-1 max-w-[200px]">
                  Cần tối thiểu 6 câu đã làm để ước tính (hiện: {totalQuestions}/6)
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* Real KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-semibold">Thời gian học hôm nay</span>
            <Clock className="h-4 w-4 text-primary" />
          </div>
          <div className="mt-2 font-heading text-2xl font-extrabold">{formatDurationHM(studyTodaySec)}</div>
          <div className="text-[11px] text-muted-foreground mt-1">Mục tiêu: {onboarding.dailyMinutes} phút/ngày</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-semibold">Từ vựng đã học / lưu</span>
            <BookOpen className="h-4 w-4 text-secondary" />
          </div>
          <div className="mt-2 font-heading text-2xl font-extrabold">{totalVocabLearned}</div>
          <div className="text-[11px] text-muted-foreground mt-1">
            Cần ôn hôm nay: <strong className="text-primary">{dueReviewCount} từ</strong>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-semibold">Lượt nghe chép</span>
            <Headphones className="h-4 w-4 text-accent" />
          </div>
          <div className="mt-2 font-heading text-2xl font-extrabold">{dictationAttempts.length}</div>
          <div className="text-[11px] text-muted-foreground mt-1">
            Hoàn hảo 100%: {dictationAttempts.filter((a) => a.isPerfect).length}
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-semibold">Câu hỏi & Tỷ lệ đúng</span>
            <Target className="h-4 w-4 text-success" />
          </div>
          <div className="mt-2 font-heading text-2xl font-extrabold">
            {totalQuestions} <span className="text-sm font-semibold text-success">({overallAccuracy}%)</span>
          </div>
          <div className="text-[11px] text-muted-foreground mt-1">Tổng XP tích lũy: {xp} XP</div>
        </Card>
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-12 gap-5">
        {/* Activity Chart */}
        <Card className="lg:col-span-8 p-5 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-heading text-lg font-bold">Hoạt động học tập thực tế</h2>
              <p className="text-xs text-muted-foreground">Số phút học được ghi nhận mỗi ngày</p>
            </div>
            <div className="flex gap-1 rounded-xl bg-muted p-1">
              {[7, 30].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setRange(d as 7 | 30)}
                  className={`rounded-lg px-3 py-1 text-xs font-bold transition-colors ${
                    range === d ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
                  }`}
                >
                  {d} ngày
                </button>
              ))}
            </div>
          </div>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityData}>
                <defs>
                  <linearGradient id="actGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Area type="monotone" dataKey="minutes" name="Phút học" stroke="#6366F1" strokeWidth={2.5} fill="url(#actGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* AI Recommendation + Daily Quest */}
        <div className="lg:col-span-4 space-y-5">
          <Card className="p-5 border-primary/25 bg-primary/5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-wider">
              <Sparkles className="h-4 w-4" />
              Gợi ý từ Dương AI
            </div>
            <p className="text-sm text-foreground leading-relaxed">{aiRecommendation.text}</p>
            <Link href={aiRecommendation.href}>
              <Button variant="gradient" size="sm" className="w-full mt-1">
                {aiRecommendation.cta} <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </Card>

          <Card className="p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-base font-bold">Daily Quest hôm nay</h2>
              <Badge variant="secondary">{quests.filter((q) => q.done).length}/{quests.length}</Badge>
            </div>
            <div className="space-y-2">
              {quests.map((q) => (
                <Link
                  key={q.label}
                  href={q.href}
                  className="flex items-center gap-2.5 rounded-xl border border-border p-2.5 text-xs font-semibold hover:bg-muted transition-colors"
                >
                  {q.done ? (
                    <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
                  ) : (
                    <Circle className="h-4 w-4 text-muted-foreground shrink-0" />
                  )}
                  <span className={q.done ? "line-through text-muted-foreground" : ""}>{q.label}</span>
                </Link>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Bottom Row: Heatmap + L/R Chart + Resume */}
      <div className="grid lg:grid-cols-12 gap-5">
        <Card className="lg:col-span-5 p-5 space-y-3">
          <h2 className="font-heading text-base font-bold">Learning Heatmap (12 tuần)</h2>
          <LearningHeatmap studySecondsByDate={studySecondsByDate} />
          <div className="pt-2 flex flex-wrap gap-2 text-xs">
            {strongest ? (
              <Badge variant="success">Mạnh nhất: Part {strongest.part} ({strongest.pct}%)</Badge>
            ) : (
              <Badge variant="secondary">Chưa đủ dữ liệu kỹ năng mạnh/yếu</Badge>
            )}
            {weakest && <Badge variant="warning">Cần cải thiện: Part {weakest.part} ({weakest.pct}%)</Badge>}
          </div>
        </Card>

        <Card className="lg:col-span-4 p-5 space-y-3">
          <h2 className="font-heading text-base font-bold">Listening vs Reading (%)</h2>
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={lrData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="accuracy" name="Tỷ lệ đúng (%)" fill="#8B5CF6" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="lg:col-span-3 p-5 flex flex-col justify-between space-y-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Tiếp tục học dở</div>
            <h3 className="mt-2 font-heading text-lg font-bold">{lastLesson.title}</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              {lastLesson.levelLabel} · {lastLesson.topic}
            </p>
          </div>
          <div className="space-y-2">
            <Link href="/dictation" className="block">
              <Button className="w-full" size="sm">
                <PlayCircle className="h-4 w-4" /> Tiếp tục Dictation
              </Button>
            </Link>
            <Link href="/review" className="block">
              <Button variant="outline" className="w-full" size="sm">
                <Repeat className="h-4 w-4" /> Ôn từ đến hạn ({dueReviewCount})
              </Button>
            </Link>
            <Link href="/onboarding" className="block">
              <Button variant="ghost" className="w-full" size="sm">
                <Zap className="h-4 w-4" /> Chỉnh sửa mục tiêu
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
