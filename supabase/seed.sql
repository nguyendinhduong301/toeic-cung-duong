-- ============================================================
-- Seed Data for Luyện thi TOEIC cùng Dương Đây Rồi!
-- Run after supabase/schema.sql
-- ============================================================

insert into public.roles (name) values ('user'), ('admin'), ('super_admin')
on conflict (name) do nothing;

insert into public.music_genres (id, name) values
  ('lofi', 'Lo-fi Chill'),
  ('piano', 'Relaxing Piano'),
  ('focus', 'Deep Focus'),
  ('acoustic', 'Acoustic Instrumental'),
  ('jazz', 'Jazz Coffee'),
  ('ambient', 'Ambient Music'),
  ('classical', 'Classical Instrumental')
on conflict (id) do nothing;

insert into public.ambient_sounds (id, name, emoji) values
  ('rain', 'Tiếng mưa', '🌧️'),
  ('thunder', 'Sấm nhẹ', '⛈️'),
  ('cafe', 'Quán cà phê', '☕'),
  ('fireplace', 'Lò sưởi', '🔥'),
  ('ocean', 'Sóng biển', '🌊'),
  ('wind', 'Tiếng gió', '🍃'),
  ('birds', 'Tiếng chim', '🐦'),
  ('whiteNoise', 'White Noise', '📻'),
  ('brownNoise', 'Brown Noise', '🎧')
on conflict (id) do nothing;

insert into public.achievements (id, title, description, xp_reward, category) values
  ('first-step', 'Bước chân đầu tiên', 'Hoàn thành hoạt động học tập đầu tiên cùng Dương', 50, 'starter'),
  ('vocab-10', 'Khởi động từ vựng', 'Học hoặc lưu 10 từ vựng TOEIC', 60, 'vocab'),
  ('vocab-100', 'Chiến thần 100 từ', 'Chinh phục 100 từ vựng TOEIC', 300, 'vocab'),
  ('vocab-500', 'Bậc thầy 500 từ', 'Tích lũy 500 từ vựng trong hệ thống SRS', 800, 'vocab'),
  ('dict-perfect', 'Chính xác 100%', 'Đạt 100% độ chính xác trong một bài Dictation', 120, 'dictation'),
  ('streak-7', 'Tuần lễ rực lửa', 'Duy trì chuỗi học liên tục 7 ngày', 250, 'streak'),
  ('streak-30', 'Kỷ luật sắt đá', 'Duy trì chuỗi học liên tục 30 ngày', 1000, 'streak'),
  ('full-test-1', 'Chiến binh Full Test', 'Hoàn thành bài thi thử Full Test đầu tiên', 350, 'test')
on conflict (id) do nothing;

insert into public.vocabulary_topics (slug, name, description) values
  ('essential', 'Essential TOEIC Vocabulary', 'Từ vựng cốt lõi tần suất cao'),
  ('business', 'Business', 'Kinh doanh và quản trị doanh nghiệp'),
  ('office', 'Office', 'Giao tiếp và thiết bị văn phòng'),
  ('contracts', 'Contracts', 'Hợp đồng và điều khoản thương mại'),
  ('finance', 'Finance', 'Tài chính, ngân sách và báo cáo'),
  ('banking', 'Banking', 'Ngân hàng và giao dịch thanh toán'),
  ('hr', 'Human Resources', 'Nhân sự và phúc lợi lao động'),
  ('recruitment', 'Recruitment', 'Tuyển dụng và phỏng vấn'),
  ('travel', 'Travel', 'Du lịch, sân bay và lịch trình'),
  ('hotels', 'Hotels', 'Khách sạn và dịch vụ lưu trú')
on conflict (slug) do nothing;

insert into public.motivational_quotes (text_vi, author) values
  ('Học mỗi ngày – Tiến bộ mỗi ngày – Chinh phục TOEIC cùng Dương!', 'Dương Đây Rồi!'),
  ('Một ngày học 20 phút đều đặn luôn thắng một tuần học dồn rồi bỏ cuộc.', 'Dương AI'),
  ('Mỗi câu nghe chép sai hôm nay là một điểm bạn sẽ giữ được trong phòng thi.', 'Dictation Mindset');
