export interface RoadmapTask {
  id: string;
  title: string;
  description: string;
  href: string;
  category: "vocab" | "dictation" | "grammar" | "listening" | "reading" | "test" | "review";
  minutes: number;
}

export interface RoadmapTrack {
  id: string;
  range: string;
  title: string;
  subtitle: string;
  durationDays: number;
  dailyGoalDesc: string;
  focusAreas: string[];
  disclaimer: string;
  weeks: {
    week: number;
    theme: string;
    tasks: RoadmapTask[];
  }[];
}

export const ROADMAP_TRACKS: RoadmapTrack[] = [
  {
    id: "0-350",
    range: "0 – 350",
    title: "Xây gốc vững chắc",
    subtitle: "Dành cho người mới bắt đầu hoặc mất gốc tiếng Anh",
    durationDays: 60,
    dailyGoalDesc: "30–45 phút/ngày",
    focusAreas: ["Từ vựng cốt lõi", "Ngữ pháp nền tảng", "Nghe chép Level 1", "Phát âm chuẩn"],
    disclaimer: "Lộ trình hỗ trợ xây dựng thói quen học tập; kết quả thực tế phụ thuộc vào nỗ lực và tần suất luyện tập của bạn.",
    weeks: [
      {
        week: 1,
        theme: "Làm quen âm thanh & từ loại cơ bản",
        tasks: [
          { id: "r0-w1-1", title: "Học 15 từ vựng Essential TOEIC", description: "Nghe phát âm Anh-Anh và ghi nhớ nghĩa cơ bản", href: "/vocabulary", category: "vocab", minutes: 10 },
          { id: "r0-w1-2", title: "Nghe chép Level 1 – Bài 1", description: "Tập nghe từ đơn và câu giao tiếp chậm", href: "/dictation", category: "dictation", minutes: 10 },
          { id: "r0-w1-3", title: "Ngữ pháp: Parts of Speech & Nouns", description: "Phân biệt danh từ, động từ, tính từ, trạng từ", href: "/grammar", category: "grammar", minutes: 15 },
        ],
      },
      {
        week: 2,
        theme: "Thì cơ bản & phản xạ Part 1–2",
        tasks: [
          { id: "r0-w2-1", title: "Ôn tập Flashcard SRS", description: "Ôn các từ đến hạn bằng phương pháp ngắt quãng", href: "/review", category: "review", minutes: 10 },
          { id: "r0-w2-2", title: "Luyện Listening Part 1", description: "Nhận diện động từ mô tả hành động trong ảnh", href: "/listening", category: "listening", minutes: 12 },
          { id: "r0-w2-3", title: "Làm Mini Test 10 câu", description: "Kiểm tra lại nền tảng tuần đầu", href: "/mini-test", category: "test", minutes: 10 },
        ],
      },
    ],
  },
  {
    id: "350-500",
    range: "350 – 500",
    title: "Tăng tốc nền tảng",
    subtitle: "Hiểu cấu trúc đề thi và nắm chắc câu dễ lấy điểm",
    durationDays: 75,
    dailyGoalDesc: "45 phút/ngày",
    focusAreas: ["Part 1, 2 & Part 5", "Dictation Level 2", "Word Families", "Collocations"],
    disclaimer: "Điểm ước tính chỉ mang tính tham khảo luyện tập, không phải cam kết kết quả thi chính thức.",
    weeks: [
      {
        week: 1,
        theme: "Làm chủ Part 5 & Dictation Level 2",
        tasks: [
          { id: "r1-w1-1", title: "Học 20 từ chủ đề Office & Business", description: "Chú trọng collocation và họ từ", href: "/vocabulary", category: "vocab", minutes: 15 },
          { id: "r1-w1-2", title: "Nghe chép Level 2 – Hội thoại công sở", description: "Cải thiện bắt từ khóa và chính tả", href: "/dictation", category: "dictation", minutes: 15 },
          { id: "r1-w1-3", title: "Luyện 10 câu Reading Part 5", description: "Tập trung thì động từ & từ loại", href: "/reading", category: "reading", minutes: 15 },
        ],
      },
      {
        week: 2,
        theme: "Tăng phản xạ câu hỏi Wh- & kiểm tra định kỳ",
        tasks: [
          { id: "r1-w2-1", title: "Luyện Listening Part 2", description: "Nhận diện bẫy đồng âm và câu trả lời gián tiếp", href: "/listening", category: "listening", minutes: 15 },
          { id: "r1-w2-2", title: "Ngữ pháp: Prepositions & Conjunctions", description: "Phân biệt giới từ và liên từ dễ nhầm", href: "/grammar", category: "grammar", minutes: 15 },
          { id: "r1-w2-3", title: "Rà soát Sổ tay lỗi sai", description: "Luyện lại toàn bộ câu đã làm sai", href: "/mistakes", category: "review", minutes: 10 },
        ],
      },
    ],
  },
  {
    id: "500-650",
    range: "500 – 650",
    title: "Bứt phá điểm số mục tiêu",
    subtitle: "Lộ trình cân bằng Listening & Reading chuẩn đi làm / ra trường",
    durationDays: 90,
    dailyGoalDesc: "60 phút/ngày",
    focusAreas: ["Dictation Level 3", "Part 3, 4 & Part 6", "Đọc nhanh Part 7", "Mini Test hàng tuần"],
    disclaimer: "Mục tiêu 650 phụ thuộc vào thời lượng thực hành và mức độ đều đặn mỗi ngày.",
    weeks: [
      {
        week: 1,
        theme: "Tối ưu hội thoại ngắn & Reading Part 6",
        tasks: [
          { id: "r2-w1-1", title: "Học 20 từ vựng Contracts & Marketing", description: "Lưu vào sổ tay & ôn lại với Flashcard", href: "/vocabulary", category: "vocab", minutes: 15 },
          { id: "r2-w1-2", title: "Nghe chép chính tả Level 3", description: "Hội thoại văn phòng tốc độ vừa", href: "/dictation", category: "dictation", minutes: 15 },
          { id: "r2-w1-3", title: "Luyện Reading Part 6", description: "Đọc hiểu ngữ cảnh email và điền câu", href: "/reading", category: "reading", minutes: 15 },
          { id: "r2-w1-4", title: "Listening Part 3 – Conversations", description: "Thực hành đọc trước câu hỏi", href: "/listening", category: "listening", minutes: 15 },
        ],
      },
      {
        week: 2,
        theme: "Củng cố tốc độ & kỹ năng paraphrasing",
        tasks: [
          { id: "r2-w2-1", title: "Shadowing 1 bài hội thoại", description: "Bắt chước nối âm và ngữ điệu", href: "/shadowing", category: "listening", minutes: 15 },
          { id: "r2-w2-2", title: "Ngữ pháp: Relative Clauses & Passive", description: "Các cấu trúc hay xuất hiện ở 650+", href: "/grammar", category: "grammar", minutes: 15 },
          { id: "r2-w2-3", title: "Làm Mini Test 20 câu bấm giờ", description: "Rèn áp lực thời gian thực tế", href: "/mini-test", category: "test", minutes: 20 },
        ],
      },
    ],
  },
  {
    id: "650-750",
    range: "650 – 750",
    title: "Nâng cao chiến thuật thi",
    subtitle: "Xử lý bẫy nâng cao, đọc đoạn kép & luyện nghe tốc độ tự nhiên",
    durationDays: 90,
    dailyGoalDesc: "60–75 phút/ngày",
    focusAreas: ["Dictation Level 4", "Part 7 Double Passage", "Từ dễ nhầm lẫn", "Full Test mô phỏng"],
    disclaimer: "Kết quả thực tế phụ thuộc vào năng lực hiện tại và việc phân tích lỗi sai sau mỗi đề.",
    weeks: [
      {
        week: 1,
        theme: "Làm chủ Part 7 Double & Triple Passages",
        tasks: [
          { id: "r3-w1-1", title: "Học Confusing Words & Collocations", description: "Giảm tối đa lỗi sai đáng tiếc ở Part 5–6", href: "/vocabulary", category: "vocab", minutes: 15 },
          { id: "r3-w1-2", title: "Dictation Level 4 (tốc độ tự nhiên)", description: "Luyện nghe nối âm và nuốt âm", href: "/dictation", category: "dictation", minutes: 20 },
          { id: "r3-w1-3", title: "Reading Part 7 chuyên sâu", description: "Kỹ thuật quét thông tin chéo giữa các văn bản", href: "/reading", category: "reading", minutes: 25 },
        ],
      },
      {
        week: 2,
        theme: "Chiến thuật phân bổ thời gian & phân tích lỗi",
        tasks: [
          { id: "r3-w2-1", title: "Listening Part 4 – Talks", description: "Bắt ý chính thông báo doanh nghiệp", href: "/listening", category: "listening", minutes: 20 },
          { id: "r3-w2-2", title: "Thảo luận lỗi sai cùng Dương AI", description: "Nhờ AI phân tích các câu sai lặp lại", href: "/tutor", category: "review", minutes: 15 },
          { id: "r3-w2-3", title: "Làm đề kiểm tra bấm giờ", description: "Theo dõi tốc độ mỗi câu", href: "/full-test", category: "test", minutes: 35 },
        ],
      },
    ],
  },
  {
    id: "750-900",
    range: "750 – 900+",
    title: "Chinh phục band điểm cao",
    subtitle: "Tinh chỉnh độ chính xác, đa giọng tiếng Anh & tốc độ đọc xuất sắc",
    durationDays: 120,
    dailyGoalDesc: "75–90 phút/ngày",
    focusAreas: ["Dictation Level 5 đa giọng", "Part 7 tốc độ cao", "Từ vựng tài chính / quản trị", "Full Test chuẩn áp lực"],
    disclaimer: "Mục tiêu band cao đòi hỏi sự kiên trì rèn luyện toàn diện cả phản xạ nghe và độ bền đọc hiểu.",
    weeks: [
      {
        week: 1,
        theme: "Đa giọng US/UK/CA/AU & từ vựng cấp cao",
        tasks: [
          { id: "r4-w1-1", title: "Dictation Level 5 – Bản tin & họp doanh nghiệp", description: "Luyện xen kẽ giọng Anh-Anh và Anh-Úc", href: "/dictation", category: "dictation", minutes: 25 },
          { id: "r4-w1-2", title: "Từ vựng Finance, Banking & Logistics", description: "Củng cố vốn từ học thuật thương mại", href: "/vocabulary", category: "vocab", minutes: 20 },
          { id: "r4-w1-3", title: "Shadowing bài nói dài", description: "Tối ưu độ trôi chảy & ngữ điệu tự nhiên", href: "/shadowing", category: "listening", minutes: 15 },
        ],
      },
      {
        week: 2,
        theme: "Mô phỏng Full Test & tối ưu lỗi nhỏ",
        tasks: [
          { id: "r4-w2-1", title: "Kiểm tra Full Test chế độ nghiêm túc", description: "Không bật nhạc nền, không dùng gợi ý AI", href: "/full-test", category: "test", minutes: 60 },
          { id: "r4-w2-2", title: "Phân tích biểu đồ Radar 7 Part", description: "Xác định kỹ năng còn hổng để bù đắp", href: "/stats", category: "review", minutes: 10 },
          { id: "r4-w2-3", title: "Làm sạch Sổ tay lỗi sai", description: "Hiểu sâu bản chất từng câu sai", href: "/mistakes", category: "review", minutes: 20 },
        ],
      },
    ],
  },
];
