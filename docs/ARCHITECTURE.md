# Kiến trúc hệ thống — Luyện thi TOEIC cùng Dương Đây Rồi!

## Tổng quan
Ứng dụng xây dựng trên **Next.js 15 App Router**, **React 19**, **TypeScript (strict)** và **Tailwind CSS v3.4**.

- **UI/UX**: Thiết kế theo phong cách *Premium EdTech SaaS + Aesthetic Study Space* với 6 theme tùy chọn (`lavender`, `ocean`, `matcha`, `coffee`, `midnight`, `minimal`), hỗ trợ Light/Dark mode, Reduced Motion và thay đổi cỡ chữ Reading/Dictation.
- **State & Local Experience Mode**: Sử dụng **Zustand** (`persist` vào `localStorage`) để toàn bộ tính năng hoạt động thật ngay cả khi chưa cấu hình Supabase hoặc Gemini API Key.
- **Cloud Ready**: Sẵn sàng kết nối **Supabase Database/Auth/Storage** (schema đầy đủ + RLS trong `supabase/schema.sql`), **Gemini API** (ưu tiên) và **OpenAI API** (dự phòng) thông qua Route Handlers server-side.
- **Audio Architecture**:
  - `src/lib/ambient-audio.ts`: Tổng hợp nhạc nền Lo-fi và 9 kênh âm thanh môi trường trực tiếp bằng Web Audio API (100% miễn bản quyền, không link ngoài dễ lỗi).
  - `src/lib/speech.ts`: **Audio Priority Manager** tự động hạ nhỏ nhạc nền khi audio học tập (Từ vựng, Dictation, Listening, Shadowing, AI TTS) phát và tự khôi phục khi kết thúc.
  - `src/app/api/tts/route.ts`: Hook tích hợp Azure Speech / Google Cloud TTS khi có khóa API.
- **Algorithms (có unit test Vitest)**:
  - `src/lib/dictation.ts`: Word-level alignment (DP) + Levenshtein distance.
  - `src/lib/srs.ts`: SM-2 Spaced Repetition.
  - `src/lib/scoring.ts`: Tính Level/XP, Streak, ước tính điểm TOEIC trung thực (chỉ tính khi đủ ≥ 6 câu).
