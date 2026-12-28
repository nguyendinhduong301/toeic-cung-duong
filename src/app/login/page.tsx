"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { Mascot } from "@/components/brand/Mascot";
import { Button, Card, Input, Badge } from "@/components/ui/primitives";
import { useAppStore } from "@/store/useAppStore";
import { useToast } from "@/components/ui/toast";
import { isSupabaseConfigured, isGoogleOAuthEnabled } from "@/lib/supabase/config";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const loginLocal = useAppStore((s) => s.loginLocal);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const supabaseReady = isSupabaseConfigured();
  const googleReady = isGoogleOAuthEnabled();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (supabaseReady) {
        const supabase = createSupabaseBrowserClient();
        if (supabase) {
          const { error: sbError } = await supabase.auth.signInWithPassword({ email, password });
          if (sbError) {
            setError(sbError.message);
            return;
          }
          toast("Đăng nhập Supabase thành công!", "success");
          router.push("/dashboard");
          return;
        }
      }
      const res = loginLocal(email, password);
      if (!res.ok) {
        setError(res.error || "Đăng nhập thất bại.");
        return;
      }
      toast("Đăng nhập chế độ Local thành công!", "success");
      router.push("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/dashboard` },
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-4xl grid md:grid-cols-2 rounded-3xl overflow-hidden border border-border bg-card shadow-2xl">
        <div className="hidden md:flex flex-col justify-between p-8 bg-gradient-to-br from-primary via-secondary to-accent text-white">
          <Logo />
          <div className="text-center">
            <Mascot size={150} className="mx-auto" />
            <h2 className="mt-4 font-heading text-2xl font-extrabold">Chào mừng bạn quay lại!</h2>
            <p className="mt-2 text-sm text-white/85">
              Tiếp tục hành trình luyện nghe chép, ôn tập SRS và chinh phục TOEIC mỗi ngày cùng Dương.
            </p>
          </div>
          <p className="text-xs text-white/75">
            Chế độ hiện tại: {supabaseReady ? "Supabase Cloud Auth" : "Trải nghiệm Local (lưu trên trình duyệt)"}
          </p>
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-center">
          <div className="md:hidden mb-6">
            <Logo />
          </div>
          <div className="flex items-center justify-between gap-2">
            <h1 className="font-heading text-2xl font-extrabold">Đăng nhập</h1>
            <Badge variant={supabaseReady ? "success" : "secondary"}>
              {supabaseReady ? "Supabase" : "Local Mode"}
            </Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Chưa có tài khoản?{" "}
            <Link href="/register" className="font-semibold text-primary hover:underline">
              Đăng ký ngay
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-semibold text-foreground">Email</label>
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
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground">Mật khẩu</label>
                <Link href="/reset-password" className="text-xs font-medium text-primary hover:underline">
                  Quên mật khẩu?
                </Link>
              </div>
              <Input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1"
              />
            </div>
            {error && (
              <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive">
                {error}
              </div>
            )}
            <Button type="submit" variant="gradient" className="w-full" size="lg" disabled={loading}>
              {loading ? "Đang xử lý..." : "Đăng nhập"}
            </Button>
          </form>

          {googleReady && (
            <Button variant="outline" className="w-full mt-3" onClick={handleGoogleLogin}>
              Đăng nhập với Google
            </Button>
          )}

          <Card className="mt-6 p-3.5 bg-muted/40 border-dashed text-xs text-muted-foreground">
            Bạn có thể{" "}
            <Link href="/dashboard" className="font-bold text-primary hover:underline">
              vào học ngay không cần đăng nhập
            </Link>{" "}
            trong Chế độ Local — dữ liệu học tập vẫn được lưu tự động trên thiết bị này.
          </Card>
        </div>
      </div>
    </div>
  );
}
