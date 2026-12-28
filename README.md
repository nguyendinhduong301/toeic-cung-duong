# Luyện thi TOEIC cùng Dương Đây Rồi! (TOEIC with Duong)

> **Học mỗi ngày – Tiến bộ mỗi ngày – Chinh phục TOEIC cùng Dương!**

Nền tảng EdTech luyện thi TOEIC 300–990 kết hợp:
- Nghe chép chính tả thông minh (Levenshtein word-level alignment)
- Kho từ vựng TOEIC (ưu tiên IPA Anh-Anh + liên kết Oxford Learner's Dictionaries) & Sổ tay cá nhân (CRUD, CSV Import/Export, AI Auto Fill)
- Flashcard 3D + Vocabulary Games & Ôn tập ngắt quãng SM-2 (SRS)
- TOEIC Listening (Parts 1–4), Reading (Parts 5–7), 20 chuyên đề Ngữ pháp, Mini Test & Full Test Simulator
- Gia sư cá nhân **Dương AI** (Gemini API + dự phòng OpenAI + chế độ Local Fallback)
- Từ điển thông minh (popup tra nhanh khi bôi đen từ trên mọi trang!)
- Sổ tay lỗi sai tự động, Lộ trình học cá nhân hóa, Thử thách mỗi ngày, Thống kê chuyên sâu (Recharts + Heatmap + Radar 7 Part)
- **Dương's Study Space**: Nhạc nền Lo-fi Web Audio bản quyền sạch xuyên trang, Audio Priority Manager tự giảm nhạc khi luyện nghe, 9 kênh Ambient Mixer + preset, Pomodoro timestamp bền bỉ xuyên trang, To-do list & Focus Mode
- Shadowing ghi âm giọng nói cục bộ (`MediaRecorder`) + Speech-to-Text diff (không giả lập điểm phát âm)
- Admin Dashboard có kiểm tra phân quyền (`user` / `admin` / `super_admin`)

## Ghi chú minh bạch về dữ liệu mẫu hiện tại
Toàn bộ nội dung đều được **tự biên soạn gốc**, không sao chép ETS hay sách TOEIC thương mại, không có số liệu thành viên giả hay đánh giá người dùng giả:
- **Từ vựng TOEIC:** **624** mục từ/cụm từ gốc duy nhất (đã loại trùng lặp theo `word + pos` từ 648 dòng biên soạn), cấu trúc DB sẵn sàng mở rộng lên 2.000+ từ.
- **Dictation:** **30** bài phân bổ đều 5 cấp độ (6 bài/cấp độ) trên 14 chủ đề.
- **Ngữ pháp:** **20** chuyên đề kèm công thức, dấu hiệu, ví dụ và bài tập nhanh.
- **Câu hỏi TOEIC:** **39** câu hỏi gốc đầy đủ Part 1–7 (P1: 6, P2: 8, P3: 3, P4: 3, P5: 12, P6: 3, P7: 4) + 5 preset Mini Test + khung Full Test Simulator chuẩn 200 slot sẵn sàng để Admin nạp thêm đề.
- **Audio học tập:** Web Speech API (ưu tiên `en-GB` cho từ vựng; hỗ trợ `en-GB`, `en-US`, `en-CA`, `en-AU` cho luyện nghe) kèm ghi rõ nguồn TTS trình duyệt — không gắn nhãn Oxford giả.
- **Nhạc nền Study Space:** Tổng hợp trực tiếp bằng Web Audio API ngay trên trình duyệt — 100% miễn bản quyền, không lỗi URL ngoài.

## Chạy trên máy local

```bash
cd toeic-with-duong
npm install
cp .env.example .env.local
npm run dev
```

Mở `http://localhost:3000`. Khi chưa điền API Key hoặc Supabase, website vẫn hoạt động đầy đủ ở **Chế độ trải nghiệm Local** (`localStorage`).

## Kiểm thử & Build

```bash
npm run typecheck   # Kiểm tra TypeScript
npm run test        # Chạy unit test Vitest (dictation, SRS, scoring)
npm run build       # Build production Next.js
npm run test:e2e    # Chạy Playwright E2E (cần cài Chromium: npx playwright install)
```

## Cấu hình Supabase (tùy chọn)
1. Tạo project mới trên [Supabase](https://supabase.com).
2. Mở SQL Editor và chạy lần lượt:
   - `supabase/schema.sql`
   - `supabase/seed.sql`
3. Điền `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` vào `.env.local`.
4. Nếu muốn đăng nhập Google, bật Google Provider trong Supabase Auth và đặt `NEXT_PUBLIC_GOOGLE_OAUTH_ENABLED=true`.

## Cấu hình Gemini AI / OpenAI (tùy chọn)
Điền `GEMINI_API_KEY` (ưu tiên) hoặc `OPENAI_API_KEY` vào `.env.local`. Không bao giờ commit `.env.local` hoặc hardcode khóa vào mã nguồn.

## Cấu hình phát âm Cloud TTS (tùy chọn)
Hook API nằm tại `src/app/api/tts/route.ts`. Bạn có thể điền `AZURE_SPEECH_KEY`/`AZURE_SPEECH_REGION` hoặc `GOOGLE_TTS_API_KEY` trong `.env.local`.

## Hướng dẫn tạo tài khoản Admin
- **Trên Supabase:** Chạy lệnh SQL sau khi đã đăng ký tài khoản thường:
  ```sql
  insert into public.user_roles (user_id, role_id)
  select p.id, r.id from public.profiles p, public.roles r
  where p.email = 'admin@yourdomain.com' and r.name = 'super_admin'
  on conflict do nothing;
  ```
- **Trên Local Mode:** Đăng ký 1 tài khoản ở `/register`, sau đó trong DevTools Application → Local Storage key `toeic-with-duong-app-v1`, đổi `role` của tài khoản từ `"user"` thành `"admin"` để truy cập `/admin`.

## Deploy lên Vercel
1. Đẩy thư mục `toeic-with-duong` lên GitHub.
2. Import repository vào Vercel.
3. Khai báo các biến môi trường từ `.env.example`.
4. Deploy.
