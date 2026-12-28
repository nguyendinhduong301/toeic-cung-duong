export type DictationTopic =
  | "Daily Conversation"
  | "Office"
  | "Business"
  | "Travel"
  | "Airport"
  | "Hotel"
  | "Restaurant"
  | "Shopping"
  | "Meeting"
  | "Recruitment"
  | "Customer Service"
  | "Transportation"
  | "Banking"
  | "Technology";

export interface DictationSentence {
  id: string;
  text: string;
  translation: string;
  vocabNote: string;
  grammarNote: string;
}

export interface DictationLesson {
  id: string;
  title: string;
  level: 1 | 2 | 3 | 4 | 5;
  levelLabel: string;
  topic: DictationTopic;
  defaultAccent: "en-GB" | "en-US" | "en-CA" | "en-AU";
  recommendedRate: number;
  description: string;
  sentences: DictationSentence[];
}

export const DICTATION_TOPICS: DictationTopic[] = [
  "Daily Conversation",
  "Office",
  "Business",
  "Travel",
  "Airport",
  "Hotel",
  "Restaurant",
  "Shopping",
  "Meeting",
  "Recruitment",
  "Customer Service",
  "Transportation",
  "Banking",
  "Technology",
];

export const DICTATION_LEVEL_LABELS: Record<1 | 2 | 3 | 4 | 5, string> = {
  1: "Level 1 – Beginner",
  2: "Level 2 – Elementary",
  3: "Level 3 – Intermediate",
  4: "Level 4 – Upper Intermediate",
  5: "Level 5 – Advanced",
};

// 30 authentic, original dictation lessons distributed evenly across Levels 1–5 (6 per level)
export const DICTATION_LESSONS: DictationLesson[] = [
  // ---- LEVEL 1: BEGINNER (6) ----
  {
    id: "d-1-1", title: "Chào hỏi cơ bản mỗi ngày", level: 1, levelLabel: DICTATION_LEVEL_LABELS[1], topic: "Daily Conversation", defaultAccent: "en-GB", recommendedRate: 0.85,
    description: "Từ đơn và câu giao tiếp chậm rãi cho người mới bắt đầu.",
    sentences: [
      { id: "d11-1", text: "Good morning.", translation: "Chào buổi sáng.", vocabNote: "morning (n): buổi sáng", grammarNote: "Cụm chào hỏi lịch sự chuẩn." },
      { id: "d11-2", text: "How are you today?", translation: "Hôm nay bạn thế nào?", vocabNote: "today (adv): hôm nay", grammarNote: "Câu hỏi Wh- với động từ to be." },
      { id: "d11-3", text: "I am fine, thank you.", translation: "Tôi khỏe, cảm ơn bạn.", vocabNote: "fine (adj): ổn, khỏe", grammarNote: "Cấu trúc S + am/is/are + adj." },
      { id: "d11-4", text: "Nice to meet you.", translation: "Rất vui được gặp bạn.", vocabNote: "meet (v): gặp gỡ", grammarNote: "Cấu trúc (It is) nice to V." },
    ],
  },
  {
    id: "d-1-2", title: "Đồ dùng quen thuộc văn phòng", level: 1, levelLabel: DICTATION_LEVEL_LABELS[1], topic: "Office", defaultAccent: "en-US", recommendedRate: 0.85,
    description: "Các câu đơn ngắn mô tả đồ vật tại bàn làm việc.",
    sentences: [
      { id: "d12-1", text: "The printer is broken.", translation: "Máy in bị hỏng rồi.", vocabNote: "printer (n): máy in; broken (adj): hỏng", grammarNote: "Tính từ đứng sau to be." },
      { id: "d12-2", text: "Please open the file.", translation: "Vui lòng mở tệp tin.", vocabNote: "file (n): tệp tin, hồ sơ", grammarNote: "Câu mệnh lệnh lịch sự: Please + V nguyên mẫu." },
      { id: "d12-3", text: "She reads an email.", translation: "Cô ấy đọc một email.", vocabNote: "read (v): đọc", grammarNote: "Hiện tại đơn ngôi thứ 3 số ít thêm -s." },
    ],
  },
  {
    id: "d-1-3", title: "Gọi món tại nhà hàng", level: 1, levelLabel: DICTATION_LEVEL_LABELS[1], topic: "Restaurant", defaultAccent: "en-GB", recommendedRate: 0.85,
    description: "Mẫu câu ngắn khi đặt bàn và gọi đồ uống.",
    sentences: [
      { id: "d13-1", text: "A table for two, please.", translation: "Cho tôi một bàn hai người.", vocabNote: "table (n): bàn", grammarNote: "Cụm danh từ dùng khi yêu cầu ngắn gọn." },
      { id: "d13-2", text: "May I see the menu?", translation: "Tôi có thể xem thực đơn không?", vocabNote: "menu (n): thực đơn", grammarNote: "May I + V dùng để xin phép lịch sự." },
      { id: "d13-3", text: "The coffee is hot.", translation: "Cà phê rất nóng.", vocabNote: "hot (adj): nóng", grammarNote: "Câu khẳng định cơ bản với to be." },
    ],
  },
  {
    id: "d-1-4", title: "Hỏi giá khi mua sắm", level: 1, levelLabel: DICTATION_LEVEL_LABELS[1], topic: "Shopping", defaultAccent: "en-US", recommendedRate: 0.85,
    description: "Câu hỏi giá tiền và thanh toán đơn giản.",
    sentences: [
      { id: "d14-1", text: "How much is this shirt?", translation: "Chiếc áo này bao nhiêu tiền?", vocabNote: "shirt (n): áo sơ mi", grammarNote: "How much is + N số ít?" },
      { id: "d14-2", text: "Do you take credit cards?", translation: "Bạn có nhận thẻ tín dụng không?", vocabNote: "credit card (n): thẻ tín dụng", grammarNote: "Câu hỏi Yes/No thì hiện tại đơn." },
      { id: "d14-3", text: "Here is your receipt.", translation: "Đây là hóa đơn của bạn.", vocabNote: "receipt (n): biên lai, hóa đơn", grammarNote: "Chú ý chữ 'p' trong receipt là âm câm." },
    ],
  },
  {
    id: "d-1-5", title: "Nhận phòng khách sạn", level: 1, levelLabel: DICTATION_LEVEL_LABELS[1], topic: "Hotel", defaultAccent: "en-GB", recommendedRate: 0.85,
    description: "Cụm từ đơn giản khi check-in tại quầy lễ tân.",
    sentences: [
      { id: "d15-1", text: "I have a reservation.", translation: "Tôi có đặt phòng trước.", vocabNote: "reservation (n): sự đặt chỗ trước", grammarNote: "have a + N số ít." },
      { id: "d15-2", text: "Your room is ready.", translation: "Phòng của bạn đã sẵn sàng.", vocabNote: "ready (adj): sẵn sàng", grammarNote: "Sở hữu cách tính từ your + N." },
      { id: "d15-3", text: "Breakfast starts at seven.", translation: "Bữa sáng bắt đầu lúc 7 giờ.", vocabNote: "breakfast (n): bữa sáng", grammarNote: "Giới từ 'at' đi với giờ giấc." },
    ],
  },
  {
    id: "d-1-6", title: "Chỉ đường & phương tiện", level: 1, levelLabel: DICTATION_LEVEL_LABELS[1], topic: "Transportation", defaultAccent: "en-CA", recommendedRate: 0.85,
    description: "Luyện nghe từ chỉ hướng và trạm xe buýt.",
    sentences: [
      { id: "d16-1", text: "The bus arrives soon.", translation: "Xe buýt sắp đến rồi.", vocabNote: "arrive (v): đến nơi; soon (adv): sớm, sắp", grammarNote: "Chủ ngữ số ít đi với arrives." },
      { id: "d16-2", text: "Turn left at the corner.", translation: "Rẽ trái ở góc đường.", vocabNote: "corner (n): góc phố", grammarNote: "Câu mệnh lệnh bắt đầu bằng động từ." },
      { id: "d16-3", text: "The station is nearby.", translation: "Nhà ga ở gần đây.", vocabNote: "nearby (adv/adj): gần bên", grammarNote: "Cấu trúc mô tả vị trí đơn giản." },
    ],
  },

  // ---- LEVEL 2: ELEMENTARY (6) ----
  {
    id: "d-2-1", title: "Hỏi lịch trình sân bay", level: 2, levelLabel: DICTATION_LEVEL_LABELS[2], topic: "Airport", defaultAccent: "en-US", recommendedRate: 0.9,
    description: "Câu ngắn liên quan đến chuyến bay và cổng ra máy bay.",
    sentences: [
      { id: "d21-1", text: "My flight leaves at nine thirty.", translation: "Chuyến bay của tôi khởi hành lúc 9:30.", vocabNote: "flight (n): chuyến bay; leave (v): rời đi", grammarNote: "Hiện tại đơn diễn tả lịch trình cố định." },
      { id: "d21-2", text: "Please show your boarding pass.", translation: "Vui lòng xuất trình thẻ lên máy bay.", vocabNote: "boarding pass (n): thẻ lên máy bay", grammarNote: "Cụm danh từ ghép thường gặp trong TOEIC." },
      { id: "d21-3", text: "Gate twelve is down the hall.", translation: "Cổng số 12 ở cuối hành lang.", vocabNote: "hall (n): hành lang", grammarNote: "down the hall = dọc theo / cuối hành lang." },
    ],
  },
  {
    id: "d-2-2", title: "Gửi tài liệu nội bộ", level: 2, levelLabel: DICTATION_LEVEL_LABELS[2], topic: "Office", defaultAccent: "en-GB", recommendedRate: 0.9,
    description: "Giao tiếp cơ bản giữa hai đồng nghiệp trong văn phòng.",
    sentences: [
      { id: "d22-1", text: "Could you print ten copies of this report?", translation: "Bạn có thể in 10 bản báo cáo này được không?", vocabNote: "copy (n): bản sao; report (n): báo cáo", grammarNote: "Could you + V để nhờ lịch sự." },
      { id: "d22-2", text: "I left the documents on your desk.", translation: "Tôi đã để tài liệu trên bàn của bạn.", vocabNote: "document (n): tài liệu", grammarNote: "Quá khứ đơn: leave -> left." },
      { id: "d22-3", text: "Let me know if you need any help.", translation: "Hãy báo tôi nếu bạn cần giúp đỡ.", vocabNote: "let someone know: báo cho ai biết", grammarNote: "Mệnh đề điều kiện loại 1 với if." },
    ],
  },
  {
    id: "d-2-3", title: "Đặt lịch hẹn khách hàng", level: 2, levelLabel: DICTATION_LEVEL_LABELS[2], topic: "Business", defaultAccent: "en-US", recommendedRate: 0.9,
    description: "Mẫu câu xác nhận cuộc hẹn đơn giản.",
    sentences: [
      { id: "d23-1", text: "Are you free on Tuesday afternoon?", translation: "Bạn có rảnh vào chiều thứ Ba không?", vocabNote: "free (adj): rảnh rỗi", grammarNote: "Giới từ 'on' dùng trước thứ/ngày." },
      { id: "d23-2", text: "We should confirm the schedule by email.", translation: "Chúng ta nên xác nhận lịch trình qua email.", vocabNote: "confirm (v): xác nhận; schedule (n): lịch trình", grammarNote: "by email (không dùng mạo từ 'the')." },
      { id: "d23-3", text: "I will send an invitation shortly.", translation: "Tôi sẽ gửi lời mời ngay sau đây.", vocabNote: "shortly (adv): sớm, ngay thôi", grammarNote: "Thì tương lai đơn với will + V." },
    ],
  },
  {
    id: "d-2-4", title: "Phỏng vấn vòng đầu", level: 2, levelLabel: DICTATION_LEVEL_LABELS[2], topic: "Recruitment", defaultAccent: "en-GB", recommendedRate: 0.9,
    description: "Những câu hỏi mở đầu thường gặp khi tuyển dụng.",
    sentences: [
      { id: "d24-1", text: "Thank you for applying for this position.", translation: "Cảm ơn bạn đã ứng tuyển vào vị trí này.", vocabNote: "apply for (v): ứng tuyển; position (n): vị trí", grammarNote: "thank you for + V-ing." },
      { id: "d24-2", text: "Please tell me about your work experience.", translation: "Hãy chia sẻ về kinh nghiệm làm việc của bạn.", vocabNote: "experience (n): kinh nghiệm (không đếm được)", grammarNote: "tell someone about + N." },
      { id: "d24-3", text: "We will contact you next week.", translation: "Chúng tôi sẽ liên hệ bạn vào tuần tới.", vocabNote: "contact (v): liên hệ (không đi với 'to')", grammarNote: "Lưu ý TOEIC: contact + O trực tiếp." },
    ],
  },
  {
    id: "d-2-5", title: "Giao dịch tại ngân hàng", level: 2, levelLabel: DICTATION_LEVEL_LABELS[2], topic: "Banking", defaultAccent: "en-CA", recommendedRate: 0.9,
    description: "Câu giao tiếp khi mở tài khoản và kiểm tra số dư.",
    sentences: [
      { id: "d25-1", text: "I would like to open a savings account.", translation: "Tôi muốn mở một tài khoản tiết kiệm.", vocabNote: "savings account (n): tài khoản tiết kiệm", grammarNote: "would like to + V lịch sự hơn want." },
      { id: "d25-2", text: "Could I see your passport or ID card?", translation: "Tôi có thể xem hộ chiếu hoặc căn cước của bạn không?", vocabNote: "passport (n): hộ chiếu", grammarNote: "Liên từ 'or' nối hai danh từ." },
      { id: "d25-3", text: "Please sign at the bottom of the form.", translation: "Vui lòng ký ở cuối biểu mẫu.", vocabNote: "bottom (n): phần dưới cùng; form (n): biểu mẫu", grammarNote: "at the bottom of + N." },
    ],
  },
  {
    id: "d-2-6", title: "Lên kế hoạch du lịch cuối tuần", level: 2, levelLabel: DICTATION_LEVEL_LABELS[2], topic: "Travel", defaultAccent: "en-AU", recommendedRate: 0.9,
    description: "Hội thoại nhẹ nhàng về chuyến đi sắp tới.",
    sentences: [
      { id: "d26-1", text: "We booked a quiet hotel near the beach.", translation: "Chúng tôi đã đặt một khách sạn yên tĩnh gần bãi biển.", vocabNote: "book (v): đặt trước; quiet (adj): yên tĩnh", grammarNote: "Tính từ đứng trước danh từ." },
      { id: "d26-2", text: "The weather forecast looks sunny tomorrow.", translation: "Dự báo thời tiết ngày mai có vẻ nắng đẹp.", vocabNote: "forecast (n): dự báo", grammarNote: "look + adj (linking verb)." },
      { id: "d26-3", text: "Remember to bring your camera and hat.", translation: "Nhớ mang theo máy ảnh và mũ nhé.", vocabNote: "remember to V: nhớ phải làm gì", grammarNote: "Phân biệt remember to V và remember V-ing." },
    ],
  },

  // ---- LEVEL 3: INTERMEDIATE (6) ----
  {
    id: "d-3-1", title: "Thông báo thay đổi phòng họp", level: 3, levelLabel: DICTATION_LEVEL_LABELS[3], topic: "Meeting", defaultAccent: "en-US", recommendedRate: 0.95,
    description: "Phong cách thông báo nội bộ giống Listening Part 4.",
    sentences: [
      { id: "d31-1", text: "Please be advised that this afternoon's budget meeting has been moved to Room 4B.", translation: "Xin lưu ý rằng cuộc họp ngân sách chiều nay đã chuyển sang phòng 4B.", vocabNote: "be advised that: xin lưu ý rằng", grammarNote: "Hiện tại hoàn thành bị động: has been + V3." },
      { id: "d31-2", text: "The projector in the main conference hall is currently being repaired.", translation: "Máy chiếu ở phòng hội nghị chính hiện đang được sửa chữa.", vocabNote: "currently (adv): hiện tại", grammarNote: "Hiện tại tiếp diễn bị động: is being repaired." },
      { id: "d31-3", text: "We apologize for the inconvenience and appreciate your flexibility.", translation: "Chúng tôi xin lỗi vì sự bất tiện và trân trọng sự linh hoạt của bạn.", vocabNote: "inconvenience (n): sự bất tiện; appreciate (v): trân trọng", grammarNote: "apologize for + N / V-ing." },
    ],
  },
  {
    id: "d-3-2", title: "Chăm sóc khách hàng về đơn hàng", level: 3, levelLabel: DICTATION_LEVEL_LABELS[3], topic: "Customer Service", defaultAccent: "en-GB", recommendedRate: 0.95,
    description: "Tình huống đổi trả hàng quen thuộc trong TOEIC Part 3.",
    sentences: [
      { id: "d32-1", text: "I am calling to check the delivery status of order number 4082.", translation: "Tôi gọi để kiểm tra tình trạng giao hàng của đơn số 4082.", vocabNote: "delivery status: tình trạng giao hàng", grammarNote: "to V chỉ mục đích." },
      { id: "d32-2", text: "According to our records, the package was shipped yesterday morning.", translation: "Theo hồ sơ của chúng tôi, kiện hàng đã được gửi vào sáng hôm qua.", vocabNote: "according to: theo như; package (n): kiện hàng", grammarNote: "Quá khứ đơn bị động: was shipped." },
      { id: "d32-3", text: "I will email you the tracking link right away.", translation: "Tôi sẽ gửi email đường dẫn theo dõi cho bạn ngay lập tức.", vocabNote: "tracking link: liên kết theo dõi đơn; right away: ngay lập tức", grammarNote: "email + O1 + O2." },
    ],
  },
  {
    id: "d-3-3", title: "Hỗ trợ sự cố công nghệ", level: 3, levelLabel: DICTATION_LEVEL_LABELS[3], topic: "Technology", defaultAccent: "en-US", recommendedRate: 0.95,
    description: "Cuộc gọi giữa nhân viên văn phòng và bộ phận IT.",
    sentences: [
      { id: "d33-1", text: "Have you tried restarting your laptop after the software update?", translation: "Bạn đã thử khởi động lại máy tính sau khi cập nhật phần mềm chưa?", vocabNote: "restart (v): khởi động lại; update (n): bản cập nhật", grammarNote: "try + V-ing = thử làm gì." },
      { id: "d33-2", text: "The wireless network is temporarily unavailable on the third floor.", translation: "Mạng không dây tạm thời không khả dụng ở tầng 3.", vocabNote: "temporarily (adv): tạm thời; unavailable (adj): không sẵn có", grammarNote: "Trạng từ bổ nghĩa cho tính từ." },
      { id: "d33-3", text: "Our technician will stop by your office before noon.", translation: "Kỹ thuật viên của chúng tôi sẽ ghé qua văn phòng bạn trước buổi trưa.", vocabNote: "stop by (phrasal v): ghé qua; technician (n): kỹ thuật viên", grammarNote: "Giới từ before + mốc thời gian." },
    ],
  },
  {
    id: "d-3-4", title: "Cập nhật chuyến bay bị hoãn", level: 3, levelLabel: DICTATION_LEVEL_LABELS[3], topic: "Airport", defaultAccent: "en-GB", recommendedRate: 0.95,
    description: "Thông báo loa phát thanh tại sân bay.",
    sentences: [
      { id: "d34-1", text: "Flight 215 to Singapore has been delayed due to severe weather.", translation: "Chuyến bay 215 đi Singapore đã bị hoãn do thời tiết xấu.", vocabNote: "delay (v): hoãn lại; severe (adj): nghiêm trọng", grammarNote: "due to + cụm danh từ = bởi vì." },
      { id: "d34-2", text: "Passengers with connecting flights should visit the service counter.", translation: "Hành khách có chuyến bay nối chuyến vui lòng đến quầy dịch vụ.", vocabNote: "connecting flight: chuyến nối chuyến", grammarNote: "with + N làm cụm tính từ bổ nghĩa." },
      { id: "d34-3", text: "Complimentary meal vouchers will be distributed at Gate 7.", translation: "Phiếu ăn miễn phí sẽ được phát tại Cổng 7.", vocabNote: "complimentary (adj): miễn phí; distribute (v): phân phát", grammarNote: "Tương lai đơn bị động: will be distributed." },
    ],
  },
  {
    id: "d-3-5", title: "Thông báo bảo trì thiết bị", level: 3, levelLabel: DICTATION_LEVEL_LABELS[3], topic: "Office", defaultAccent: "en-CA", recommendedRate: 0.95,
    description: "Tin nhắn nội bộ nhắc lịch bảo dưỡng máy móc.",
    sentences: [
      { id: "d35-1", text: "Routine maintenance will take place this Saturday from eight to twelve.", translation: "Bảo trì định kỳ sẽ diễn ra vào thứ Bảy này từ 8 đến 12 giờ.", vocabNote: "routine maintenance: bảo trì định kỳ; take place: diễn ra", grammarNote: "take place không dùng ở thể bị động." },
      { id: "d35-2", text: "Please back up all important files before leaving on Friday.", translation: "Vui lòng sao lưu mọi tệp quan trọng trước khi ra về vào thứ Sáu.", vocabNote: "back up (phrasal v): sao lưu", grammarNote: "before + V-ing." },
    ],
  },
  {
    id: "d-3-6", title: "Phản hồi đặt tiệc khách sạn", level: 3, levelLabel: DICTATION_LEVEL_LABELS[3], topic: "Hotel", defaultAccent: "en-AU", recommendedRate: 0.95,
    description: "Xác nhận sức chứa và dịch vụ hội nghị.",
    sentences: [
      { id: "d36-1", text: "Our grand ballroom can easily accommodate up to two hundred guests.", translation: "Phòng đại tiệc của chúng tôi có thể phục vụ tối đa 200 khách.", vocabNote: "accommodate (v): đáp ứng, chứa được", grammarNote: "up to + số lượng = tối đa." },
      { id: "d36-2", text: "A fifty percent deposit is required to guarantee your booking.", translation: "Cần đặt cọc 50 phần trăm để đảm bảo lịch đặt chỗ.", vocabNote: "deposit (n): tiền đặt cọc; guarantee (v): đảm bảo", grammarNote: "be required to V." },
    ],
  },

  // ---- LEVEL 4: UPPER INTERMEDIATE (6) ----
  {
    id: "d-4-1", title: "Đánh giá chiến dịch marketing", level: 4, levelLabel: DICTATION_LEVEL_LABELS[4], topic: "Business", defaultAccent: "en-US", recommendedRate: 1.0,
    description: "Tốc độ tự nhiên với nối âm và từ vựng thương mại.",
    sentences: [
      { id: "d41-1", text: "Although initial sales were lower than expected, online inquiries doubled last month.", translation: "Mặc dù doanh số ban đầu thấp hơn kỳ vọng, lượng yêu cầu trực tuyến đã tăng gấp đôi tháng trước.", vocabNote: "initial (adj): ban đầu; inquiry (n): thắc mắc/yêu cầu", grammarNote: "Although + S + V, S + V." },
      { id: "d41-2", text: "We should allocate a larger share of the budget to social media advertising.", translation: "Chúng ta nên phân bổ phần ngân sách lớn hơn cho quảng cáo mạng xã hội.", vocabNote: "allocate (v): phân bổ; budget (n): ngân sách", grammarNote: "allocate A to B." },
    ],
  },
  {
    id: "d-4-2", title: "Đàm phán hợp đồng cung ứng", level: 4, levelLabel: DICTATION_LEVEL_LABELS[4], topic: "Business", defaultAccent: "en-GB", recommendedRate: 1.0,
    description: "Tình huống phức tạp liên quan đến điều khoản và thời hạn.",
    sentences: [
      { id: "d42-1", text: "Provided that the supplier meets our quality standards, we will renew the contract for two years.", translation: "Miễn là nhà cung cấp đạt tiêu chuẩn chất lượng, chúng tôi sẽ gia hạn hợp đồng thêm hai năm.", vocabNote: "provided that: miễn là; renew (v): gia hạn", grammarNote: "Provided that = as long as / if." },
      { id: "d42-2", text: "Any amendments to the agreement must be approved in writing by both parties.", translation: "Mọi sửa đổi đối với thỏa thuận đều phải được cả hai bên phê duyệt bằng văn bản.", vocabNote: "amendment (n): sự sửa đổi; in writing: bằng văn bản", grammarNote: "modal verb bị động: must be approved." },
    ],
  },
  {
    id: "d-4-3", title: "Quy định chính sách nhân sự", level: 4, levelLabel: DICTATION_LEVEL_LABELS[4], topic: "Recruitment", defaultAccent: "en-US", recommendedRate: 1.0,
    description: "Nội dung phổ biến trong email và thông báo HR.",
    sentences: [
      { id: "d43-1", text: "Enrollment will remain voluntary throughout the mentoring program's second year.", translation: "Việc đăng ký sẽ vẫn mang tính tự nguyện xuyên suốt năm thứ hai của chương trình cố vấn.", vocabNote: "voluntary (adj): tự nguyện; mentoring (n): cố vấn", grammarNote: "remain là linking verb đi kèm tính từ." },
      { id: "d43-2", text: "Applicants who possess strong analytical skills will be given priority.", translation: "Những ứng viên có kỹ năng phân tích tốt sẽ được ưu tiên.", vocabNote: "possess (v): sở hữu; priority (n): sự ưu tiên", grammarNote: "Mệnh đề quan hệ xác định với who." },
    ],
  },
  {
    id: "d-4-4", title: "Báo cáo lãi suất ngân hàng", level: 4, levelLabel: DICTATION_LEVEL_LABELS[4], topic: "Banking", defaultAccent: "en-GB", recommendedRate: 1.0,
    description: "Từ vựng tài chính thường gặp ở mức điểm 700+.",
    sentences: [
      { id: "d44-1", text: "Clients are eligible for a reduced transaction fee once their balance exceeds ten thousand dollars.", translation: "Khách hàng đủ điều kiện được giảm phí giao dịch khi số dư vượt 10.000 đô la.", vocabNote: "eligible for: đủ điều kiện; exceed (v): vượt quá", grammarNote: "be eligible for + N." },
      { id: "d44-2", text: "Please review your monthly statement carefully and report any discrepancies immediately.", translation: "Vui lòng kiểm tra kỹ sao kê hàng tháng và báo ngay bất kỳ sai lệch nào.", vocabNote: "statement (n): sao kê; discrepancy (n): sự chênh lệch", grammarNote: "Cấu trúc song song review ... and report ..." },
    ],
  },
  {
    id: "d-4-5", title: "Điều phối vận chuyển & logistics", level: 4, levelLabel: DICTATION_LEVEL_LABELS[4], topic: "Transportation", defaultAccent: "en-CA", recommendedRate: 1.0,
    description: "Thông báo thay đổi tuyến vận chuyển hàng hóa.",
    sentences: [
      { id: "d45-1", text: "To avoid congestion near the harbor, all cargo trucks will be rerouted along Highway Nine.", translation: "Để tránh ùn tắc gần cảng, mọi xe chở hàng sẽ chuyển hướng dọc theo Quốc lộ 9.", vocabNote: "congestion (n): sự tắc nghẽn; reroute (v): chuyển hướng", grammarNote: "Cụm to V chỉ mục đích đứng đầu câu." },
      { id: "d45-2", text: "Updated delivery estimates will be posted on the warehouse portal shortly.", translation: "Dự kiến giao hàng mới nhất sẽ được đăng trên cổng thông tin kho sớm.", vocabNote: "estimate (n): ước tính; portal (n): cổng thông tin", grammarNote: "Phân biệt estimate (v) và (n)." },
    ],
  },
  {
    id: "d-4-6", title: "Triển khai bảo mật đám mây", level: 4, levelLabel: DICTATION_LEVEL_LABELS[4], topic: "Technology", defaultAccent: "en-AU", recommendedRate: 1.0,
    description: "Thuật ngữ công nghệ trong văn phòng hiện đại.",
    sentences: [
      { id: "d46-1", text: "Starting next Monday, all remote employees must enable two-factor authentication.", translation: "Bắt đầu từ thứ Hai tới, tất cả nhân viên làm việc từ xa phải bật xác thực hai yếu tố.", vocabNote: "authentication (n): sự xác thực; enable (v): kích hoạt", grammarNote: "Starting + mốc thời gian." },
      { id: "d46-2", text: "Failure to update your password may temporarily restrict access to internal tools.", translation: "Việc không cập nhật mật khẩu có thể tạm thời hạn chế quyền truy cập công cụ nội bộ.", vocabNote: "restrict (v): hạn chế; access to: quyền truy cập vào", grammarNote: "failure to V = việc không làm gì." },
    ],
  },

  // ---- LEVEL 5: ADVANCED (6) ----
  {
    id: "d-5-1", title: "Phát biểu kết quả quý của CEO", level: 5, levelLabel: DICTATION_LEVEL_LABELS[5], topic: "Business", defaultAccent: "en-US", recommendedRate: 1.08,
    description: "Bài phát biểu tốc độ nhanh, nhiều cụm từ học thuật doanh nghiệp.",
    sentences: [
      { id: "d51-1", text: "Despite persistent supply chain disruptions across the region, our revenue outperformed projections by nearly eight percent.", translation: "Bất chấp gián đoạn chuỗi cung ứng kéo dài trong khu vực, doanh thu của chúng ta vẫn vượt dự báo gần 8%.", vocabNote: "persistent (adj): kéo dài; outperform (v): vượt trội", grammarNote: "Despite + cụm danh từ." },
      { id: "d51-2", text: "I want to commend every division for maintaining exceptional customer satisfaction throughout this transition.", translation: "Tôi muốn biểu dương mọi bộ phận vì đã duy trì sự hài lòng xuất sắc của khách hàng suốt giai đoạn chuyển đổi.", vocabNote: "commend (v): khen ngợi; transition (n): sự chuyển đổi", grammarNote: "commend someone for V-ing." },
    ],
  },
  {
    id: "d-5-2", title: "Bản tin mở rộng hạ tầng đô thị", level: 5, levelLabel: DICTATION_LEVEL_LABELS[5], topic: "Transportation", defaultAccent: "en-GB", recommendedRate: 1.08,
    description: "Phong cách bản tin phát thanh giọng Anh-Anh.",
    sentences: [
      { id: "d52-1", text: "Commuters traveling between the eastern suburbs and the financial district will soon benefit from an express rail line.", translation: "Người đi làm giữa vùng ngoại ô phía đông và khu tài chính sẽ sớm hưởng lợi từ tuyến tàu tốc hành.", vocabNote: "commuter (n): người đi làm thường xuyên; benefit from: hưởng lợi từ", grammarNote: "Mệnh đề quan hệ rút gọn V-ing (traveling)." },
      { id: "d52-2", text: "City officials anticipate that the project will alleviate peak-hour traffic significantly once completed.", translation: "Giới chức thành phố dự đoán dự án sẽ giảm đáng kể ùn tắc giờ cao điểm khi hoàn thành.", vocabNote: "anticipate (v): dự đoán; alleviate (v): làm giảm bớt", grammarNote: "once + V3 (rút gọn mệnh đề trạng ngữ)." },
    ],
  },
  {
    id: "d-5-3", title: "Cuộc họp kiểm toán nội bộ", level: 5, levelLabel: DICTATION_LEVEL_LABELS[5], topic: "Meeting", defaultAccent: "en-CA", recommendedRate: 1.08,
    description: "Ngôn ngữ trang trọng khi trình bày quy trình tuân thủ.",
    sentences: [
      { id: "d53-1", text: "Before finalizing the annual report, we need to verify that all expenditures comply with our updated procurement policy.", translation: "Trước khi chốt báo cáo thường niên, chúng ta cần xác minh mọi khoản chi tuân thủ chính sách mua sắm mới.", vocabNote: "expenditure (n): khoản chi; comply with: tuân thủ; procurement (n): mua sắm", grammarNote: "verify that + S + V." },
      { id: "d53-2", text: "Should any discrepancies arise during the audit, please escalate them directly to the finance committee.", translation: "Nếu phát sinh bất kỳ sai lệch nào trong quá trình kiểm toán, xin báo cáo thẳng lên ủy ban tài chính.", vocabNote: "escalate (v): chuyển lên cấp cao hơn; committee (n): ủy ban", grammarNote: "Đảo ngữ điều kiện loại 1: Should + S + V nguyên mẫu." },
    ],
  },
  {
    id: "d-5-4", title: "Ra mắt nền tảng AI chăm sóc khách hàng", level: 5, levelLabel: DICTATION_LEVEL_LABELS[5], topic: "Technology", defaultAccent: "en-US", recommendedRate: 1.08,
    description: "Bài nói công nghệ tốc độ nhanh chuẩn hội nghị.",
    sentences: [
      { id: "d54-1", text: "By automating repetitive inquiries, our support platform enables specialists to concentrate on complex billing disputes.", translation: "Nhờ tự động hóa các yêu cầu lặp lại, nền tảng hỗ trợ giúp chuyên viên tập trung vào các tranh chấp thanh toán phức tạp.", vocabNote: "automate (v): tự động hóa; dispute (n): tranh chấp", grammarNote: "enable someone to V." },
      { id: "d54-2", text: "Comprehensive onboarding workshops will be rolled out incrementally across all regional branches next quarter.", translation: "Các buổi tập huấn toàn diện sẽ được triển khai dần dần tại mọi chi nhánh khu vực vào quý tới.", vocabNote: "roll out (phrasal v): triển khai; incrementally (adv): từng bước", grammarNote: "Bị động tương lai: will be rolled out." },
    ],
  },
  {
    id: "d-5-5", title: "Thỏa thuận sáp nhập & nhân sự", level: 5, levelLabel: DICTATION_LEVEL_LABELS[5], topic: "Recruitment", defaultAccent: "en-AU", recommendedRate: 1.08,
    description: "Giọng Anh-Úc trong bối cảnh truyền thông nội bộ cấp cao.",
    sentences: [
      { id: "d55-1", text: "Rather than downsizing overlapping teams, leadership intends to redeploy talented staff into emerging product units.", translation: "Thay vì cắt giảm các nhóm trùng lặp, ban lãnh đạo dự định điều chuyển nhân sự giỏi sang các đơn vị sản phẩm mới.", vocabNote: "downsize (v): cắt giảm; redeploy (v): điều chuyển", grammarNote: "Rather than + V-ing." },
    ],
  },
  {
    id: "d-5-6", title: "Chính sách hoàn tiền dịch vụ quốc tế", level: 5, levelLabel: DICTATION_LEVEL_LABELS[5], topic: "Customer Service", defaultAccent: "en-GB", recommendedRate: 1.08,
    description: "Câu dài đòi hỏi khả năng giữ mạch thông tin tốt.",
    sentences: [
      { id: "d56-1", text: "Reimbursements for canceled itineraries are processed within ten business days, excluding public holidays and international wire delays.", translation: "Khoản hoàn tiền cho lịch trình bị hủy được xử lý trong 10 ngày làm việc, không bao gồm ngày lễ và độ trễ chuyển khoản quốc tế.", vocabNote: "reimbursement (n): tiền hoàn trả; itinerary (n): lịch trình", grammarNote: "excluding + N." },
    ],
  },
];
