"use client";

import React, { useEffect, useState } from "react";
import { useAppStore } from "@/store/useAppStore";
import { useMusicStore } from "@/store/useMusicStore";
import { ambientAudio } from "@/lib/ambient-audio";
import { ToastProvider, useToast } from "@/components/ui/toast";

function AppEffects({ children }: { children: React.ReactNode }) {
  const settings = useAppStore((s) => s.settings);
  const recordPomodoroComplete = useAppStore((s) => s.recordPomodoroComplete);
  const { toast } = useToast();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  // Apply theme, dark mode, study font size, and reduced motion dynamically
  useEffect(() => {
    if (!hydrated) return;
    const root = document.documentElement;
    root.setAttribute("data-theme", settings.theme);
    root.classList.toggle("dark", settings.darkMode || settings.theme === "midnight");
    root.classList.toggle("reduce-motion", settings.reduceMotion);
    root.style.setProperty("--study-font-size", `${settings.fontSize}px`);
  }, [hydrated, settings.theme, settings.darkMode, settings.fontSize, settings.reduceMotion]);

  // Global timestamp-accurate Pomodoro & Sleep Timer tick across route navigation
  useEffect(() => {
    const id = window.setInterval(() => {
      const ms = useMusicStore.getState();

      // Sleep timer check
      if (ms.sleepEndAt && Date.now() >= ms.sleepEndAt) {
        if (ms.isPlaying) ms.togglePlay();
        ms.setSleepTimer(null);
        toast("Đã tắt nhạc nền theo hẹn giờ ngủ.", "info");
      }

      // Pomodoro timer check
      if (ms.pomoRunning && ms.pomoEndAt) {
        const rem = Math.max(0, Math.ceil((ms.pomoEndAt - Date.now()) / 1000));
        useMusicStore.setState({ pomoRemainingSec: rem });
        if (rem <= 0) {
          if (useAppStore.getState().settings.soundEffects) {
            ambientAudio.playChime();
          }
          if (ms.pomoMode === "focus") {
            recordPomodoroComplete(ms.pomoDurationMin);
            toast(`Hoàn thành phiên tập trung ${ms.pomoDurationMin} phút! Nghỉ ngơi chút nhé.`, "success");
          } else {
            toast("Hết giờ nghỉ! Sẵn sàng cho phiên học tiếp theo.", "info");
          }
          ms.skipPomo();
        }
      }
    }, 500);
    return () => window.clearInterval(id);
  }, [recordPomodoroComplete, toast]);

  return <>{children}</>;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <AppEffects>{children}</AppEffects>
    </ToastProvider>
  );
}
