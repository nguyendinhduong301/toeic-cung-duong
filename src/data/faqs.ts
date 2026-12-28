export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "Tôi có thể học miễn phí khi chưa cấu hình API Key hoặc Supabase không?",
    answer:
      "Có! Website hỗ trợ đầy đủ Chế độ trải nghiệm Local. Mọi dữ liệu học tập như sổ tay từ vựng, lịch sử nghe chép chính tả, SRS, lỗi sai, Pomodoro và cài đặt đều được lưu tự động ngay trên trình duyệt. Khi bạn cấu hình Supabase và Gemini API trong file .env.local, hệ thống tự động mở khóa đồng bộ đám mây và AI trực tuyến.",
  },
  {
    question: "Phát âm từ vựng Anh-Anh hoạt động như thế nào?",
    answer:
      "Hệ thống ưu tiên giọng Anh-Anh (en-GB) thông qua DictionaryProvider & AudioProvider có thể mở rộng. Khi chưa có khóa API Oxford hoặc Cloud TTS, ứng dụng sử dụng Web Speech API trên trình duyệt (ghi rõ nguồn phát âm thực tế là TTS trình duyệt) kèm đường dẫn tra cứu trực tiếp sang Oxford Learner's Dictionaries.",
  },
  {
    question: "Nhạc nền trong Góc học tập có vi phạm bản quyền không?",
    answer:
      "Không. Nhạc nền và 9 kênh âm thanh môi trường mặc định được tổng hợp trực tiếp bằng Web Audio API ngay trên trình duyệt, không tải lậu từ YouTube hay Spotify và không phụ thuộc đường dẫn ngoài dễ lỗi. Admin cũng có thể tải lên các bản nhạc hợp lệ có ghi rõ giấy phép và attribution.",
  },
  {
    question: "Audio Priority Manager xử lý nhạc nền khi tôi luyện nghe ra sao?",
    answer:
      "Khi bạn nhấn nghe phát âm từ vựng, Dictation, Listening, Shadowing hoặc phát âm từ Dương AI, âm lượng nhạc nền sẽ tự động giảm/tạm dừng để bạn tập trung nghe rõ nhất, rồi tự động khôi phục khi audio học tập kết thúc. Trong chế độ Full Test nghiêm túc, nhạc nền mặc định được tắt.",
  },
  {
    question: "Điểm TOEIC ước tính có phải cam kết điểm thi thật không?",
    answer:
      "Không. Điểm TOEIC trên hệ thống chỉ là điểm ước tính dựa trên tỷ lệ trả lời đúng của bạn trong các bài luyện tập và đề mô phỏng nhằm giúp theo dõi tiến độ. Kết quả thi chính thức phụ thuộc vào bài thi thực tế và năng lực ngày thi.",
  },
  {
    question: "Dữ liệu câu hỏi và từ vựng có sao chép từ ETS hay sách thương mại không?",
    answer:
      "Không. Toàn bộ câu hỏi, bài nghe chép, bài ngữ pháp và ví dụ từ vựng mặc định đều được tự biên soạn mô phỏng theo định dạng TOEIC để đảm bảo an toàn bản quyền và được gắn nhãn rõ ràng.",
  },
];
