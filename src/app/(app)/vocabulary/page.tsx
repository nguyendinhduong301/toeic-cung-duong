"use client";

import React, { useMemo, useState } from "react";
import { Search, BookmarkPlus, BookmarkCheck, ExternalLink, BookOpen } from "lucide-react";
import { VOCABULARY_BANK, VOCAB_TOPICS, TOTAL_VOCAB_COUNT } from "@/data/vocabulary";
import { useAppStore } from "@/store/useAppStore";
import { getOxfordDictionaryUrl } from "@/lib/speech";
import { AudioSpeakButton } from "@/components/shared/AudioSpeakButton";
import { Card, Input, Badge, Button } from "@/components/ui/primitives";
import { useToast } from "@/components/ui/toast";

const PAGE_SIZE = 18;

export default function VocabularyPage() {
  const { toast } = useToast();
  const { savedVocabIds, srsCards, toggleSaveVocab, adminCustomWords } = useAppStore();

  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);

  const combinedBank = useMemo(() => {
    const mappedAdmin = adminCustomWords.map((w) => ({
      id: w.id,
      word: w.word,
      pos: w.pos,
      ukIpa: w.ukIpa,
      meaning: w.meaning,
      definition: w.meaning,
      example: w.example,
      translation: w.translation,
      synonyms: w.synonyms,
      antonyms: w.antonyms,
      wordFamily: w.wordFamily,
      collocations: w.collocations,
      difficulty: "Intermediate" as const,
      topic: w.topic,
      source: w.source || "Admin bổ sung",
    }));
    return [...mappedAdmin, ...VOCABULARY_BANK];
  }, [adminCustomWords]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return combinedBank.filter((v) => {
      const matchQ =
        !q ||
        v.word.toLowerCase().includes(q) ||
        v.meaning.toLowerCase().includes(q) ||
        v.topic.toLowerCase().includes(q);
      const matchTopic = topic === "all" || v.topic === topic;
      const matchDiff = difficulty === "all" || v.difficulty === difficulty;
      const st = srsCards[v.id]?.status ?? (savedVocabIds.includes(v.id) ? "new" : "unsaved");
      const matchStatus =
        statusFilter === "all" ||
        (statusFilter === "saved" && savedVocabIds.includes(v.id)) ||
        st === statusFilter;
      return matchQ && matchTopic && matchDiff && matchStatus;
    });
  }, [combinedBank, query, topic, difficulty, statusFilter, srsCards, savedVocabIds]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
            <BookOpen className="h-7 w-7 text-primary" />
            Kho từ vựng TOEIC
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Hiện có <strong>{TOTAL_VOCAB_COUNT + adminCustomWords.length}</strong> mục từ vựng tự biên soạn (cấu trúc DB sẵn sàng mở rộng 2.000+ từ).
            Phát âm ưu tiên giọng <strong>Anh-Anh (en-GB)</strong> qua Web Speech API + liên kết tra cứu Oxford.
          </p>
        </div>
        <Badge variant="secondary">Đã lưu vào SRS: {savedVocabIds.length} từ</Badge>
      </div>

      {/* Filters */}
      <Card className="p-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-3" />
          <Input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Tìm từ tiếng Anh hoặc nghĩa..."
            className="pl-9"
          />
        </div>
        <select
          value={topic}
          onChange={(e) => {
            setTopic(e.target.value);
            setPage(1);
          }}
          className="rounded-xl border border-input bg-background px-3 py-2 text-sm"
        >
          <option value="all">Tất cả chủ đề</option>
          {VOCAB_TOPICS.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        <select
          value={difficulty}
          onChange={(e) => {
            setDifficulty(e.target.value);
            setPage(1);
          }}
          className="rounded-xl border border-input bg-background px-3 py-2 text-sm"
        >
          <option value="all">Mọi độ khó</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="rounded-xl border border-input bg-background px-3 py-2 text-sm"
        >
          <option value="all">Mọi trạng thái</option>
          <option value="saved">Đã lưu ôn tập</option>
          <option value="learning">Learning</option>
          <option value="reviewing">Reviewing</option>
          <option value="mastered">Mastered</option>
        </select>
      </Card>

      {/* Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {pageItems.map((v) => {
          const isSaved = savedVocabIds.includes(v.id);
          const srsStatus = srsCards[v.id]?.status;
          return (
            <Card key={v.id} className="p-5 flex flex-col justify-between gap-3 hover:border-primary/40 transition-colors">
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-heading text-lg font-extrabold text-foreground">{v.word}</h3>
                    <div className="text-xs font-mono text-muted-foreground">
                      {v.pos} · {v.ukIpa}
                    </div>
                  </div>
                  <Badge variant={v.difficulty === "Advanced" ? "warning" : v.difficulty === "Beginner" ? "success" : "default"}>
                    {v.difficulty}
                  </Badge>
                </div>

                <p className="text-sm font-bold text-foreground">{v.meaning}</p>
                <div className="rounded-xl bg-muted/50 p-3 text-xs space-y-1">
                  <div className="italic text-foreground">&ldquo;{v.example}&rdquo;</div>
                  <div className="text-muted-foreground">{v.translation}</div>
                </div>

                {(v.wordFamily.length > 0 || v.collocations.length > 0) && (
                  <div className="text-[11px] text-muted-foreground space-y-0.5">
                    {v.wordFamily.length > 0 && (
                      <div><strong>Word family:</strong> {v.wordFamily.join(", ")}</div>
                    )}
                    {v.collocations.length > 0 && (
                      <div><strong>Collocations:</strong> {v.collocations.join(", ")}</div>
                    )}
                    {v.synonyms.length > 0 && (
                      <div><strong>Synonyms:</strong> {v.synonyms.join(", ")}</div>
                    )}
                  </div>
                )}
              </div>

              <div className="space-y-2 pt-2 border-t border-border/70">
                <div className="flex flex-wrap items-center gap-1.5">
                  <AudioSpeakButton text={v.word} accent="en-GB" label="UK" />
                  <AudioSpeakButton text={v.word} accent="en-GB" rate={0.7} label="Chậm" />
                  <AudioSpeakButton text={v.example} accent="en-GB" label="Ví dụ" />
                  <a
                    href={getOxfordDictionaryUrl(v.word)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl border border-border px-2 py-1.5 text-[11px] font-semibold text-primary hover:bg-muted"
                    title="Tra cứu Oxford Learner's Dictionaries"
                  >
                    Oxford <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] text-muted-foreground truncate">
                    {v.topic}{srsStatus ? ` · ${srsStatus}` : ""}
                  </span>
                  <Button
                    size="sm"
                    variant={isSaved ? "secondary" : "default"}
                    onClick={() => {
                      toggleSaveVocab(v.id);
                      toast(isSaved ? `Đã bỏ lưu "${v.word}"` : `Đã thêm "${v.word}" vào lịch ôn SRS`, "success");
                    }}
                  >
                    {isSaved ? <BookmarkCheck className="h-3.5 w-3.5 text-success" /> : <BookmarkPlus className="h-3.5 w-3.5" />}
                    {isSaved ? "Đã lưu" : "Lưu SRS"}
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between pt-2">
        <span className="text-xs text-muted-foreground">
          Hiển thị {pageItems.length} / {filtered.length} từ · Trang {safePage} / {totalPages}
        </span>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled={safePage <= 1} onClick={() => setPage((p) => p - 1)}>
            Trang trước
          </Button>
          <Button variant="outline" size="sm" disabled={safePage >= totalPages} onClick={() => setPage((p) => p + 1)}>
            Trang sau
          </Button>
        </div>
      </div>
    </div>
  );
}
