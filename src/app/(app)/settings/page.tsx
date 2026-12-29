"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Settings, Palette, Trash2, ShieldCheck, Upload } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { THEMES } from "@/lib/themes";
import { VOICE_ACCENTS, type VoiceAccent } from "@/lib/speech";
import { Card, Button, Input, Switch, Badge } from "@/components/ui/primitives";
import { ConfirmModal } from "@/components/shared/EmptyState";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const { toast } = useToast();
  const {
    settings,
    updateSettings,
    onboarding,
    updateOnboarding,
    accounts,
    currentUserId,
    updateProfile,
    updatePasswordLocal,
    logoutLocal,
    resetAllLocalData,
  } = useAppStore();

  const currentAccount = accounts.find((a) => a.id === currentUserId);
  const [name, setName] = useState(currentAccount?.name || onboarding.learnerName);

  useEffect(() => {
    setName(currentAccount?.name || onboarding.learnerName);
  }, [currentAccount?.name, onboarding.learnerName]);
  const [newPass, setNewPass] = useState("");
  const [resetOpen, setResetOpen] = useState(false);

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1_500_000) {
      toast("Ảnh đại diện tối đa 1.5MB.", "error");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      updateProfile({ avatarDataUrl: String(reader.result) });
      toast("Đã cập nhật avatar!", "success");
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="font-heading text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
          <Settings className="h-7 w-7 text-primary" />
          Cài đặt tài khoản & Giao diện
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Tùy biến 6 bộ màu, Dark/Light mode, cỡ chữ học tập, giọng đọc ưu tiên và mục tiêu TOEIC.
        </p>
      </div>

      {/* 6 Themes Picker */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold flex items-center gap-2">
            <Palette className="h-5 w-5 text-primary" /> Giao diện & Theme (6 chủ đề)
          </h2>
          <div className="flex items-center gap-2 text-xs font-semibold">
            <span>Dark Mode</span>
            <Switch checked={settings.darkMode} onCheckedChange={(v) => updateSettings({ darkMode: v })} label="Bật tắt Dark Mode" />
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => updateSettings({ theme: t.id, darkMode: Boolean(t.isDarkDefault) })}
              className={cn(
                "rounded-2xl border p-4 text-left transition-all",
                settings.theme === t.id ? "border-primary bg-primary/10 ring-2 ring-primary/20" : "border-border hover:bg-muted"
              )}
            >
              <div className="flex items-center gap-1.5 mb-2">
                {t.swatches.map((hex) => (
                  <span key={hex} className="h-5 w-5 rounded-full border border-white/50 shadow" style={{ background: hex }} />
                ))}
              </div>
              <div className="font-bold text-sm">{t.name}</div>
              <div className="text-[11px] text-muted-foreground mt-0.5">{t.description}</div>
            </button>
          ))}
        </div>
      </Card>

      {/* Profile & Goal */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold">Hồ sơ học viên</h2>
          <Badge variant="secondary">Vai trò: {currentAccount?.role || "guest (local)"}</Badge>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold">Tên hiển thị</label>
            <div className="flex gap-2 mt-1">
              <Input value={name} onChange={(e) => setName(e.target.value)} />
              <Button onClick={() => { updateProfile({ name }); updateOnboarding({ learnerName: name }); toast("Đã lưu tên hiển thị!", "success"); }}>
                Lưu
              </Button>
            </div>
          </div>
          <div>
            <label className="text-xs font-bold">Ảnh đại diện (Avatar &lt; 1.5MB)</label>
            <label className="mt-1 flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-border hover:bg-muted text-xs font-semibold">
              <Upload className="h-3.5 w-3.5" /> Chọn ảnh tải lên
              <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
            </label>
          </div>
          <div>
            <label className="text-xs font-bold">Điểm TOEIC mục tiêu: {onboarding.targetScore}</label>
            <input
              type="range"
              min={350}
              max={990}
              step={10}
              value={onboarding.targetScore}
              onChange={(e) => updateOnboarding({ targetScore: Number(e.target.value) })}
              className="mt-2 w-full accent-indigo-500"
            />
          </div>
          {currentAccount && (
            <div>
              <label className="text-xs font-bold">Đổi mật khẩu tài khoản Local</label>
              <div className="flex gap-2 mt-1">
                <Input type="password" placeholder="Mật khẩu mới (>= 6 ký tự)" value={newPass} onChange={(e) => setNewPass(e.target.value)} />
                <Button
                  variant="outline"
                  onClick={() => {
                    if (newPass.length < 6) return;
                    updatePasswordLocal(newPass);
                    setNewPass("");
                    toast("Đã đổi mật khẩu thành công!", "success");
                  }}
                >
                  Đổi
                </Button>
              </div>
            </div>
          )}
        </div>
        {currentAccount && (
          <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
            <Button variant="outline" size="sm" onClick={() => { logoutLocal(); toast("Đã đăng xuất.", "info"); }}>
              Đăng xuất
            </Button>
            {(currentAccount.role === "admin" || currentAccount.role === "super_admin") && (
              <Link href="/admin">
                <Button variant="default" size="sm"><ShieldCheck className="h-4 w-4" /> Mở Admin Dashboard</Button>
              </Link>
            )}
          </div>
        )}
      </Card>

      {/* Audio & Accessibility */}
      <Card className="p-6 space-y-4">
        <h2 className="font-heading text-lg font-bold">Âm thanh, Ngôn ngữ & Trợ năng</h2>
        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div>
            <label className="text-xs font-bold">Giọng đọc ưu tiên</label>
            <select
              value={settings.preferredAccent}
              onChange={(e) => updateSettings({ preferredAccent: e.target.value as VoiceAccent })}
              className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm"
            >
              {VOICE_ACCENTS.map((a) => (
                <option key={a.code} value={a.code}>{a.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-bold">Cỡ chữ Reading & Dictation: {settings.fontSize}px</label>
            <input
              type="range"
              min={14}
              max={22}
              value={settings.fontSize}
              onChange={(e) => updateSettings({ fontSize: Number(e.target.value) })}
              className="mt-2 w-full accent-indigo-500"
            />
          </div>
          <div className="flex items-center justify-between rounded-xl border border-border p-3">
            <span className="text-xs font-semibold">Tự động chuyển câu Dictation khi đúng 100%</span>
            <Switch checked={settings.autoPlayNextSentence} onCheckedChange={(v) => updateSettings({ autoPlayNextSentence: v })} />
          </div>
          <div className="flex items-center justify-between rounded-xl border border-border p-3">
            <span className="text-xs font-semibold">Giảm chuyển động (Reduced Motion)</span>
            <Switch checked={settings.reduceMotion} onCheckedChange={(v) => updateSettings({ reduceMotion: v })} />
          </div>
          <div className="flex items-center justify-between rounded-xl border border-border p-3">
            <span className="text-xs font-semibold">Âm báo hoàn thành Pomodoro</span>
            <Switch checked={settings.soundEffects} onCheckedChange={(v) => updateSettings({ soundEffects: v })} />
          </div>
          <div className="flex items-center justify-between rounded-xl border border-border p-3">
            <span className="text-xs font-semibold">Ngôn ngữ giao diện</span>
            <select
              value={settings.language}
              onChange={(e) => updateSettings({ language: e.target.value as "vi" | "en" })}
              className="rounded-lg border border-input bg-background px-2 py-1 text-xs"
            >
              <option value="vi">Tiếng Việt</option>
              <option value="en">English (partial)</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Danger Zone */}
      <Card className="p-6 border-destructive/30 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-base font-bold text-destructive">Xóa toàn bộ dữ liệu học tập cục bộ</h2>
          <p className="text-xs text-muted-foreground">Đặt lại lịch sử học, sổ tay từ vựng, lỗi sai và XP trên trình duyệt này.</p>
        </div>
        <Button variant="destructive" size="sm" onClick={() => setResetOpen(true)}>
          <Trash2 className="h-4 w-4" /> Đặt lại dữ liệu
        </Button>
      </Card>

      <ConfirmModal
        open={resetOpen}
        danger
        title="Xác nhận xóa dữ liệu cục bộ?"
        description="Toàn bộ tiến độ lưu trên trình duyệt sẽ bị xóa và không thể hoàn tác."
        confirmLabel="Xóa toàn bộ"
        onCancel={() => setResetOpen(false)}
        onConfirm={() => {
          resetAllLocalData();
          setResetOpen(false);
          toast("Đã đặt lại toàn bộ dữ liệu cục bộ.", "info");
        }}
      />
    </div>
  );
}
