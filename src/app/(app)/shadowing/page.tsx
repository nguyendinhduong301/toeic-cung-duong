"use client";

import React, { useRef, useState } from "react";
import { Mic, Square, Play, ShieldCheck } from "lucide-react";
import { SHADOWING_LESSONS } from "@/data/study-space";
import { evaluateDictation, type DictationResult } from "@/lib/dictation";
import { Card, Button, Badge } from "@/components/ui/primitives";
import { AudioSpeakButton } from "@/components/shared/AudioSpeakButton";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

export default function ShadowingPage() {
  const { toast } = useToast();
  const [lessonIdx, setLessonIdx] = useState(0);
  const [sentIdx, setSentIdx] = useState(0);
  const [rate, setRate] = useState(0.95);
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [sttText, setSttText] = useState("");
  const [diff, setDiff] = useState<DictationResult | null>(null);
  const [permissionConsent, setPermissionConsent] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const lesson = SHADOWING_LESSONS[lessonIdx];
  const sentence = lesson.sentences[sentIdx] ?? lesson.sentences[0];

  const startRecording = async () => {
    if (!permissionConsent) {
      toast("Vui lòng tích xác nhận cấp quyền microphone trước khi ghi âm.", "info");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      chunksRef.current = [];
      mr.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };
      mr.start();
      mediaRecorderRef.current = mr;
      setRecording(true);
      setSttText("");
      setDiff(null);

      // Optional browser SpeechRecognition STT comparison
      const SR =
        (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown }).SpeechRecognition ||
        (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;
      if (SR) {
        const rec = new SR() as {
          lang: string;
          interimResults: boolean;
          onresult: (ev: { results: { [i: number]: { [j: number]: { transcript: string } } } }) => void;
          start: () => void;
        };
        rec.lang = lesson.accent;
        rec.interimResults = false;
        rec.onresult = (ev) => {
          const transcript = ev.results?.[0]?.[0]?.transcript || "";
          setSttText(transcript);
          if (transcript) {
            setDiff(evaluateDictation(sentence.text, transcript));
          }
        };
        try { rec.start(); } catch { /* ignore */ }
      }
    } catch {
      toast("Không truy cập được microphone. Vui lòng kiểm tra quyền trình duyệt.", "error");
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setRecording(false);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="font-heading text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
          <Mic className="h-7 w-7 text-primary" />
          Shadowing – Luyện nghe & nói theo mẫu
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Ghi âm trực tiếp trên trình duyệt để tự đối chiếu với câu mẫu. Không giả lập điểm phát âm khi chưa tích hợp dịch vụ chấm chuyên sâu.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {SHADOWING_LESSONS.map((l, idx) => (
          <button
            key={l.id}
            type="button"
            onClick={() => {
              setLessonIdx(idx);
              setSentIdx(0);
              setAudioUrl(null);
              setSttText("");
              setDiff(null);
            }}
            className={cn(
              "rounded-xl border px-3.5 py-2 text-xs font-bold",
              idx === lessonIdx ? "bg-primary text-white border-primary" : "bg-card border-border hover:bg-muted"
            )}
          >
            {l.title} ({l.accent})
          </button>
        ))}
      </div>

      <Card className="p-6 space-y-5">
        <div className="flex items-center justify-between gap-2">
          <Badge>{lesson.level} · {lesson.topic}</Badge>
          <span className="text-xs font-mono text-muted-foreground">Câu {sentIdx + 1}/{lesson.sentences.length}</span>
        </div>

        <div className="rounded-2xl bg-muted/50 border border-border p-5 space-y-2 text-center">
          <p className="font-heading text-xl sm:text-2xl font-bold text-foreground">{sentence.text}</p>
          <p className="font-mono text-xs text-muted-foreground">{sentence.ipa}</p>
          <p className="text-sm text-primary">{sentence.translation}</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <AudioSpeakButton text={sentence.text} accent={lesson.accent} rate={rate} size="md" label="Nghe câu mẫu" />
          <div className="flex gap-1">
            {[0.75, 0.95, 1.1].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRate(r)}
                className={`rounded-lg border px-2 py-1 text-xs font-mono font-bold ${
                  rate === r ? "bg-primary text-white border-primary" : "border-border"
                }`}
              >
                {r}x
              </button>
            ))}
          </div>
        </div>

        <label className="flex items-start gap-2 rounded-xl border border-border bg-background p-3 text-xs text-muted-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={permissionConsent}
            onChange={(e) => setPermissionConsent(e.target.checked)}
            className="mt-0.5 accent-indigo-500"
          />
          <span>
            <ShieldCheck className="inline h-3.5 w-3.5 text-success mr-1" />
            Tôi đồng ý cho phép trình duyệt sử dụng microphone để ghi âm cục bộ trên thiết bị (âm thanh không bị gửi lên server ngoài).
          </span>
        </label>

        <div className="flex justify-center gap-3">
          {!recording ? (
            <Button variant="gradient" size="lg" onClick={startRecording}>
              <Mic className="h-5 w-5" /> Bắt đầu ghi âm
            </Button>
          ) : (
            <Button variant="destructive" size="lg" onClick={stopRecording}>
              <Square className="h-4 w-4 fill-current" /> Dừng ghi âm
            </Button>
          )}
        </div>

        {audioUrl && (
          <div className="rounded-2xl border border-border bg-background p-4 space-y-2">
            <div className="text-xs font-bold flex items-center gap-1.5">
              <Play className="h-3.5 w-3.5 text-primary" /> Bản ghi âm của bạn:
            </div>
            <audio controls src={audioUrl} className="w-full" />
          </div>
        )}

        {sttText && (
          <div className="rounded-2xl border border-primary/25 bg-primary/5 p-4 space-y-2 text-xs">
            <div><strong>Nhận diện Speech-to-Text (trình duyệt):</strong> {sttText}</div>
            {diff && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {diff.tokens.map((t, i) => (
                  <span
                    key={i}
                    className={cn(
                      "rounded-lg px-2 py-0.5 font-semibold",
                      t.status === "correct" && "bg-success/15 text-success",
                      t.status === "typo" && "bg-warning/20 text-warning",
                      t.status === "missing" && "bg-destructive/15 text-destructive",
                      t.status === "extra" && "bg-muted line-through"
                    )}
                  >
                    {t.expected || t.actual}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="flex justify-between pt-2 border-t border-border">
          <Button variant="outline" size="sm" disabled={sentIdx === 0} onClick={() => { setSentIdx((i) => i - 1); setAudioUrl(null); setSttText(""); setDiff(null); }}>
            Câu trước
          </Button>
          <Button variant="outline" size="sm" disabled={sentIdx >= lesson.sentences.length - 1} onClick={() => { setSentIdx((i) => i + 1); setAudioUrl(null); setSttText(""); setDiff(null); }}>
            Câu tiếp
          </Button>
        </div>
      </Card>
    </div>
  );
}
