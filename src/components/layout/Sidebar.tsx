"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Headphones,
  BookOpen,
  NotebookPen,
  Layers,
  Repeat,
  Volume2,
  FileText,
  GraduationCap,
  ClipboardCheck,
  Award,
  AlertOctagon,
  Mic,
  Sparkles,
  Search,
  Map,
  Coffee,
  Flame,
  BarChart3,
  Trophy,
  Settings,
  ShieldCheck,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";

export interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

export const SIDEBAR_GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: "Chính",
    items: [
      { label: "Tổng quan", href: "/dashboard", icon: LayoutDashboard },
      { label: "Lộ trình học", href: "/roadmap", icon: Map },
      { label: "Thử thách mỗi ngày", href: "/daily-challenge", icon: Flame },
    ],
  },
  {
    title: "Nghe & Từ vựng",
    items: [
      { label: "Nghe chép chính tả", href: "/dictation", icon: Headphones, badge: "Hot" },
      { label: "Từ vựng TOEIC", href: "/vocabulary", icon: BookOpen },
      { label: "Sổ tay từ vựng", href: "/notebook", icon: NotebookPen },
      { label: "Flashcard", href: "/flashcards", icon: Layers },
      { label: "Ôn tập hôm nay", href: "/review", icon: Repeat },
      { label: "Shadowing", href: "/shadowing", icon: Mic },
    ],
  },
  {
    title: "Luyện thi TOEIC",
    items: [
      { label: "Listening", href: "/listening", icon: Volume2 },
      { label: "Reading", href: "/reading", icon: FileText },
      { label: "Ngữ pháp", href: "/grammar", icon: GraduationCap },
      { label: "Mini Test", href: "/mini-test", icon: ClipboardCheck },
      { label: "Full Test", href: "/full-test", icon: Award },
      { label: "Sổ tay lỗi sai", href: "/mistakes", icon: AlertOctagon },
    ],
  },
  {
    title: "Trợ lý & Thư giãn",
    items: [
      { label: "Dương AI", href: "/tutor", icon: Sparkles, badge: "AI" },
      { label: "Từ điển", href: "/dictionary", icon: Search },
      { label: "Góc học tập", href: "/study-space", icon: Coffee },
    ],
  },
  {
    title: "Phân tích & Hệ thống",
    items: [
      { label: "Thống kê", href: "/stats", icon: BarChart3 },
      { label: "Thành tích", href: "/achievements", icon: Trophy },
      { label: "Cài đặt", href: "/settings", icon: Settings },
    ],
  },
];

export function Sidebar({
  collapsed,
  onToggle,
  onNavigate,
}: {
  collapsed: boolean;
  onToggle: () => void;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const accounts = useAppStore((s) => s.accounts);
  const currentUserId = useAppStore((s) => s.currentUserId);
  const currentAccount = accounts.find((a) => a.id === currentUserId);
  const isAdmin = currentAccount?.role === "admin" || currentAccount?.role === "super_admin";

  return (
    <aside
      className={cn(
        "flex h-full flex-col border-r border-border bg-card transition-all duration-200 select-none",
        collapsed ? "w-[72px]" : "w-64"
      )}
    >
      <div className="flex h-16 items-center justify-between px-3 border-b border-border/70">
        <Link href="/dashboard" onClick={onNavigate} className="min-w-0">
          <Logo compact={collapsed} />
        </Link>
        <button
          type="button"
          onClick={onToggle}
          className="hidden lg:inline-flex rounded-xl p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
          aria-label={collapsed ? "Mở rộng thanh bên" : "Thu gọn thanh bên"}
        >
          {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-4" aria-label="Điều hướng chính">
        {SIDEBAR_GROUPS.map((group) => (
          <div key={group.title}>
            {!collapsed && (
              <div className="px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                {group.title}
              </div>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      title={collapsed ? item.label : undefined}
                      className={cn(
                        "flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm font-medium transition-all",
                        active
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "text-foreground/80 hover:bg-muted hover:text-foreground",
                        collapsed && "justify-center px-0"
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      {!collapsed && (
                        <>
                          <span className="truncate flex-1">{item.label}</span>
                          {item.badge && (
                            <span
                              className={cn(
                                "rounded-full px-1.5 py-0.5 text-[10px] font-bold",
                                active ? "bg-white/20 text-white" : "bg-primary/10 text-primary"
                              )}
                            >
                              {item.badge}
                            </span>
                          )}
                        </>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}

        {isAdmin && (
          <div>
            {!collapsed && (
              <div className="px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Quản trị
              </div>
            )}
            <Link
              href="/admin"
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm font-medium transition-all",
                pathname === "/admin"
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground/80 hover:bg-muted",
                collapsed && "justify-center px-0"
              )}
            >
              <ShieldCheck className="h-4 w-4 shrink-0" />
              {!collapsed && <span>Admin Dashboard</span>}
            </Link>
          </div>
        )}
      </nav>
    </aside>
  );
}
