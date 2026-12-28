"use client";

import React, { useEffect, useState } from "react";
import { X, BookmarkPlus, ExternalLink } from "lucide-react";
import { VOCABULARY_BANK, type VocabEntry } from "@/data/vocabulary";
import { useAppStore } from "@/store/useAppStore";
import { AudioSpeakButton } from "@/components/shared/AudioSpeakButton";
import { getOxfordDictionaryUrl } from "@/lib/speech";
import { useToast } from "@/components/ui/toast";

/**
 * Global Smart Dictionary Text Selection Popup
 * Highlight any single English word anywhere in the app to look up meaning, UK IPA,
 * listen en-GB pronunciation, open Oxford Learner's Dictionaries, or save to notebook.
 */
export function SmartSelectionPopup() {
  const [entry, setEntry] = useState<VocabEntry | null>(null);
  const [rawWord, setRawWord] = useState<string>("");
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const toggleSaveVocab = useAppStore((s) => s.toggleSaveVocab);
  const savedVocabIds = useAppStore((s) => s.savedVocabIds);
  const { toast } = useToast();

  useEffect(() => {
    const onMouseUp = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target?.closest("[data-dict-popup]") || target?.tagName === "INPUT" || target?.tagName === "TEXTAREA") {
        return;
      }
      const selection = window.getSelection()?.toString().trim() ?? "";
      if (!selection || selection.length < 2 || selection.length > 28 || /\s/.test(selection)) {
        return;
      }
      const cleaned = selection.toLowerCase().replace(/[^a-z-]/g, "");
      if (cleaned.length < 3) return;

      const found = VOCABULARY_BANK.find((v) => v.word.toLowerCase() === cleaned);
      if (found) {
        setEntry(found);
        setRawWord(cleaned);
        setPos({
          x: Math.min(window.innerWidth - 310, Math.max(12, e.clientX - 140)),
          y: Math.min(window.innerHeight - 230, Math.max(12, e.clientY + 14)),
        });
      }
    };
    document.addEventListener("mouseup", onMouseUp);
    return () => document.removeEventListener("mouseup", onMouseUp);
  }, []);

  if (!entry || !pos) return null;
  const isSaved = savedVocabIds.includes(entry.id);

  return (
    <div
      data-dict-popup="true"
      style={{ left: pos.x, top: pos.y }}
      className="fixed z-[75] w-72 rounded-2xl border border-border bg-card/95 backdrop-blur-xl p-4 shadow-2xl"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="font-heading font-extrabold text-base text-foreground">{entry.word}</div>
          <div className="text-xs text-muted-foreground font-mono">
            {entry.pos} · {entry.ukIpa}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setEntry(null)}
          className="rounded-lg p-1 text-muted-foreground hover:bg-muted"
          aria-label="Đóng tra cứu nhanh"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <p className="mt-2 text-sm font-semibold text-foreground">{entry.meaning}</p>
      <p className="mt-1 text-xs italic text-muted-foreground">&ldquo;{entry.example}&rdquo;</p>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <AudioSpeakButton text={entry.word} accent="en-GB" label="Anh-Anh" />
        <button
          type="button"
          onClick={() => {
            toggleSaveVocab(entry.id);
            toast(isSaved ? `Đã bỏ lưu "${entry.word}"` : `Đã lưu "${entry.word}" vào sổ tay`, "success");
          }}
          className="inline-flex items-center gap-1 rounded-xl border border-border px-2.5 py-1.5 text-xs font-semibold hover:bg-muted"
        >
          <BookmarkPlus className="h-3.5 w-3.5" />
          {isSaved ? "Đã lưu" : "Lưu từ"}
        </button>
        <a
          href={getOxfordDictionaryUrl(rawWord || entry.word)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-xl border border-border px-2.5 py-1.5 text-xs font-semibold text-primary hover:bg-muted"
        >
          Oxford <ExternalLink className="h-3 w-3" />
        </a>
      </div>
      <p className="mt-2 text-[10px] text-muted-foreground">
        Nguồn: {entry.source} · Audio: TTS trình duyệt
      </p>
    </div>
  );
}
