export interface StudyBackground {
  id: string;
  name: string;
  mood: string;
  gradient: string;
  accentGlow: string;
  sceneType: "room" | "rain" | "cafe" | "city" | "forest" | "library" | "beach" | "minimal";
}

export const STUDY_BACKGROUNDS: StudyBackground[] = [
  { id: "cozy-room", name: "Cozy Study Room", mood: "Ấm áp & tập trung", gradient: "from-indigo-950 via-violet-900 to-slate-900", accentGlow: "rgba(167,139,250,0.32)", sceneType: "room" },
  { id: "rainy-window", name: "Rainy Window", mood: "Mưa rơi ngoài khung cửa", gradient: "from-slate-900 via-sky-950 to-slate-950", accentGlow: "rgba(56,189,248,0.28)", sceneType: "rain" },
  { id: "japanese-cafe", name: "Japanese Cafe", mood: "Gỗ ấm & matcha tĩnh lặng", gradient: "from-amber-950 via-stone-900 to-emerald-950", accentGlow: "rgba(245,158,11,0.24)", sceneType: "cafe" },
  { id: "night-city", name: "Night City", mood: "Ánh đèn thành phố đêm", gradient: "from-slate-950 via-indigo-950 to-fuchsia-950", accentGlow: "rgba(139,92,246,0.3)", sceneType: "city" },
  { id: "forest-cabin", name: "Forest Cabin", mood: "Rừng thông xanh mát", gradient: "from-emerald-950 via-teal-950 to-slate-950", accentGlow: "rgba(34,197,94,0.25)", sceneType: "forest" },
  { id: "library", name: "Library", mood: "Thư viện cổ điển yên tĩnh", gradient: "from-stone-950 via-amber-950 to-slate-900", accentGlow: "rgba(217,119,6,0.26)", sceneType: "library" },
  { id: "sunset-beach", name: "Sunset Beach", mood: "Hoàng hôn dịu mắt", gradient: "from-indigo-900 via-rose-900 to-amber-800", accentGlow: "rgba(251,146,60,0.28)", sceneType: "beach" },
  { id: "minimal-workspace", name: "Minimal Workspace", mood: "Tối giản sạch sẽ", gradient: "from-zinc-900 via-slate-900 to-zinc-950", accentGlow: "rgba(148,163,184,0.2)", sceneType: "minimal" },
];

export const MOTIVATIONAL_QUOTES: { text: string; author: string }[] = [
  { text: "Học mỗi ngày – Tiến bộ mỗi ngày – Chinh phục TOEIC cùng Dương!", author: "Dương Đây Rồi!" },
  { text: "Một ngày học 20 phút đều đặn luôn thắng một tuần học dồn rồi bỏ cuộc.", author: "Góc học tập Dương AI" },
  { text: "Không có từ vựng nào quá khó, chỉ là bạn chưa gặp nó đủ nhiều lần trong ngữ cảnh.", author: "Phương pháp SRS" },
  { text: "Mỗi câu nghe chép sai hôm nay là một điểm bạn sẽ không bao giờ mất trong phòng thi.", author: "Dictation Mindset" },
  { text: "Sự kiên trì âm thầm luôn tạo ra kết quả khiến chính bạn bất ngờ.", author: "Dương Đây Rồi!" },
  { text: "Sai thì ghi lại, hiểu bản chất, luyện lại — đó là con đường ngắn nhất để tăng điểm.", author: "Sổ tay lỗi sai" },
];

export interface ShadowingLesson {
  id: string;
  title: string;
  topic: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  accent: "en-GB" | "en-US" | "en-AU";
  sentences: { id: string; text: string; ipa: string; translation: string }[];
}

export const SHADOWING_LESSONS: ShadowingLesson[] = [
  {
    id: "sh-1",
    title: "Chào hỏi & giới thiệu trong buổi họp",
    topic: "Meetings",
    level: "Beginner",
    accent: "en-GB",
    sentences: [
      { id: "s1", text: "Good morning everyone, thank you for joining today's meeting.", ipa: "/ɡʊd ˈmɔːnɪŋ ˈevriwʌn, θæŋk juː fɔː ˈdʒɔɪnɪŋ təˈdeɪz ˈmiːtɪŋ/", translation: "Chào buổi sáng mọi người, cảm ơn đã tham gia cuộc họp hôm nay." },
      { id: "s2", text: "Let us briefly review the agenda before we get started.", ipa: "/let ʌs ˈbriːfli rɪˈvjuː ði əˈdʒendə bɪˈfɔː wi ɡet ˈstɑːtɪd/", translation: "Hãy xem qua nhanh chương trình nghị sự trước khi bắt đầu." },
      { id: "s3", text: "Please feel free to share your feedback at the end of the presentation.", ipa: "/pliːz fiːl friː tuː ʃeə jɔː ˈfiːdbæk æt ði end əv ðə ˌpreznˈteɪʃn/", translation: "Xin thoải mái chia sẻ góp ý vào cuối buổi thuyết trình." },
    ],
  },
  {
    id: "sh-2",
    title: "Xác nhận đặt phòng khách sạn",
    topic: "Hotels",
    level: "Intermediate",
    accent: "en-US",
    sentences: [
      { id: "s4", text: "I would like to confirm my reservation for next Thursday evening.", ipa: "/aɪ wʊd laɪk tə kənˈfɜːm maɪ ˌrezəˈveɪʃn fər nekst ˈθɜːzdeɪ ˈiːvnɪŋ/", translation: "Tôi muốn xác nhận đặt phòng cho tối thứ Năm tới." },
      { id: "s5", text: "Does the conference rate include complimentary breakfast and airport shuttle service?", ipa: "/dʌz ðə ˈkɒnfərəns reɪt ɪnˈkluːd ˌkɒmplɪˈmentri ˈbrekfəst ənd ˈeəpɔːt ˈʃʌtl ˈsɜːvɪs/", translation: "Giá hội nghị đã bao gồm bữa sáng miễn phí và xe đưa đón sân bay chưa?" },
      { id: "s6", text: "Certainly, we can accommodate your request for a late check-out.", ipa: "/ˈsɜːtnli, wiː kæn əˈkɒmədeɪt jɔː rɪˈkwest fər ə leɪt ˈtʃek aʊt/", translation: "Chắc chắn rồi, chúng tôi có thể đáp ứng yêu cầu trả phòng muộn của quý khách." },
    ],
  },
  {
    id: "sh-3",
    title: "Thông báo mở rộng dự án doanh nghiệp",
    topic: "Business",
    level: "Advanced",
    accent: "en-AU",
    sentences: [
      { id: "s7", text: "Following last quarter's remarkable growth, the board has approved a regional expansion plan.", ipa: "/ˈfɒləʊɪŋ lɑːst ˈkwɔːtəz rɪˈmɑːkəbl ɡrəʊθ, ðə bɔːd hæz əˈpruːvd ə ˈriːdʒənl ɪkˈspænʃn plæn/", translation: "Sau mức tăng trưởng ấn tượng quý trước, hội đồng đã phê duyệt kế hoạch mở rộng khu vực." },
      { id: "s8", text: "All department heads are expected to submit their revised budgets by Friday afternoon.", ipa: "/ɔːl dɪˈpɑːtmənt hedz ɑːr ɪkˈspektɪd tə səbˈmɪt ðeə rɪˈvaɪzd ˈbʌdʒɪts baɪ ˈfraɪdeɪ ˌɑːftəˈnuːn/", translation: "Tất cả trưởng bộ phận dự kiến nộp lại ngân sách điều chỉnh trước chiều thứ Sáu." },
    ],
  },
];
