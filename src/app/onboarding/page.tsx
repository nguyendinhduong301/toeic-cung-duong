"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Mascot } from "@/components/brand/Mascot";
import { Button, Card, Input, Progress, Badge } from "@/components/ui/primitives";
import { useAppStore } from "@/store/useAppStore";
import { determineRoadmapTrack } from "@/lib/scoring";
import { TOEIC_QUESTIONS, PLACEMENT_QUESTION_IDS } from "@/data/toeic-questions";
import { useToast } from "@/components/ui/toast";

export default function OnboardingPage() {
  const router = useRouter();
  const { toast } = useToast();
  const onboarding = useAppStore((s) => s.onboarding);
  const updateOnboarding = useAppStore((s) => s.updateOnboarding);
  const recordTestAttempt = useAppStore((s) => s.recordTestAttempt);

  const [step, setStep] = useState(0); // 0: info, 1: goals, 2: placement test
  const [name, setName] = useState(onboarding.learnerName);
  const [currentLevel, setCurrentLevel] = useState(onboarding.currentLevel);
  const [currentScore, setCurrentScore] = useState(onboarding.currentScore ? String(onboarding.currentScore) : "");
  const [targetScore, setTargetScore] = useState(onboarding.targetScore);
  const [examDate, setExamDate] = useState(onboarding.examDate || "");
  const [dailyMinutes, setDailyMinutes] = useState(onboarding.dailyMinutes);
  const [weakestSkill, setWeakestSkill] = useState(onboarding.weakestSkill);
  const [purpose, setPurpose] = useState(onboarding.purpose);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const placementQuestions = TOEIC_QUESTIONS.filter((q) => PLACEMENT_QUESTION_IDS.includes(q.id));

  const finishOnboarding = (withPlacement: boolean) => {
    let trackId = determineRoadmapTrack(currentScore ? Number(currentScore) : currentLevel);
    if (withPlacement) {
      let correct = 0;
      let lCorrect = 0;
      let lTotal = 0;
      let rCorrect = 0;
      let rTotal = 0;
      placementQuestions.forEach((q) => {
        const isCorrect = answers[q.id] === q.correctIndex;
        if (isCorrect) correct++;
        if (q.section === "Listening") {
          lTotal++;
          if (isCorrect) lCorrect++;
        } else {
          rTotal++;
          if (isCorrect) rCorrect++;
        }
      });
      const ratio = correct / Math.max(1, placementQuestions.length);
      const est = Math.round((250 + ratio * 650) / 5) * 5;
      trackId = determineRoadmapTrack(est);
      recordTestAttempt({
        title: "Kiểm tra đầu vào nhanh",
        kind: "placement",
        durationSec: 180,
        listeningCorrect: lCorrect,
        listeningTotal: lTotal,
        readingCorrect: rCorrect,
        readingTotal: rTotal,
        partBreakdown: {},
        estimatedTotal: est,
      });
    }

    updateOnboarding({
      completed: true,
      learnerName: name.trim() || "Bạn học viên",
      currentLevel,
      currentScore: currentScore ? Number(currentScore) : undefined,
      targetScore,
      examDate: examDate || undefined,
      dailyMinutes,
      weakestSkill,
      purpose,
      assignedTrackId: trackId,
    });
    toast(`Đã tạo lộ trình cá nhân hóa (${trackId})!`, "success");
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex items-center justify-between">
          <Logo />
          <Button variant="ghost" size="sm" onClick={() => router.push("/dashboard")}>
            Bỏ qua bước này
          </Button>
        </div>

        <Progress value={((step + 1) / 3) * 100} />

        <Card className="p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-4">
            <Mascot size={72} animate={false} />
            <div>
              <Badge>Bước {step + 1} / 3</Badge>
              <h1 className="mt-1 font-heading text-2xl font-extrabold">
                {step === 0 && "Làm quen cùng Dương Đây Rồi!"}
                {step === 1 && "Thiết lập mục tiêu TOEIC của bạn"}
                {step === 2 && "Kiểm tra đầu vào nhanh (tùy chọn)"}
              </h1>
              <p className="text-sm text-muted-foreground">
                Thông tin này giúp đề xuất lộ trình phù hợp — không cam kết chắc chắn điểm thi chính thức.
              </p>
            </div>
          </div>

          {step === 0 && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold">Tên bạn muốn Dương gọi</label>
                <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="VD: Minh Anh" className="mt-1" />
              </div>
              <div>
                <label className="text-xs font-bold">Trình độ tiếng Anh hiện tại</label>
                <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    { id: "beginner", label: "Mất gốc / mới bắt đầu (< 350)" },
                    { id: "elementary", label: "Cơ bản (350 – 500)" },
                    { id: "intermediate", label: "Trung cấp (500 – 650)" },
                    { id: "upper", label: "Khá (650 – 750)" },
                    { id: "advanced", label: "Nâng cao (750+)" },
                  ].map((lvl) => (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => setCurrentLevel(lvl.id as typeof currentLevel)}
                      className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all ${
                        currentLevel === lvl.id
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border hover:bg-muted"
                      }`}
                    >
                      {lvl.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-bold">Điểm TOEIC hiện tại nếu có (tùy chọn)</label>
                <Input
                  type="number"
                  min={10}
                  max={990}
                  value={currentScore}
                  onChange={(e) => setCurrentScore(e.target.value)}
                  placeholder="VD: 450"
                  className="mt-1"
                />
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold">Điểm TOEIC mục tiêu: {targetScore}</label>
                <input
                  type="range"
                  min={350}
                  max={990}
                  step={10}
                  value={targetScore}
                  onChange={(e) => setTargetScore(Number(e.target.value))}
                  className="mt-2 w-full accent-indigo-500"
                />
              </div>
              <div>
                <label className="text-xs font-bold">Ngày dự kiến thi</label>
                <Input type="date" value={examDate} onChange={(e) => setExamDate(e.target.value)} className="mt-1" />
              </div>
              <div>
                <label className="text-xs font-bold">Thời gian học mỗi ngày</label>
                <div className="mt-1 flex gap-2 flex-wrap">
                  {[20, 30, 45, 60, 90].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setDailyMinutes(m)}
                      className={`rounded-xl border px-3 py-1.5 text-xs font-bold ${
                        dailyMinutes === m ? "bg-primary text-white border-primary" : "border-border hover:bg-muted"
                      }`}
                    >
                      {m} phút
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-bold">Kỹ năng yếu nhất hiện tại</label>
                <select
                  value={weakestSkill}
                  onChange={(e) => setWeakestSkill(e.target.value as typeof weakestSkill)}
                  className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="Dictation">Nghe chép / phản xạ âm</option>
                  <option value="Listening">TOEIC Listening</option>
                  <option value="Reading">TOEIC Reading</option>
                  <option value="Vocabulary">Từ vựng</option>
                  <option value="Grammar">Ngữ pháp</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-bold">Mục đích học TOEIC</label>
                <Input value={purpose} onChange={(e) => setPurpose(e.target.value)} placeholder="Ra trường, xin việc, nâng lương..." className="mt-1" />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
              {placementQuestions.map((q, idx) => (
                <div key={q.id} className="rounded-2xl border border-border bg-background p-4 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-primary">
                    <span>Câu {idx + 1}</span>
                    <Badge variant="secondary">Part {q.part}</Badge>
                  </div>
                  <p className="text-sm font-medium">{q.prompt}</p>
                  {q.audioTranscript && (
                    <p className="text-xs italic text-muted-foreground bg-muted/60 rounded-xl p-2">
                      (Bản đọc nhanh: {q.audioTranscript})
                    </p>
                  )}
                  <div className="grid sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oi) => (
                      <button
                        key={oi}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                        className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-all ${
                          answers[q.id] === oi
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border hover:bg-muted"
                        }`}
                      >
                        {String.fromCharCode(65 + oi)}. {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between pt-2 border-t border-border">
            <Button variant="outline" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>
              <ArrowLeft className="h-4 w-4" /> Quay lại
            </Button>
            {step < 2 ? (
              <Button variant="gradient" onClick={() => setStep((s) => s + 1)}>
                Tiếp tục <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => finishOnboarding(false)}>
                  <Sparkles className="h-4 w-4" /> Tạo lộ trình luôn
                </Button>
                <Button variant="gradient" onClick={() => finishOnboarding(true)}>
                  <CheckCircle2 className="h-4 w-4" /> Chấm bài & Bắt đầu
                </Button>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
