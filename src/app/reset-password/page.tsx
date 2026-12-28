"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Button, Card, Input } from "@/components/ui/primitives";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setError("");
    if (isSupabaseConfigured()) {
      const supabase = createSupabaseBrowserClient();
      if (supabase) {
        const { error: sbError } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/login`,
        });
        if (sbError) {
          setError(sbError.message);
          return;
        }
        setMessage("Đã gửi liên kết đặt lại mật khẩu tới email của bạn.");
        return;
      }
    }
    setMessage(
      "Chế độ Local chưa kết nối máy chủ gửi email. Bạn có thể đổi mật khẩu trực tiếp trong trang Cài đặt khi đã đăng nhập, hoặc cấu hình Supabase Auth trong .env.local."
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md p-7 space-y-5">
        <Logo />
        <div>
          <h1 className="font-heading text-2xl font-extrabold">Quên mật khẩu</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Nhập email tài khoản để nhận hướng dẫn đặt lại mật khẩu.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="email"
            required
            placeholder="ban@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {error && <p className="text-xs text-destructive">{error}</p>}
          {message && (
            <div className="rounded-xl border border-primary/25 bg-primary/10 p-3 text-xs text-foreground">
              {message}
            </div>
          )}
          <Button type="submit" variant="gradient" className="w-full">
            Gửi yêu cầu đặt lại
          </Button>
        </form>
        <Link href="/login" className="block text-center text-xs font-semibold text-primary hover:underline">
          ← Quay lại đăng nhập
        </Link>
      </Card>
    </div>
  );
}
