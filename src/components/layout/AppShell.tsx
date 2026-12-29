"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Moon,
  Sun,
  Flame,
  Zap,
  LayoutDashboard,
  Headphones,
  BookOpen,
  Sparkles,
  Coffee,
  LogIn,
  Timer,
} from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { useMusicStore } from "@/store/useMusicStore";
import { calculateStreak } from "@/lib/scoring";
import { cn, formatTime } from "@/lib/utils";
import { Sidebar } from "./Sidebar";
import { GlobalMusicPlayer } from "./GlobalMusicPlayer";
import { SmartSelectionPopup } from "@/components/shared/SmartSelectionPopup";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const settings = useAppStore((s) => s.settings);
  const updateSettings = useAppStore((s) => s.updateSettings);
  const xp = useAppStore((s) => s.xp);
  const activeDates = useAppStore((s) => s.activeDates);
  const accounts = useAppStore((s) => s.accounts);
  const currentUserId = useAppStore((s) => s.currentUserId);
  const onboarding = useAppStore((s) => s.onboarding);

  const pomoRunning = useMusicStore((s) => s.pomoRunning);
  const pomoRemainingSec = useMusicStore((s) => s.pomoRemainingSec);
  const pomoMode = useMusicStore((s) => s.pomoMode);

  const streak = mounted ? calculateStreak(activeDates) : 0;
  const currentAccount = mounted ? accounts.find((a) => a.id === currentUserId) : undefined;
  const displayName = mounted ? (currentAccount?.name || onboarding.learnerName || "Bạn học viên") : "Bạn học viên";
  const displayXp = mounted ? xp : 0;
  const isDark = mounted ? settings.darkMode : false;
  const showPomo = mounted && pomoRunning;

  const mobileTabs = [
    { label: "Tổng quan", href: "/dashboard", icon: LayoutDashboard },
    { label: "Dictation", href: "/dictation", icon: Headphones },
    { label: "Từ vựng", href: "/vocabulary", icon: BookOpen },
    { label: "Dương AI", href: "/tutor", icon: Sparkles },
    { label: "Study", href: "/study-space", icon: Coffee },
  ];

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block sticky top-0 h-screen shrink-0 z-30">
        <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 h-full w-64">
            <Sidebar
              collapsed={false}
              onToggle={() => {}}
              onNavigate={() => setMobileOpen(false)}
            />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute top-3 right-3 rounded-xl bg-muted p-1.5"
              aria-label="Đóng menu"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-border/80 bg-card/85 backdrop-blur-xl px-4 lg:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden rounded-xl border border-border p-2 hover:bg-muted"
              aria-label="Mở menu điều hướng"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="hidden sm:block truncate text-sm text-muted-foreground">
              Xin chào, <span className="font-bold text-foreground">{displayName}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {showPomo && (
              <Link
                href="/study-space"
                className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/25 px-3 py-1 text-xs font-bold text-primary"
              >
                <Timer className="h-3.5 w-3.5 animate-pulse" />
                <span>{pomoMode === "focus" ? "Học" : "Nghỉ"} {formatTime(pomoRemainingSec)}</span>
              </Link>
            )}

            <Link
              href="/daily-challenge"
              className="hidden sm:inline-flex items-center gap-1 rounded-full bg-warning/15 px-2.5 py-1 text-xs font-bold text-warning"
              title="Chuỗi ngày học liên tiếp"
            >
              <Flame className="h-3.5 w-3.5 fill-current" />
              {streak}
            </Link>

            <Link
              href="/achievements"
              className="hidden sm:inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary"
              title="Tổng XP tích lũy thực tế"
            >
              <Zap className="h-3.5 w-3.5 fill-current" />
              {displayXp} XP
            </Link>

            <button
              type="button"
              onClick={() => updateSettings({ darkMode: !settings.darkMode })}
              className="rounded-xl border border-border p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label={isDark ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối"}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {currentAccount ? (
              <Link
                href="/settings"
                className="flex h-9 w-9 items-center justify-center rounded-xl gradient-bg text-xs font-bold text-white shadow overflow-hidden"
                title={currentAccount.name}
              >
                {currentAccount.avatarDataUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={currentAccount.avatarDataUrl} alt={currentAccount.name} className="h-full w-full object-cover" />
                ) : (
                  currentAccount.name.slice(0, 1).toUpperCase()
                )}
              </Link>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Đăng nhập</span>
              </Link>
            )}
          </div>
        </header>

        <main className="flex-1 px-4 py-5 pb-32 lg:px-8 lg:py-7 lg:pb-24 max-w-[1440px] w-full mx-auto">
          {children}
        </main>

        <footer className="hidden lg:flex items-center justify-between border-t border-border/70 px-8 pr-[380px] py-4 pb-6 text-xs text-muted-foreground">
          <div>
            © {new Date().getFullYear()} <strong>Luyện thi TOEIC cùng Dương Đây Rồi!</strong> — Học mỗi ngày, tiến bộ mỗi ngày.
          </div>
          <div className="flex items-center gap-4">
            <Link href="/dictionary" className="hover:text-primary">Từ điển</Link>
            <Link href="/study-space" className="hover:text-primary">Góc học tập</Link>
            <Link href="/settings" className="hover:text-primary">Cài đặt</Link>
          </div>
        </footer>
      </div>

      {/* Mobile Bottom Nav */}
      <nav
        aria-label="Điều hướng di động"
        className="fixed bottom-0 inset-x-0 z-30 flex lg:hidden items-center justify-around border-t border-border bg-card/95 backdrop-blur-xl h-16 px-1"
      >
        {mobileTabs.map((tab) => {
          const Icon = tab.icon;
          const active = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 px-2 py-1 rounded-xl text-[10px] font-semibold transition-colors",
                active ? "text-primary" : "text-muted-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </nav>

      <GlobalMusicPlayer />
      <SmartSelectionPopup />
    </div>
  );
}
