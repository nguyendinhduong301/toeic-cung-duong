"use client";

import React, { useState } from "react";
import { Search, ExternalLink, BookmarkPlus, BookmarkCheck } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import type { VocabEntry } from "@/data/vocabulary";
import { getOxfordDictionaryUrl } from "@/lib/speech";
import { Card, Input, Button, Badge } from "@/components/ui/primitives";
import { AudioSpeakButton } from "@/components/shared/AudioSpeakButton";
import { useToast } from "@/components/ui/toast";

export default function DictionaryPage() {
  const { toast } = useToast();
  const { savedVocabIds, toggleSaveVocab } = useAppStore();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<VocabEntry[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [source, setSource] = useState("");
  const [searched, setSearched] = useState(false);

  const handleSearch = async (term?: string) => {
    const q = (term ?? query).trim();
    if (!q) return;
    setSearched(true);
    const res = await fetch(`/api/dictionary?q=${encodeURIComponent(q)}`);
    const data = await res.json();
    setResults(data.results || []);
    setSuggestions(data.suggestions || []);
    setSource(data.source || "");
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="font-heading text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
          <Search className="h-7 w-7 text-primary" />
          Từ điển thông minh TOEIC
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Tra cứu gần đúng, gợi ý sửa chính tả, phát âm Anh-Anh (Web Speech API) và liên kết trực tiếp sang Oxford Learner&apos;s Dictionaries.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSearch();
        }}
        className="flex gap-2"
      >
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Nhập từ tiếng Anh hoặc nghĩa tiếng Việt (VD: accommodate, hợp đồng...)"
          className="h-12 text-base"
        />
        <Button type="submit" variant="gradient" size="lg">
          <Search className="h-4 w-4" /> Tra cứu
        </Button>
      </form>

      {source && (
        <div className="text-xs text-muted-foreground">
          Nguồn hiển thị: <strong>{source}</strong> · Không gắn nhãn Oxford cho dữ liệu TTS/cục bộ.
        </div>
      )}

      {suggestions.length > 0 && (
        <Card className="p-4 text-sm space-y-2">
          <div>Không tìm thấy khớp chính xác. Có phải bạn muốn tìm:</div>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <Button
                key={s}
                variant="outline"
                size="sm"
                onClick={() => {
                  setQuery(s);
                  handleSearch(s);
                }}
              >
                {s}
              </Button>
            ))}
          </div>
        </Card>
      )}

      {searched && results.length === 0 && suggestions.length === 0 && (
        <Card className="p-6 text-center space-y-3">
          <div className="font-bold">Chưa có trong kho từ điển nội bộ</div>
          <a
            href={getOxfordDictionaryUrl(query)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white"
          >
            Tra &ldquo;{query}&rdquo; trên Oxford Learner&apos;s Dictionaries <ExternalLink className="h-4 w-4" />
          </a>
        </Card>
      )}

      <div className="space-y-4">
        {results.map((v) => {
          const isSaved = savedVocabIds.includes(v.id);
          return (
            <Card key={v.id} className="p-5 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="font-heading text-2xl font-extrabold">{v.word}</h2>
                  <div className="font-mono text-sm text-muted-foreground">
                    {v.pos} · {v.ukIpa}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <AudioSpeakButton text={v.word} accent="en-GB" label="Anh-Anh" />
                  <AudioSpeakButton text={v.word} accent="en-GB" rate={0.7} label="Chậm" />
                  <Button
                    variant={isSaved ? "secondary" : "default"}
                    size="sm"
                    onClick={() => {
                      toggleSaveVocab(v.id);
                      toast(isSaved ? `Đã bỏ lưu "${v.word}"` : `Đã lưu "${v.word}" vào SRS`, "success");
                    }}
                  >
                    {isSaved ? <BookmarkCheck className="h-3.5 w-3.5 text-success" /> : <BookmarkPlus className="h-3.5 w-3.5" />}
                    {isSaved ? "Đã lưu" : "Lưu từ"}
                  </Button>
                  <a
                    href={getOxfordDictionaryUrl(v.word)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl border border-border px-3 py-1.5 text-xs font-semibold text-primary hover:bg-muted"
                  >
                    Oxford <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
              <p className="text-base font-bold text-primary">{v.meaning}</p>
              <div className="rounded-xl bg-muted/50 p-3 text-sm space-y-1">
                <p className="italic">&ldquo;{v.example}&rdquo;</p>
                <p className="text-xs text-muted-foreground">{v.translation}</p>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                <Badge variant="secondary">{v.topic}</Badge>
                {v.wordFamily.length > 0 && <Badge variant="secondary">Family: {v.wordFamily.join(", ")}</Badge>}
                {v.collocations.length > 0 && <Badge variant="secondary">Collocations: {v.collocations.join(", ")}</Badge>}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
