"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  NotebookPen,
  Plus,
  Trash2,
  Star,
  Download,
  Upload,
  Sparkles,
  Search,
  Edit3,
  Check,
  X,
} from "lucide-react";
import { useAppStore, type CustomVocabItem } from "@/store/useAppStore";
import { Card, Button, Input, Badge, Textarea } from "@/components/ui/primitives";
import { EmptyState, ConfirmModal } from "@/components/shared/EmptyState";
import { AudioSpeakButton } from "@/components/shared/AudioSpeakButton";
import { useToast } from "@/components/ui/toast";
import { escapeCSV, parseCSV } from "@/lib/utils";

export default function NotebookPage() {
  const { toast } = useToast();
  const {
    customVocab,
    customSets,
    addCustomVocab,
    updateCustomVocab,
    deleteCustomVocab,
    addCustomSet,
  } = useAppStore();

  const fileRef = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState("");
  const [setFilter, setSetFilter] = useState("all");
  const [onlyFav, setOnlyFav] = useState(false);
  const [newSetName, setNewSetName] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  // Form state
  const [word, setWord] = useState("");
  const [pos, setPos] = useState("Verb");
  const [ukIpa, setUkIpa] = useState("");
  const [meaning, setMeaning] = useState("");
  const [example, setExample] = useState("");
  const [translation, setTranslation] = useState("");
  const [setName, setSetName] = useState(customSets[0] || "Mặc định");
  const [note, setNote] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return customVocab.filter(
      (w) =>
        (!q || w.word.toLowerCase().includes(q) || w.meaning.toLowerCase().includes(q)) &&
        (setFilter === "all" || w.setName === setFilter) &&
        (!onlyFav || w.favorite)
    );
  }, [customVocab, search, setFilter, onlyFav]);

  const handleAutoFill = async () => {
    if (!word.trim()) {
      toast("Hãy nhập từ tiếng Anh trước khi dùng AI Auto Fill!", "info");
      return;
    }
    setAiLoading(true);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "autofill", message: word.trim() }),
      });
      const data = await res.json();
      const cleaned = String(data.reply || "").replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(cleaned);
      if (parsed.pos) setPos(parsed.pos);
      if (parsed.ukIpa) setUkIpa(parsed.ukIpa);
      if (parsed.meaning) setMeaning(parsed.meaning);
      if (parsed.example) setExample(parsed.example);
      if (parsed.translation) setTranslation(parsed.translation);
      toast(parsed.meaning ? "Đã gợi ý thông tin từ! Hãy kiểm tra trước khi lưu." : "Từ chưa có trong kho cục bộ — hãy cấu hình GEMINI_API_KEY hoặc nhập tay.", "info");
    } catch {
      toast("Không thể phân tích tự động — bạn có thể nhập tay trực tiếp.", "error");
    } finally {
      setAiLoading(false);
    }
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!word.trim() || !meaning.trim()) {
      toast("Vui lòng nhập ít nhất từ tiếng Anh và nghĩa tiếng Việt.", "error");
      return;
    }
    const res = addCustomVocab({
      word: word.trim(),
      pos,
      ukIpa,
      meaning: meaning.trim(),
      example: example.trim(),
      translation: translation.trim(),
      wordFamily: [],
      collocations: [],
      synonyms: [],
      antonyms: [],
      topic: "Cá nhân",
      setName,
      note: note.trim(),
      favorite: false,
      source: "Tự thêm trong Sổ tay",
    });
    if (!res.ok) {
      toast(res.error || "Từ bị trùng lặp.", "error");
      return;
    }
    setWord("");
    setUkIpa("");
    setMeaning("");
    setExample("");
    setTranslation("");
    setNote("");
    toast("Đã thêm từ mới vào Sổ tay!", "success");
  };

  const handleExportCSV = () => {
    const header = ["word", "pos", "ukIpa", "meaning", "example", "translation", "setName", "note"];
    const lines = [
      header.join(","),
      ...customVocab.map((w) =>
        [w.word, w.pos, w.ukIpa, w.meaning, w.example, w.translation, w.setName, w.note]
          .map(escapeCSV)
          .join(",")
      ),
    ];
    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "so-tay-tu-vung-duong.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast("Đã xuất file CSV thành công!", "success");
  };

  const handleImportCSV = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const rows = parseCSV(text);
    let added = 0;
    let skipped = 0;
    rows.slice(1).forEach((cols) => {
      if (!cols[0] || !cols[3]) return;
      const res = addCustomVocab({
        word: cols[0],
        pos: cols[1] || "Word",
        ukIpa: cols[2] || "",
        meaning: cols[3],
        example: cols[4] || "",
        translation: cols[5] || "",
        setName: cols[6] || "Mặc định",
        note: cols[7] || "",
        wordFamily: [],
        collocations: [],
        synonyms: [],
        antonyms: [],
        topic: "Import CSV",
        favorite: false,
        source: "Import CSV",
      });
      if (res.ok) added++;
      else skipped++;
    });
    e.target.value = "";
    toast(`Import xong: thêm ${added} từ, bỏ qua ${skipped} từ trùng.`, "success");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
            <NotebookPen className="h-7 w-7 text-primary" />
            Sổ tay từ vựng cá nhân
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Tự thêm, chỉnh sửa, phân bộ từ, chống trùng lặp, AI Auto Fill và Import/Export CSV.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <input ref={fileRef} type="file" accept=".csv" onChange={handleImportCSV} className="hidden" />
          <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
            <Upload className="h-3.5 w-3.5" /> Import CSV
          </Button>
          <Button variant="outline" size="sm" disabled={customVocab.length === 0} onClick={handleExportCSV}>
            <Download className="h-3.5 w-3.5" /> Export CSV
          </Button>
        </div>
      </div>

      {/* Add Word Form */}
      <Card className="p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-base font-bold">Thêm từ vựng mới</h2>
          <Button variant="outline" size="sm" onClick={handleAutoFill} disabled={aiLoading}>
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            {aiLoading ? "Đang gợi ý..." : "AI Auto Fill"}
          </Button>
        </div>
        <form onSubmit={handleAdd} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <Input placeholder="Từ tiếng Anh *" value={word} onChange={(e) => setWord(e.target.value)} />
          <Input placeholder="Loại từ (Verb/Noun...)" value={pos} onChange={(e) => setPos(e.target.value)} />
          <Input placeholder="IPA Anh-Anh (VD: /əˈkɒmədeɪt/)" value={ukIpa} onChange={(e) => setUkIpa(e.target.value)} />
          <select value={setName} onChange={(e) => setSetName(e.target.value)} className="rounded-xl border border-input bg-background px-3 py-2 text-sm">
            {customSets.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <Input placeholder="Nghĩa tiếng Việt *" value={meaning} onChange={(e) => setMeaning(e.target.value)} className="sm:col-span-2" />
          <Input placeholder="Ví dụ tiếng Anh" value={example} onChange={(e) => setExample(e.target.value)} className="sm:col-span-2" />
          <Input placeholder="Bản dịch ví dụ" value={translation} onChange={(e) => setTranslation(e.target.value)} className="sm:col-span-2" />
          <Input placeholder="Ghi chú riêng" value={note} onChange={(e) => setNote(e.target.value)} />
          <Button type="submit" variant="gradient">
            <Plus className="h-4 w-4" /> Lưu từ vào sổ tay
          </Button>
        </form>
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-border/70">
          <Input
            placeholder="Tạo bộ từ mới..."
            value={newSetName}
            onChange={(e) => setNewSetName(e.target.value)}
            className="max-w-xs h-8 text-xs"
          />
          <Button
            size="sm"
            variant="secondary"
            onClick={() => {
              if (!newSetName.trim()) return;
              addCustomSet(newSetName);
              setSetName(newSetName.trim());
              setNewSetName("");
              toast("Đã tạo bộ từ mới!", "success");
            }}
          >
            Thêm bộ từ
          </Button>
        </div>
      </Card>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-3" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Tìm trong sổ tay..." className="pl-9" />
        </div>
        <select value={setFilter} onChange={(e) => setSetFilter(e.target.value)} className="rounded-xl border border-input bg-background px-3 py-2 text-sm h-10">
          <option value="all">Tất cả bộ từ ({customVocab.length})</option>
          {customSets.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <Button variant={onlyFav ? "default" : "outline"} size="sm" onClick={() => setOnlyFav((v) => !v)}>
          <Star className={`h-3.5 w-3.5 ${onlyFav ? "fill-current" : ""}`} /> Yêu thích
        </Button>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<NotebookPen className="h-7 w-7" />}
          title="Sổ tay chưa có từ phù hợp"
          description="Hãy tự thêm từ mới ở biểu mẫu phía trên, hoặc lưu trực tiếp từ trang Nghe chép chính tả, Reading và Từ điển."
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <EditableVocabCard
              key={item.id}
              item={item}
              editing={editingId === item.id}
              onStartEdit={() => setEditingId(item.id)}
              onCancelEdit={() => setEditingId(null)}
              onSave={(patch) => {
                updateCustomVocab(item.id, patch);
                setEditingId(null);
                toast("Đã cập nhật từ vựng!", "success");
              }}
              onToggleFav={() => updateCustomVocab(item.id, { favorite: !item.favorite })}
              onDelete={() => setDeleteId(item.id)}
            />
          ))}
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteId)}
        danger
        title="Xóa từ vựng này?"
        description="Hành động này sẽ xóa từ khỏi sổ tay cá nhân trên thiết bị hiện tại."
        confirmLabel="Xóa"
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) deleteCustomVocab(deleteId);
          setDeleteId(null);
          toast("Đã xóa từ vựng.", "info");
        }}
      />
    </div>
  );
}

function EditableVocabCard({
  item,
  editing,
  onStartEdit,
  onCancelEdit,
  onSave,
  onToggleFav,
  onDelete,
}: {
  item: CustomVocabItem;
  editing: boolean;
  onStartEdit: () => void;
  onCancelEdit: () => void;
  onSave: (patch: Partial<CustomVocabItem>) => void;
  onToggleFav: () => void;
  onDelete: () => void;
}) {
  const [m, setM] = useState(item.meaning);
  const [n, setN] = useState(item.note);

  return (
    <Card className="p-4 flex flex-col justify-between gap-3">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-heading text-lg font-extrabold">{item.word}</h3>
            <div className="text-xs font-mono text-muted-foreground">
              {item.pos} {item.ukIpa ? `· ${item.ukIpa}` : ""}
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button type="button" onClick={onToggleFav} className="p-1.5 rounded-lg hover:bg-muted" aria-label="Yêu thích">
              <Star className={`h-4 w-4 ${item.favorite ? "text-amber-500 fill-current" : "text-muted-foreground"}`} />
            </button>
            <button type="button" onClick={onStartEdit} className="p-1.5 rounded-lg hover:bg-muted" aria-label="Sửa từ">
              <Edit3 className="h-4 w-4 text-muted-foreground" />
            </button>
            <button type="button" onClick={onDelete} className="p-1.5 rounded-lg hover:bg-muted text-destructive" aria-label="Xóa từ">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {editing ? (
          <div className="mt-2 space-y-2">
            <Input value={m} onChange={(e) => setM(e.target.value)} placeholder="Nghĩa tiếng Việt" />
            <Textarea value={n} onChange={(e) => setN(e.target.value)} placeholder="Ghi chú" className="min-h-[60px]" />
            <div className="flex gap-1.5">
              <Button size="sm" onClick={() => onSave({ meaning: m, note: n })}><Check className="h-3.5 w-3.5" /> Lưu</Button>
              <Button size="sm" variant="outline" onClick={onCancelEdit}><X className="h-3.5 w-3.5" /> Hủy</Button>
            </div>
          </div>
        ) : (
          <div className="mt-2 space-y-1.5">
            <p className="text-sm font-semibold">{item.meaning}</p>
            {item.example && <p className="text-xs italic text-muted-foreground">&ldquo;{item.example}&rdquo;</p>}
            {item.note && <p className="text-xs rounded-lg bg-muted/60 px-2.5 py-1.5">{item.note}</p>}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-border/70">
        <Badge variant="secondary">{item.setName}</Badge>
        <AudioSpeakButton text={item.word} accent="en-GB" label="UK" />
      </div>
    </Card>
  );
}
