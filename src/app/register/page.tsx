"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { Mascot } from "@/components/brand/Mascot";
import { Button, Input, Badge } from "@/components/ui/primitives";
import { useAppStore } from "@/store/useAppStore";
import { useToast } from "@/components/ui/toast";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  const router = useRouter();
  const { toast } = useToast();
  const registerLocal = useAppStore((s) => s.registerLocal);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  const supabaseReady = isSupabaseConfigured();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setNotice("");
    setLoading(true);
    try {
      if (supabaseReady) {
        const supabase = createSupabaseBrowserClient();
        if (supabase) {
          const { error: sbError } = await supabase.auth.signUp({
            email,
            password,
            options: { data: { name } },
          });
          if (sbError) {
            setError(sbError.message);
            return;
          }
          setNotice("Đã gửi email xác thực! Vui lòng kiểm tra hộp thư trước khi đăng nhập.");
          return;
        }
      }
      const res = registerLocal(name, email, password, "user");
      if (!res.ok) {
        setError(res.error || "Đăng ký thất bại.");
        return;
      }
      toast("Tạo tài khoản thành công! Hãy thiết lập lộ trình học.", "success");
      router.push("/onboarding");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-4xl grid md:grid-cols-2 rounded-3xl overflow-hidden border border-border bg-card shadow-2xl">
        <div className="hidden md:flex flex-col justify-between p-8 bg-gradient-to-br from-secondary via-primary to-accent text-white">
          <Logo />
          <div className="text-center">
            <Mascot size={140} className="mx-auto" />
            <h2 className="mt-4 font-heading text-2xl font-extrabold">Bắt đầu hành trình TOEIC!</h2>
            <p className="mt-2 text-sm text-white/85">
              Tạo hồ sơ học viên để nhận lộ trình cá nhân hóa, theo dõi chuỗi ngày học và sổ tay từ vựng riêng.
            </p>
          </div>
          <p className="text-xs text-white/75">Phân quyền mặc định: User (Admin cấu hình qua Supabase/RBAC)</p>
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-center">
          <div className="md:hidden mb-6">
            <Logo />
          </div>
          <div className="flex items-center justify-between gap-2">
            <h1 className="font-heading text-2xl font-extrabold">Đăng ký tài khoản</h1>
            <Badge variant={supabaseReady ? "success" : "secondary"}>
              {supabaseReady ? "Supabase" : "Local Mode"}
            </Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Đã có tài khoản?{" "}
            <Link href="/login" className="font-semibold text-primary hover:underline">
              Đăng nhập
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-semibold">Tên của bạn</label>
              <Input
                required
                placeholder="VD: Minh Anh"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-xs font-semibold">Email</label>
              <Input
                type="email"
                required
                placeholder="ban@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-xs font-semibold">Mật khẩu (tối thiểu 6 ký tự)</label>
              <Input
                type="password"
                minLength={6}
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1"
              />
            </div>
            {error && (
              <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive font-medium">
                {error}
              </div>
            )}
            {notice && (
              <div className="rounded-xl border border-success/30 bg-success/10 px-3 py-2 text-xs text-success font-medium">
                {notice}
              </div>
            )}
            <Button type="submit" variant="gradient" className="w-full" size="lg" disabled={loading}>
              {loading ? "Đang tạo..." : "Tạo tài khoản & Thiết lập mục tiêu"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
