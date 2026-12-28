import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getServerAiProvider } from "@/lib/supabase/config";
import { VOCABULARY_BANK } from "@/data/vocabulary";

const requestSchema = z.object({
  mode: z.enum(["chat", "explain", "autofill"]).default("chat"),
  message: z.string().min(1).max(3000),
  context: z.string().max(3000).optional(),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(3000),
      })
    )
    .max(12)
    .optional(),
});

// Simple per-IP in-memory rate limit (20 req/min)
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(ip);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (bucket.count >= 20) return false;
  bucket.count += 1;
  return true;
}

const SYSTEM_PROMPT = `Bạn là Dương AI — gia sư TOEIC thân thiện, chuyên nghiệp của nền tảng "Luyện thi TOEIC cùng Dương Đây Rồi!".
Nguyên tắc bắt buộc:
- Trả lời bằng tiếng Việt rõ ràng, dễ hiểu (phù hợp người mất gốc đến 990).
- Khi giải thích câu hỏi TOEIC: nêu đáp án đúng, dịch câu hỏi và từng lựa chọn, giải thích lý do đúng/sai, phân tích cấu trúc/ngữ pháp, từ vựng, collocations, dấu hiệu nhận biết và mẹo thi.
- KHÔNG bịa đặt điểm số người dùng, nguồn từ điển Oxford hay dữ liệu không có thật.
- KHÔNG tự ý thay đổi đáp án đã được kiểm duyệt trong context.`;

function buildLocalFallbackReply(mode: string, message: string, context?: string): string {
  const lower = message.toLowerCase();

  if (mode === "autofill") {
    const word = message.trim().toLowerCase();
    const matched = VOCABULARY_BANK.find((v) => v.word.toLowerCase() === word);
    if (matched) {
      return JSON.stringify({
        word: matched.word,
        pos: matched.pos,
        ukIpa: matched.ukIpa,
        meaning: matched.meaning,
        example: matched.example,
        translation: matched.translation,
        wordFamily: matched.wordFamily,
        collocations: matched.collocations,
        synonyms: matched.synonyms,
        antonyms: matched.antonyms,
        source: "Local TOEIC Bank (chưa cấu hình Gemini API)",
      });
    }
    return JSON.stringify({
      word: message.trim(),
      pos: "Noun / Verb",
      ukIpa: "",
      meaning: "",
      example: "",
      translation: "",
      wordFamily: [],
      collocations: [],
      synonyms: [],
      antonyms: [],
      source: "Gợi ý trống — hãy nhập tay hoặc cấu hình GEMINI_API_KEY để AI tự động điền",
    });
  }

  if (mode === "explain" && context) {
    return `### Giải thích từ Dương AI *(Chế độ cục bộ — chưa cấu hình API Key)*\n\n${context}\n\n**Gợi ý hỏi thêm:** Để bật phân tích sâu từng đáp án và sinh bài tập tương tự tự động bằng AI trực tuyến, bạn hãy thêm \`GEMINI_API_KEY\` hoặc \`OPENAI_API_KEY\` vào file \`.env.local\` nhé!\n\nMẹo nhanh:\n- Đọc kỹ **từ khóa ngay trước/sau chỗ trống** (xác định từ loại, thì hoặc linking verb).\n- Gạch chân **dấu hiệu thời gian** hoặc **liên từ nguyên nhân/tương phản** (since, although, despite).\n- Với câu nghe, chú ý **từ đồng nghĩa (paraphrase)** giữa audio và đáp án.`;
  }

  if (lower.includes("remain") || lower.includes("voluntary")) {
    return `### Phân tích nhanh cấu trúc \`remain + adjective\`\n\n- **remain** là **linking verb** (động từ nối), nên đi kèm **tính từ** (KHÔNG dùng trạng từ).\n- Ví dụ: *Enrollment will remain **voluntary** throughout the second year.*\n- Nghĩa: Việc đăng ký vẫn mang tính tự nguyện (vì *managers cannot require employees to join*).\n\n*(Lưu ý: Hệ thống đang chạy ở Chế độ Local. Cấu hình \`GEMINI_API_KEY\` trong \`.env.local\` để trò chuyện không giới hạn cùng Dương AI trực tuyến!)*`;
  }

  const matchedWord = VOCABULARY_BANK.find((v) => lower.includes(v.word.toLowerCase()) && v.word.length >= 4);
  if (matchedWord) {
    return `### Từ vựng tìm thấy trong kho nội bộ: **${matchedWord.word}**\n\n- **Loại từ:** ${matchedWord.pos}\n- **IPA (Anh-Anh):** \`${matchedWord.ukIpa}\`\n- **Nghĩa tiếng Việt:** ${matchedWord.meaning}\n- **Ví dụ TOEIC:** *${matchedWord.example}*\n- **Dịch:** ${matchedWord.translation}\n- **Collocations:** ${matchedWord.collocations.join(", ") || "Đang cập nhật"}\n- **Họ từ:** ${matchedWord.wordFamily.join(", ") || "Đang cập nhật"}\n\n*Nguồn: ${matchedWord.source}. Cấu hình \`GEMINI_API_KEY\` để mở khóa trả lời AI trực tuyến.*`;
  }

  return `Xin chào! Mình là **Dương AI** 👋\n\nHiện tại server chưa có \`GEMINI_API_KEY\` hoặc \`OPENAI_API_KEY\` nên mình đang phản hồi ở **Chế độ Local**.\n\nBạn vẫn có thể:\n1. Tra nhanh từ vựng TOEIC bằng cách gõ tên từ (ví dụ: \`accommodate\`, \`mandatory\`, \`reimburse\`, \`remain\`).\n2. Dùng **Từ điển thông minh**, **Nghe chép chính tả**, **Flashcard SRS**, **Listening/Reading**, **Mini Test / Full Test** và **Góc học tập** hoàn toàn bình thường.\n3. Khi sẵn sàng, thêm \`GEMINI_API_KEY\` vào \`.env.local\` và khởi động lại server để kích hoạt gia sư Gemini AI đầy đủ!`;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "Bạn gửi quá nhanh. Vui lòng đợi 1 phút rồi thử lại." },
      { status: 429 }
    );
  }

  try {
    const json = await req.json();
    const parsed = requestSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: "Dữ liệu gửi lên không hợp lệ." }, { status: 400 });
    }

    const { mode, message, context, history } = parsed.data;
    const provider = getServerAiProvider();

    if (provider === "gemini" && process.env.GEMINI_API_KEY) {
      const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
      const promptText =
        mode === "autofill"
          ? `Return ONLY valid JSON (no markdown fences) for the English TOEIC word "${message}" with keys: word, pos, ukIpa, meaning (Vietnamese), example (TOEIC context), translation (Vietnamese), wordFamily (string[]), collocations (string[]), synonyms (string[]), antonyms (string[]).`
          : `${SYSTEM_PROMPT}${context ? `\n\nNgữ cảnh hiện tại:\n${context}` : ""}\n\n${
              history?.map((h) => `${h.role === "user" ? "Học viên" : "Dương AI"}: ${h.content}`).join("\n") ?? ""
            }\nHọc viên: ${message}`;

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
          process.env.GEMINI_API_KEY
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: promptText }] }],
          }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
        return NextResponse.json({ reply, provider: `Gemini (${model})` });
      }
    }

    if (provider === "openai" && process.env.OPENAI_API_KEY) {
      const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...(context ? [{ role: "system", content: `Ngữ cảnh:\n${context}` }] : []),
            ...(history ?? []),
            { role: "user", content: message },
          ],
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const reply = data?.choices?.[0]?.message?.content || "";
        return NextResponse.json({ reply, provider: `OpenAI (${model})` });
      }
    }

    return NextResponse.json({
      reply: buildLocalFallbackReply(mode, message, context),
      provider: "Local Fallback (chưa cấu hình API Key)",
    });
  } catch {
    return NextResponse.json({ error: "Không thể xử lý yêu cầu AI lúc này." }, { status: 500 });
  }
}
