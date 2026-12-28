"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShieldCheck, Lock, Plus, Trash2, CheckCircle2 } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { VOCABULARY_BANK } from "@/data/vocabulary";
import { DICTATION_LESSONS } from "@/data/dictation-lessons";
import { TOEIC_QUESTIONS } from "@/data/toeic-questions";
import { Card, Button, Input, Badge } from "@/components/ui/primitives";
import { useToast } from "@/components/ui/toast";

export default function AdminPage() {
  const { toast } = useToast();
  const {
    accounts,
    currentUserId,
    contentReports,
    resolveContentReport,
    setAccountRole,
    adminCustomWords,
    addAdminWord,
    deleteAdminWord,
  } = useAppStore();

  const currentAccount = accounts.find((a) => a.id === currentUserId);
  const isAuthorized = currentAccount?.role === "admin" || currentAccount?.role === "super_admin";

  const [tab, setTab] = useState<"overview" | "vocab" | "reports" | "users">("overview");
  const [word, setWord] = useState("");
  const [meaning, setMeaning] = useState("");
  const [ukIpa, setUkIpa] = useState("");
  const [topic, setTopic] = useState("Business");

  if (!isAuthorized) {
    return (
      <Card className="max-w-lg mx-auto p-8 text-center space-y-4">
        <div className="mx-auto w-fit rounded-2xl bg-destructive/15 p-3 text-destructive">
          <Lock className="h-7 w-7" />
        </div>
        <h1 className="font-heading text-2xl font-extrabold">Truy cập bị giới hạn</h1>
        <p className="text-sm text-muted-foreground">
          Trang quản trị chỉ dành cho tài khoản có quyền <strong>Admin</strong> hoặc <strong>Super Admin</strong>.
          Trong môi trường production, quyền được xác thực ở cả frontend, Server Route và Supabase RLS (<code>public.is_admin()</code>).
        </p>
        <p className="text-xs text-muted-foreground">
          Xem mục &ldquo;Hướng dẫn tạo tài khoản Admin&rdquo; trong <code>README.md</code>.
        </p>
        <Link href="/dashboard">
          <Button variant="outline">Quay lại Tổng quan</Button>
        </Link>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
            <ShieldCheck className="h-7 w-7 text-primary" />
            Admin Dashboard
          </h1>
          <p className="text-sm text-muted-foreground mt-1">Quản lý nội dung học tập, báo lỗi, tài khoản và phân quyền.</p>
        </div>
        <Badge variant="success">Role: {currentAccount.role}</Badge>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: "overview", label: "Tổng quan" },
          { id: "vocab", label: "CRUD Từ vựng" },
          { id: "reports", label: `Báo lỗi (${contentReports.filter((r) => r.status === "open").length})` },
          { id: "users", label: "Người dùng & Quyền" },
        ].map((t) => (
          <Button key={t.id} variant={tab === t.id ? "default" : "outline"} size="sm" onClick={() => setTab(t.id as typeof tab)}>
            {t.label}
          </Button>
        ))}
      </div>

      {tab === "overview" && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-5">
            <div className="text-xs text-muted-foreground">Từ vựng trong kho</div>
            <div className="mt-1 font-heading text-3xl font-extrabold text-primary">{VOCABULARY_BANK.length + adminCustomWords.length}</div>
          </Card>
          <Card className="p-5">
            <div className="text-xs text-muted-foreground">Bài nghe chép Dictation</div>
            <div className="mt-1 font-heading text-3xl font-extrabold text-secondary">{DICTATION_LESSONS.length}</div>
          </Card>
          <Card className="p-5">
            <div className="text-xs text-muted-foreground">Câu hỏi TOEIC Part 1–7</div>
            <div className="mt-1 font-heading text-3xl font-extrabold text-accent">{TOEIC_QUESTIONS.length}</div>
          </Card>
          <Card className="p-5">
            <div className="text-xs text-muted-foreground">Báo lỗi đang mở</div>
            <div className="mt-1 font-heading text-3xl font-extrabold text-warning">
              {contentReports.filter((r) => r.status === "open").length}
            </div>
          </Card>
        </div>
      )}

      {tab === "vocab" && (
        <Card className="p-5 space-y-4">
          <h2 className="font-heading text-lg font-bold">Thêm từ vựng vào kho chung</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!word.trim() || !meaning.trim()) return;
              addAdminWord({
                word: word.trim(),
                pos: "TOEIC",
                ukIpa,
                meaning: meaning.trim(),
                example: "",
                translation: "",
                wordFamily: [],
                collocations: [],
                synonyms: [],
                antonyms: [],
                topic,
                setName: "Admin",
                note: "",
                favorite: false,
                source: "Admin bổ sung",
              });
              setWord("");
              setMeaning("");
              setUkIpa("");
              toast("Đã xuất bản từ vựng mới vào kho chung!", "success");
            }}
            className="grid sm:grid-cols-4 gap-3"
          >
            <Input placeholder="Từ tiếng Anh *" value={word} onChange={(e) => setWord(e.target.value)} />
            <Input placeholder="IPA Anh-Anh" value={ukIpa} onChange={(e) => setUkIpa(e.target.value)} />
            <Input placeholder="Nghĩa tiếng Việt *" value={meaning} onChange={(e) => setMeaning(e.target.value)} />
            <Button type="submit"><Plus className="h-4 w-4" /> Xuất bản</Button>
          </form>
          <Input placeholder="Chủ đề" value={topic} onChange={(e) => setTopic(e.target.value)} className="max-w-xs" />

          <div className="space-y-2 pt-2">
            {adminCustomWords.map((w) => (
              <div key={w.id} className="flex items-center justify-between rounded-xl border border-border p-3 text-sm">
                <div><strong>{w.word}</strong> {w.ukIpa} — {w.meaning} <Badge variant="secondary">{w.topic}</Badge></div>
                <Button variant="ghost" size="sm" onClick={() => deleteAdminWord(w.id)}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            ))}
          </div>
        </Card>
      )}

      {tab === "reports" && (
        <Card className="p-5 space-y-3">
          {contentReports.length === 0 ? (
            <p className="text-sm text-muted-foreground">Chưa có báo lỗi nội dung nào.</p>
          ) : (
            contentReports.map((r) => (
              <div key={r.id} className="flex items-center justify-between rounded-xl border border-border p-3 text-sm">
                <div>
                  <Badge variant={r.status === "open" ? "warning" : "success"}>{r.status}</Badge>{" "}
                  <strong>{r.targetType}:{r.targetId}</strong> — {r.reason} ({r.createdAt})
                </div>
                {r.status === "open" && (
                  <Button size="sm" variant="outline" onClick={() => resolveContentReport(r.id)}>
                    <CheckCircle2 className="h-3.5 w-3.5" /> Đã xử lý
                  </Button>
                )}
              </div>
            ))
          )}
        </Card>
      )}

      {tab === "users" && (
        <Card className="p-5 space-y-3">
          {accounts.map((acc) => (
            <div key={acc.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border p-3 text-sm">
              <div>
                <strong>{acc.name}</strong> ({acc.email})
              </div>
              <select
                value={acc.role}
                onChange={(e) => {
                  setAccountRole(acc.id, e.target.value as typeof acc.role);
                  toast("Đã cập nhật phân quyền!", "success");
                }}
                className="rounded-lg border border-input bg-background px-2.5 py-1 text-xs font-bold"
              >
                <option value="user">user</option>
                <option value="admin">admin</option>
                <option value="super_admin">super_admin</option>
              </select>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}
