import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Headphones,
  BookOpen,
  Sparkles,
  Coffee,
  GraduationCap,
  Map,
  Layers,
  ShieldCheck,
  ChevronDown,
  Volume2,
  FileText,
  Award,
  CheckCircle2,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Mascot } from "@/components/brand/Mascot";
import { FAQS } from "@/data/faqs";
import { TOTAL_VOCAB_COUNT } from "@/data/vocabulary";
import { DICTATION_LESSONS } from "@/data/dictation-lessons";
import { GRAMMAR_LESSONS } from "@/data/grammar";
import { TOEIC_QUESTIONS } from "@/data/toeic-questions";

export default function LandingPage() {
  const features = [
    {
      icon: Headphones,
      title: "Nghe chép chính tả thông minh",
      desc: "5 cấp độ từ Beginner đến Advanced. Chấm bài theo từng từ bằng Levenshtein Distance, hiện từ sai/thiếu/thừa, gợi ý chữ cái đầu và phím tắt mượt mà.",
      href: "/dictation",
    },
    {
      icon: BookOpen,
      title: "Từ vựng TOEIC & Sổ tay cá nhân",
      desc: `${TOTAL_VOCAB_COUNT} mục từ vựng gốc biên soạn sẵn (cấu trúc mở rộng 2.000+), ưu tiên IPA Anh-Anh, collocations, word family, import/export CSV & AI Auto Fill.`,
      href: "/vocabulary",
    },
    {
      icon: Layers,
      title: "Flashcard 3D & Ôn tập SRS (SM-2)",
      desc: "Lật thẻ mượt mà, đa chế độ luyện (Trắc nghiệm, Gõ từ, Nghe chọn, Nối cặp), tự động tính lịch ôn ngắt quãng theo kết quả học thực tế.",
      href: "/flashcards",
    },
    {
      icon: Volume2,
      title: "Listening Parts 1–4 & Reading Parts 5–7",
      desc: "Đủ 7 Part mô phỏng chuẩn TOEIC, chỉnh cỡ chữ khi đọc, tra cứu từ nhanh khi bôi đen, tự động lưu câu sai vào Sổ tay lỗi sai.",
      href: "/reading",
    },
    {
      icon: Sparkles,
      title: "Gia sư cá nhân Dương AI",
      desc: "Giải thích chi tiết bằng tiếng Việt (tích hợp Gemini API + dự phòng OpenAI), phân tích cấu trúc câu, mẹo tránh bẫy và lưu từ trực tiếp.",
      href: "/tutor",
    },
    {
      icon: Coffee,
      title: "Dương's Study Space",
      desc: "Không gian học thư giãn tích hợp nhạc nền Lo-fi Web Audio bản quyền sạch, 9 kênh âm thanh môi trường, Pomodoro bền bỉ xuyên trang & Focus Mode.",
      href: "/study-space",
    },
  ];

  const roadmapSteps = [
    { range: "0 – 350", title: "Xây gốc", desc: "Từ loại, âm cơ bản, Dictation Level 1" },
    { range: "350 – 500", title: "Tăng tốc", desc: "Part 1–2, Part 5 cốt lõi, Word Families" },
    { range: "500 – 650", title: "Bứt phá", desc: "Dictation Level 3, Part 3–4–6, Mini Test" },
    { range: "650 – 750", title: "Chiến thuật", desc: "Part 7 đoạn kép, tốc độ tự nhiên" },
    { range: "750 – 900+", title: "Chinh phục", desc: "Đa giọng US/UK/CA/AU, Full Test nghiêm túc" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/">
            <Logo />
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Tính năng</a>
            <a href="#dictation" className="hover:text-foreground transition-colors">Dictation</a>
            <a href="#roadmap" className="hover:text-foreground transition-colors">Lộ trình</a>
            <a href="#study-space" className="hover:text-foreground transition-colors">Study Space</a>
            <a href="#faq" className="hover:text-foreground transition-colors">FAQ</a>
          </nav>
          <div className="flex items-center gap-2.5">
            <Link
              href="/login"
              className="rounded-xl px-3.5 py-2 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
            >
              Đăng nhập
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-xl gradient-bg px-4 py-2 text-sm font-semibold text-white shadow-glow hover:opacity-95 transition-opacity"
            >
              Bắt đầu học miễn phí
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 sm:py-24">
        <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[420px] w-[820px] rounded-full bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1.5 text-xs font-bold text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                Nền tảng EdTech TOEIC 300–990 kết hợp Aesthetic Study Space
              </div>
              <h1 className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-[1.12]">
                Luyện thi TOEIC cùng{" "}
                <span className="gradient-text">Dương Đây Rồi!</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                <strong>Học mỗi ngày – Tiến bộ mỗi ngày – Chinh phục TOEIC cùng Dương!</strong>{" "}
                Kết hợp nghe chép chính tả thông minh, từ vựng Anh-Anh + ôn tập ngắt quãng SRS,
                đủ 7 Part TOEIC, gia sư Dương AI và góc học tập thư giãn có nhạc nền không lời.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/onboarding"
                  className="inline-flex items-center gap-2 rounded-2xl gradient-bg px-6 py-3.5 text-base font-bold text-white shadow-glow hover:opacity-95 transition-all"
                >
                  Bắt đầu học miễn phí
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded-2xl border border-border bg-card px-6 py-3.5 text-base font-bold text-foreground hover:bg-muted transition-all"
                >
                  Mở không gian học ngay
                </Link>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs font-medium text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-success" />
                  {DICTATION_LESSONS.length} bài Dictation (5 cấp độ)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-success" />
                  {GRAMMAR_LESSONS.length} chuyên đề Ngữ pháp
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-success" />
                  {TOEIC_QUESTIONS.length} câu hỏi gốc mô phỏng 7 Part
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-success" />
                  6 Theme + Light / Dark Mode
                </span>
              </div>
            </div>

            {/* Hero Illustration Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl border border-border bg-card/90 backdrop-blur-xl p-6 shadow-2xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-rose-400" />
                    <span className="h-3 w-3 rounded-full bg-amber-400" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400" />
                  </div>
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold text-primary">
                    Minh họa Dashboard thực tế
                  </span>
                </div>

                <div className="flex items-center gap-4 rounded-2xl bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 p-4 border border-primary/15">
                  <Mascot size={82} />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-primary uppercase tracking-wider">Dương AI nhắc bạn</div>
                    <div className="mt-1 font-heading font-bold text-base">Sẵn sàng 15 phút hôm nay?</div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      Tất cả số liệu trên Dashboard của bạn đều được tính từ hoạt động học thực tế — không số liệu ảo.
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
                  <div className="rounded-2xl border border-border bg-background p-3">
                    <div className="text-lg font-extrabold text-primary font-mono">{TOTAL_VOCAB_COUNT}</div>
                    <div className="text-[11px] text-muted-foreground">Từ vựng gốc</div>
                  </div>
                  <div className="rounded-2xl border border-border bg-background p-3">
                    <div className="text-lg font-extrabold text-secondary font-mono">{DICTATION_LESSONS.length}</div>
                    <div className="text-[11px] text-muted-foreground">Bài nghe chép</div>
                  </div>
                  <div className="rounded-2xl border border-border bg-background p-3">
                    <div className="text-lg font-extrabold text-accent font-mono">9</div>
                    <div className="text-[11px] text-muted-foreground">Âm môi trường</div>
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-border bg-background p-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="h-9 w-9 rounded-xl gradient-bg flex items-center justify-center text-white">
                      <Headphones className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold">Chấm lỗi từng từ tự động</div>
                      <div className="text-[11px] text-muted-foreground">Đúng xanh · Sai đỏ · Thiếu / Thừa</div>
                    </div>
                  </div>
                  <span className="rounded-full bg-success/15 px-2.5 py-1 text-[11px] font-bold text-success">
                    Levenshtein
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-16 sm:py-20 border-t border-border/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">Hệ sinh thái đầy đủ</span>
            <h2 className="mt-2 font-heading text-3xl font-extrabold sm:text-4xl">
              Mọi công cụ cần thiết để tự học TOEIC nghiêm túc
            </h2>
            <p className="mt-3 text-muted-foreground">
              Không phải giao diện demo. Mọi nút bấm, trình phát audio, bộ chấm bài, sổ tay, lịch ôn tập và thống kê đều chạy logic thực sự.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <Link
                  key={f.title}
                  href={f.href}
                  className="group rounded-2xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:gradient-bg group-hover:text-white transition-all">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold">{f.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary">
                    Khám phá ngay <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dictation Highlight */}
      <section id="dictation" className="py-16 sm:py-20 bg-muted/40 border-y border-border/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-primary">Tính năng trọng tâm</span>
            <h2 className="mt-2 font-heading text-3xl font-extrabold sm:text-4xl">
              Nghe chép chính tả thông minh chuẩn Dailydictation
            </h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Chấm câu trả lời bằng thuật toán so khớp cấp độ từ (word-level alignment + Levenshtein Distance). Bỏ qua khác biệt hoa/thường và dấu câu thừa, hỗ trợ 4 giọng Anh (UK/US/CA/AU), tốc độ 0.5x–1.5x, gợi ý chữ cái đầu và lưu từ mới trực tiếp.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Full Dictation", "Fill in the Blank", "Keyword Listening", "Sentence", "Paragraph", "Challenge Mode"].map((m) => (
                <span key={m} className="rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold">
                  {m}
                </span>
              ))}
            </div>
            <Link
              href="/dictation"
              className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground hover:opacity-90"
            >
              Thử nghe chép ngay <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="rounded-3xl border border-border bg-card p-6 shadow-soft space-y-4">
            <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Ví dụ chấm bài trực quan</div>
            <div className="rounded-2xl bg-background border border-border p-4 text-sm leading-loose flex flex-wrap gap-1.5">
              {["The", "hotel", "can"].map((w) => (
                <span key={w} className="rounded-lg bg-success/15 px-2 py-0.5 font-semibold text-success">{w}</span>
              ))}
              <span className="rounded-lg bg-destructive/15 px-2 py-0.5 font-semibold text-destructive line-through">accomodate</span>
              <span className="rounded-lg bg-success/15 px-2 py-0.5 font-semibold text-success">accommodate</span>
              <span className="rounded-lg bg-warning/20 px-2 py-0.5 font-semibold text-warning border border-warning/40">[up]</span>
              {["to", "200", "guests."].map((w) => (
                <span key={w} className="rounded-lg bg-success/15 px-2 py-0.5 font-semibold text-success">{w}</span>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="rounded-xl bg-success/10 p-2.5 text-success font-semibold">● Từ đúng (Xanh)</div>
              <div className="rounded-xl bg-destructive/10 p-2.5 text-destructive font-semibold">● Chính tả (Đỏ)</div>
              <div className="rounded-xl bg-warning/10 p-2.5 text-warning font-semibold">● Từ thiếu (Vàng)</div>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">Cá nhân hóa theo trình độ</span>
            <h2 className="mt-2 font-heading text-3xl font-extrabold sm:text-4xl">
              5 chặng lộ trình từ mất gốc đến 900+
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Làm bài kiểm tra đầu vào nhanh ở bước Onboarding để được gợi ý chặng phù hợp. Không cam kết ảo — tiến độ phụ thuộc vào sự đều đặn thực tế của bạn.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {roadmapSteps.map((s, idx) => (
              <div key={s.range} className="rounded-2xl border border-border bg-card p-5 shadow-soft relative">
                <span className="text-[11px] font-bold text-muted-foreground">Chặng {idx + 1}</span>
                <div className="mt-1 font-heading text-xl font-extrabold text-primary">{s.range}</div>
                <div className="mt-1 font-bold text-sm">{s.title}</div>
                <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2 rounded-2xl border border-primary/30 bg-primary/10 px-5 py-3 text-sm font-bold text-primary hover:bg-primary/15"
            >
              <Map className="h-4 w-4" />
              Thiết lập mục tiêu & làm kiểm tra đầu vào
            </Link>
          </div>
        </div>
      </section>

      {/* Study Space Highlight */}
      <section id="study-space" className="py-16 sm:py-20 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-2 items-center">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-sky-300">
              <Coffee className="h-3.5 w-3.5" />
              Dương&apos;s Study Space
            </span>
            <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
              Góc học tập thư giãn với nhạc nền Lo-fi bản quyền sạch
            </h2>
            <p className="text-slate-300 leading-relaxed">
              8 khung cảnh học tập (Cozy Study Room, Rainy Window, Japanese Cafe, Night City, Forest Cabin, Library, Sunset Beach, Minimal Workspace), trình phát nhạc xuyên trang, Audio Priority Manager tự giảm nhạc khi luyện nghe và Pomodoro chuẩn xác theo timestamp.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/study-space"
                className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-slate-950 hover:bg-slate-100"
              >
                Vào Góc học tập <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/tutor"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/20"
              >
                <Sparkles className="h-4 w-4" /> Trò chuyện Dương AI
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur-lg p-5">
              <GraduationCap className="h-6 w-6 text-sky-300" />
              <div className="mt-3 font-bold">20 chuyên đề Ngữ pháp</div>
              <div className="mt-1 text-xs text-slate-300">Giải thích tiếng Việt, công thức, dấu hiệu & bài tập</div>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur-lg p-5">
              <FileText className="h-6 w-6 text-violet-300" />
              <div className="mt-3 font-bold">Reading & Highlight</div>
              <div className="mt-1 text-xs text-slate-300">Chỉnh cỡ chữ, bôi đen từ tra nhanh & sổ tay lỗi sai</div>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur-lg p-5">
              <Award className="h-6 w-6 text-amber-300" />
              <div className="mt-3 font-bold">Mini & Full Test</div>
              <div className="mt-1 text-xs text-slate-300">Đồng hồ đếm ngược, tự tắt nhạc & khóa gợi ý AI khi thi</div>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur-lg p-5">
              <ShieldCheck className="h-6 w-6 text-emerald-300" />
              <div className="mt-3 font-bold">Bảo mật & Minh bạch</div>
              <div className="mt-1 text-xs text-slate-300">Supabase RLS, không đánh giá giả, không hardcode API Key</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">Giải đáp minh bạch</span>
            <h2 className="mt-2 font-heading text-3xl font-extrabold">Câu hỏi thường gặp</h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl border border-border bg-card p-5 shadow-soft"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-bold text-sm sm:text-base">
                  <span>{item.question}</span>
                  <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform group-open:rotate-180 shrink-0" />
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <Logo />
            <p className="mt-2 text-xs text-muted-foreground max-w-sm">
              Học mỗi ngày – Tiến bộ mỗi ngày – Chinh phục TOEIC cùng Dương!
              Nội dung mặc định tự biên soạn, không sao chép ETS hay Oxford trái phép.
            </p>
          </div>
          <div className="flex flex-wrap gap-5 text-xs font-semibold text-muted-foreground">
            <Link href="/dashboard" className="hover:text-primary">Tổng quan</Link>
            <Link href="/dictation" className="hover:text-primary">Dictation</Link>
            <Link href="/vocabulary" className="hover:text-primary">Từ vựng</Link>
            <Link href="/study-space" className="hover:text-primary">Study Space</Link>
            <Link href="/login" className="hover:text-primary">Đăng nhập</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
