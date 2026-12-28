"use client";

import React, { useEffect, useState } from "react";
import {
  Send,
  Plus,
  Trash2,
  Copy,
  Sparkles,
  MessageSquare,
} from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { Mascot } from "@/components/brand/Mascot";
import { Card, Button, Input, Badge } from "@/components/ui/primitives";
import { AudioSpeakButton } from "@/components/shared/AudioSpeakButton";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

const QUICK_PROMPTS = [
  "Giải thích cấu trúc remain + adjective (voluntary / confidential / mandatory)",
  "Phân biệt affect và effect trong TOEIC",
  "Cho tôi mẹo nghe Part 2 tránh bẫy Yes/No",
  "Tạo 3 câu luyện tập Part 5 về từ loại",
  "Từ accommodate nghĩa là gì và hay đi với collocation nào?",
];

export default function TutorPage() {
  const { toast } = useToast();
  const {
    aiConversations,
    activeConversationId,
    createAiConversation,
    deleteAiConversation,
    setActiveConversation,
    appendAiMessage,
    onboarding,
    xp,
  } = useAppStore();

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (aiConversations.length === 0) {
      createAiConversation("Học cùng Dương AI");
    } else if (!activeConversationId) {
      setActiveConversation(aiConversations[0].id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activeConv =
    aiConversations.find((c) => c.id === activeConversationId) ?? aiConversations[0];

  const handleSend = async (promptText?: string) => {
    const text = (promptText ?? input).trim();
    if (!text || !activeConv || loading) return;
    setInput("");
    appendAiMessage(activeConv.id, { role: "user", content: text, provider: "user" });
    setLoading(true);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "chat",
          message: text,
          context: `Mục tiêu người học: ${onboarding.targetScore} TOEIC. Lộ trình: ${onboarding.assignedTrackId}. XP thực tế: ${xp}.`,
          history: activeConv.messages.slice(-8).map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      appendAiMessage(activeConv.id, {
        role: "assistant",
        content: data.reply || data.error || "Xin lỗi, mình chưa thể trả lời lúc này.",
        provider: data.provider || "local",
      });
    } catch {
      toast("Lỗi kết nối Dương AI.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-12 gap-5 min-h-[72vh]">
      {/* Conversation Sidebar */}
      <Card className="lg:col-span-3 p-4 flex flex-col gap-3">
        <Button variant="gradient" size="sm" onClick={() => createAiConversation("Hội thoại mới")}>
          <Plus className="h-4 w-4" /> Hội thoại mới
        </Button>
        <div className="flex-1 space-y-1.5 overflow-y-auto max-h-96">
          {aiConversations.map((c) => (
            <div
              key={c.id}
              className={cn(
                "flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs font-semibold cursor-pointer",
                c.id === activeConv?.id ? "bg-primary text-primary-foreground" : "hover:bg-muted"
              )}
              onClick={() => setActiveConversation(c.id)}
            >
              <span className="truncate flex items-center gap-1.5">
                <MessageSquare className="h-3.5 w-3.5 shrink-0" />
                {c.title}
              </span>
              {aiConversations.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteAiConversation(c.id);
                  }}
                  className="opacity-75 hover:opacity-100"
                  aria-label="Xóa hội thoại"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
        <div className="rounded-xl bg-muted/50 p-3 text-[11px] text-muted-foreground">
          Thêm <code>GEMINI_API_KEY</code> hoặc <code>OPENAI_API_KEY</code> vào <code>.env.local</code> để kích hoạt AI trực tuyến đầy đủ.
        </div>
      </Card>

      {/* Main Chat Window */}
      <Card className="lg:col-span-9 flex flex-col overflow-hidden">
        <div className="flex items-center gap-3 border-b border-border p-4 bg-muted/30">
          <Mascot size={48} animate={false} />
          <div className="flex-1 min-w-0">
            <h1 className="font-heading text-lg font-extrabold flex items-center gap-1.5">
              Dương AI <Badge><Sparkles className="h-3 w-3" /> Gia sư cá nhân</Badge>
            </h1>
            <p className="text-xs text-muted-foreground">
              Giải thích ngữ pháp, từ vựng, bẫy TOEIC và phương pháp học bằng tiếng Việt dễ hiểu.
            </p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 min-h-[340px] max-h-[520px]">
          {(!activeConv || activeConv.messages.length === 0) && (
            <div className="text-center py-6 space-y-4">
              <Mascot size={96} className="mx-auto" />
              <div className="font-bold text-base">Chào bạn! Hôm nay bạn muốn Dương AI giải thích gì nào?</div>
              <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
                {QUICK_PROMPTS.map((qp) => (
                  <button
                    key={qp}
                    type="button"
                    onClick={() => handleSend(qp)}
                    className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium hover:border-primary/40 hover:bg-primary/5"
                  >
                    {qp}
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeConv?.messages.map((m) => (
            <div
              key={m.id}
              className={cn("flex flex-col gap-1", m.role === "user" ? "items-end" : "items-start")}
            >
              <div
                className={cn(
                  "max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line",
                  m.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-sm"
                    : "bg-muted text-foreground rounded-bl-sm border border-border"
                )}
              >
                {m.content}
              </div>
              {m.role === "assistant" && (
                <div className="flex items-center gap-2 text-[10px] text-muted-foreground px-1">
                  <span>{m.provider}</span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(m.content);
                      toast("Đã copy câu trả lời!", "success");
                    }}
                    className="inline-flex items-center gap-1 hover:text-foreground"
                  >
                    <Copy className="h-3 w-3" /> Copy
                  </button>
                  <AudioSpeakButton text={m.content.replace(/[#*`]/g, "").slice(0, 220)} accent="en-GB" label="Nghe" className="py-0.5 px-1.5 text-[10px]" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="text-xs text-muted-foreground animate-pulse">Dương AI đang suy nghĩ...</div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="border-t border-border p-3.5 flex gap-2"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Hỏi ngữ pháp, dịch câu, hỏi từ vựng TOEIC..."
            className="flex-1"
          />
          <Button type="submit" variant="gradient" disabled={loading || !input.trim()}>
            <Send className="h-4 w-4" /> Gửi
          </Button>
        </form>
      </Card>
    </div>
  );
}
