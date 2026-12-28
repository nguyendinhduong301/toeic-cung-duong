export interface GrammarQuizItem {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface GrammarLesson {
  id: string;
  title: string;
  vietnameseTitle: string;
  category: string;
  level: "Cơ bản" | "Trung cấp" | "Nâng cao";
  summary: string;
  formulas: string[];
  signals: string[];
  examples: { en: string; vi: string }[];
  commonMistakes: string[];
  memoryTip: string;
  toeicTip: string;
  quizzes: GrammarQuizItem[];
}

export const GRAMMAR_LESSONS: GrammarLesson[] = [
  {
    id: "g-pos", title: "Parts of Speech", vietnameseTitle: "Từ loại (Danh – Động – Tính – Trạng)", category: "Nền tảng", level: "Cơ bản",
    summary: "Xác định vị trí đúng của từ loại là dạng câu dễ lấy điểm nhất trong TOEIC Part 5.",
    formulas: ["a/an/the + (adj) + N", "S + adv + V / S + V + adv", "be / linking verb + adj", "adv + adj"],
    signals: ["Hậu tố N: -tion, -ment, -ness, -ity", "Hậu tố Adj: -ive, -ous, -al, -ful, -able", "Hậu tố Adv: -ly", "Hậu tố V: -ize, -ify, -ate"],
    examples: [
      { en: "The company launched an innovative product.", vi: "Công ty đã ra mắt một sản phẩm sáng tạo." },
      { en: "Please review the contract carefully.", vi: "Vui lòng xem xét hợp đồng một cách cẩn thận." },
    ],
    commonMistakes: ["Chọn nhầm friendly/costly/timely là trạng từ — thực tế chúng là tính từ!"],
    memoryTip: "Trước danh từ là tính từ, bổ nghĩa động từ thường dùng trạng từ.",
    toeicTip: "Chỉ cần nhìn 1 từ trước và 1 từ sau chỗ trống để chọn đúng hậu tố trong 5 giây.",
    quizzes: [
      { id: "gq1", question: "The marketing team worked _____ to finish the campaign before Friday.", options: ["efficiency", "efficient", "efficiently", "efficiencies"], correctIndex: 2, explanation: "Cần trạng từ bổ nghĩa cho động từ 'worked' → efficiently." },
      { id: "gq2", question: "Mr. Chen gave a very _____ presentation at the conference.", options: ["inform", "informative", "informatively", "information"], correctIndex: 1, explanation: "Đứng giữa 'a very' và danh từ 'presentation' cần tính từ → informative." },
    ],
  },
  {
    id: "g-nouns", title: "Nouns", vietnameseTitle: "Danh từ đếm được & không đếm được", category: "Nền tảng", level: "Cơ bản",
    summary: "Phân biệt danh từ số ít, số nhiều và danh từ không đếm được hay bẫy trong TOEIC.",
    formulas: ["many / few / several + N số nhiều", "much / little / a great deal of + N không đếm được", "a/an + N đếm được số ít"],
    signals: ["Danh từ không đếm được hay gặp: information, advice, equipment, furniture, baggage, progress, feedback"],
    examples: [
      { en: "The new equipment has arrived at the warehouse.", vi: "Thiết bị mới đã về đến nhà kho." },
    ],
    commonMistakes: ["Thêm -s vào information, equipment hoặc advice."],
    memoryTip: "Thông tin (information) – Thiết bị (equipment) – Lời khuyên (advice) không bao giờ có 's'.",
    toeicTip: "Kiểm tra danh từ ngay sau chỗ trống để quyết định dùng much hay many.",
    quizzes: [
      { id: "gq3", question: "We ordered new office _____ for the renovated third floor.", options: ["furnitures", "furniture", "a furniture", "furnishing"], correctIndex: 1, explanation: "'furniture' là danh từ không đếm được, không thêm 's' hoặc 'a'." },
    ],
  },
  {
    id: "g-pronouns", title: "Pronouns", vietnameseTitle: "Đại từ nhân xưng, sở hữu & phản thân", category: "Nền tảng", level: "Cơ bản",
    summary: "Phân biệt I/me/my/mine/myself và tương tự cho he/she/they/we.",
    formulas: ["S (I/he/they) + V", "V / prep + O (me/him/them)", "my/his/their + N", "by + myself/himself/themselves = tự làm"],
    signals: ["Sau chỗ trống có danh từ → tính từ sở hữu", "Chủ ngữ = Tân ngữ → đại từ phản thân"],
    examples: [
      { en: "The director wrote the speech herself.", vi: "Chính bà giám đốc đã tự viết bài phát biểu." },
    ],
    commonMistakes: ["Dùng tính từ sở hữu (your) khi phía sau không có danh từ."],
    memoryTip: "Nhớ cụm 'by oneself' = tự mình làm không nhờ ai.",
    toeicTip: "Câu đại từ chỉ mất 3–5 giây nếu soi kỹ vị trí trước/sau chỗ trống.",
    quizzes: [
      { id: "gq4", question: "Applicants should bring _____ resumes to the interview room.", options: ["they", "them", "their", "theirs"], correctIndex: 2, explanation: "Trước danh từ 'resumes' cần tính từ sở hữu → their." },
    ],
  },
  {
    id: "g-verbs", title: "Verbs", vietnameseTitle: "Động từ (Chính, nội/ngoại động từ)", category: "Nền tảng", level: "Cơ bản",
    summary: "Nhận diện câu thiếu động từ chính và phân biệt ngoại động từ cần tân ngữ.",
    formulas: ["Ngoại động từ: attend/discuss/contact/approach + O (không giới từ)"],
    signals: ["Các động từ bẫy: discuss (NOT discuss about), contact (NOT contact with), attend (NOT attend to the meeting)"],
    examples: [
      { en: "Please contact our support team immediately.", vi: "Vui lòng liên hệ đội hỗ trợ ngay lập tức." },
    ],
    commonMistakes: ["Thêm giới từ thừa sau discuss, enter, marry, mention."],
    memoryTip: "Discussed the budget (chứ không discussed about).",
    toeicTip: "Luôn đếm xem câu đã có động từ chính chia thì chưa.",
    quizzes: [
      { id: "gq5", question: "All managers are required to _____ Friday's strategy session.", options: ["attend", "attend to", "attend at", "attending"], correctIndex: 0, explanation: "attend + O (sự kiện/cuộc họp), không cần giới từ." },
    ],
  },
  {
    id: "g-adjectives", title: "Adjectives", vietnameseTitle: "Tính từ & phân từ -ing / -ed", category: "Nền tảng", level: "Cơ bản",
    summary: "Phân biệt tính từ mô tả bản chất (-ing) và cảm xúc/bị tác động (-ed).",
    formulas: ["adj + N", "be/become/remain + adj", "V-ing (gây ra) vs V-ed (cảm nhận)"],
    signals: ["interesting / interested, confusing / confused, impressive, satisfied"],
    examples: [
      { en: "The clients were satisfied with the revised proposal.", vi: "Khách hàng đã hài lòng với bản đề xuất mới." },
    ],
    commonMistakes: ["Chọn exciting thay vì excited khi nói về cảm giác của người."],
    memoryTip: "Người chịu cảm xúc → -ed; vật/sự việc gây cảm xúc → -ing.",
    toeicTip: "Rất hay gặp sau linking verbs như remain, seem, become, stay.",
    quizzes: [
      { id: "gq6", question: "Passengers looked _____ when the gate changed twice.", options: ["confuse", "confusing", "confused", "confusion"], correctIndex: 2, explanation: "Diễn tả cảm giác của hành khách → confused." },
    ],
  },
  {
    id: "g-adverbs", title: "Adverbs", vietnameseTitle: "Trạng từ & vị trí đặc biệt", category: "Nền tảng", level: "Cơ bản",
    summary: "Nắm chắc 5 vị trí vàng của trạng từ trong câu TOEIC.",
    formulas: ["adv + V / V + O + adv", "trợ V + adv + V chính", "adv + adj", "Adv, S + V"],
    signals: ["recently, promptly, thoroughly, approximately, highly"],
    examples: [
      { en: "The invoice will be processed promptly.", vi: "Hóa đơn sẽ được xử lý kịp thời." },
    ],
    commonMistakes: ["Đặt trạng từ giữa động từ và tân ngữ."],
    memoryTip: "Trạng từ có thể 'chèn' giữa trợ động từ và động từ chính.",
    toeicTip: "Khi thấy 'have ___ V3' hoặc 'is ___ V-ed', 90% là trạng từ!",
    quizzes: [
      { id: "gq7", question: "The report has been _____ reviewed by the legal department.", options: ["thorough", "thoroughly", "thoroughness", "more thorough"], correctIndex: 1, explanation: "Giữa 'been' và 'reviewed' cần trạng từ → thoroughly." },
    ],
  },
  {
    id: "g-tenses", title: "Tenses", vietnameseTitle: "Các thì động từ trọng tâm TOEIC", category: "Động từ", level: "Cơ bản",
    summary: "6 thì xuất hiện nhiều nhất: Hiện tại đơn, Quá khứ đơn, Tương lai đơn, Hiện tại hoàn thành, Tương lai hoàn thành, Quá khứ hoàn thành.",
    formulas: ["HTHT: have/has + V3", "TLHT: will have + V3 (đi với by + tương lai)", "QKHT: had + V3"],
    signals: ["since, for, yet, recently → HTHT", "by next Friday → TLHT", "last year, ago, yesterday → QKĐ"],
    examples: [
      { en: "By next month, we will have hired five new engineers.", vi: "Trước tháng tới, chúng tôi sẽ tuyển xong 5 kỹ sư mới." },
    ],
    commonMistakes: ["Dùng hiện tại hoàn thành với mốc thời gian xác định trong quá khứ (yesterday, in 2020)."],
    memoryTip: "Thấy 'by + mốc tương lai' là nghĩ ngay tới will have V3.",
    toeicTip: "Khoanh tròn dấu hiệu thời gian trước khi nhìn 4 đáp án.",
    quizzes: [
      { id: "gq8", question: "Ms. Park _____ in the finance division since 2019.", options: ["works", "worked", "has worked", "will work"], correctIndex: 2, explanation: "Có 'since 2019' → dùng hiện tại hoàn thành has worked." },
    ],
  },
  {
    id: "g-sva", title: "Subject-Verb Agreement", vietnameseTitle: "Sự hòa hợp Chủ ngữ – Động từ", category: "Động từ", level: "Trung cấp",
    summary: "Xác định chủ ngữ thật sự khi bị ngăn cách bởi cụm giới từ hoặc mệnh đề quan hệ.",
    formulas: ["N1 + of/in/with + N2 → chia V theo N1", "Each / Every + N ít → V ít", "The number of + N nhiều → V ít; A number of + N nhiều → V nhiều"],
    signals: ["each of, neither of, a number of, the number of"],
    examples: [
      { en: "The list of attendees has been posted online.", vi: "Danh sách người tham dự đã được đăng trực tuyến." },
    ],
    commonMistakes: ["Chia động từ theo danh từ ngay trước động từ thay vì chủ ngữ chính."],
    memoryTip: "'The number' = con số (số ít); 'A number' = nhiều (số nhiều).",
    toeicTip: "Gạch chéo các cụm giới từ in/of/with/for để lộ chủ ngữ thật.",
    quizzes: [
      { id: "gq9", question: "A number of employees _____ requested flexible hours.", options: ["has", "have", "is", "was"], correctIndex: 1, explanation: "'A number of + N số nhiều' đi với động từ số nhiều → have." },
    ],
  },
  {
    id: "g-passive", title: "Passive Voice", vietnameseTitle: "Câu bị động", category: "Động từ", level: "Trung cấp",
    summary: "Phân biệt chủ động và bị động nhanh bằng cách kiểm tra xem sau động từ có tân ngữ hay không.",
    formulas: ["be + V3/V-ed (+ by O)", "modal + be + V3"],
    signals: ["Không có tân ngữ trực tiếp phía sau, xuất hiện 'by' hoặc giới từ"],
    examples: [
      { en: "All orders are shipped within two business days.", vi: "Mọi đơn hàng được giao trong vòng 2 ngày làm việc." },
    ],
    commonMistakes: ["Chia bị động cho nội động từ như happen, occur, arrive, take place."],
    memoryTip: "Có tân ngữ phía sau → chủ động; trống tân ngữ → bị động (trừ nội động từ).",
    toeicTip: "Nhớ mẹo vàng: occur/arrive/appear KHÔNG BAO GIỜ ở dạng bị động.",
    quizzes: [
      { id: "gq10", question: "The updated policy will be _____ to all staff tomorrow.", options: ["distribute", "distributing", "distributed", "distribution"], correctIndex: 2, explanation: "Sau 'will be' cần V3 để tạo câu bị động → distributed." },
    ],
  },
  {
    id: "g-relative", title: "Relative Clauses", vietnameseTitle: "Mệnh đề quan hệ", category: "Cấu trúc câu", level: "Trung cấp",
    summary: "Cách dùng who, whom, whose, which, that và rút gọn mệnh đề quan hệ.",
    formulas: ["Người + who + V", "Người + whose + N", "Vật + which + V/S+V", "Rút gọn chủ động: V-ing; bị động: V3"],
    signals: ["Dấu phẩy không dùng 'that'"],
    examples: [
      { en: "Anyone whose badge is missing should visit security.", vi: "Ai mất thẻ ra vào vui lòng đến phòng bảo vệ." },
    ],
    commonMistakes: ["Nhầm giữa who và whose khi phía sau là danh từ."],
    memoryTip: "N + ___ + N thường là whose.",
    toeicTip: "Xem mệnh đề quan hệ thiếu chủ ngữ, tân ngữ hay tính từ sở hữu.",
    quizzes: [
      { id: "gq11", question: "The vendor _____ proposal offered the best warranty won the bid.", options: ["who", "whom", "whose", "which"], correctIndex: 2, explanation: "Giữa 'vendor' và danh từ 'proposal' cần đại từ sở hữu → whose." },
    ],
  },
  {
    id: "g-conditionals", title: "Conditional Sentences", vietnameseTitle: "Câu điều kiện & Đảo ngữ", category: "Cấu trúc câu", level: "Nâng cao",
    summary: "Câu điều kiện loại 1, 2, 3 và dạng đảo ngữ quen thuộc trong Part 5–6.",
    formulas: ["Loại 1: If + HTĐ, will + V (Đảo ngữ: Should + S + V)", "Loại 2: If + QKĐ, would + V", "Loại 3: If + had V3, would have V3 (Đảo ngữ: Had + S + V3)"],
    signals: ["should, were, had đứng đầu câu không có dấu hỏi"],
    examples: [
      { en: "Should you have any questions, please email us.", vi: "Nếu bạn có câu hỏi nào, vui lòng gửi email cho chúng tôi." },
    ],
    commonMistakes: ["Dùng 'will' ngay trong mệnh đề if."],
    memoryTip: "Should đầu câu (không có '?') = If!",
    toeicTip: "Trong TOEIC, đảo ngữ loại 1 với 'Should' xuất hiện rất thường xuyên.",
    quizzes: [
      { id: "gq12", question: "_____ you need assistance, please dial extension 102.", options: ["If should", "Should", "Would", "Will"], correctIndex: 1, explanation: "Đảo ngữ câu điều kiện loại 1: Should + S + V nguyên mẫu." },
    ],
  },
  {
    id: "g-prepositions", title: "Prepositions", vietnameseTitle: "Giới từ thời gian & nơi chốn", category: "Kết nối", level: "Cơ bản",
    summary: "Phân biệt in/on/at, during/while, for/during, despite/although.",
    formulas: ["in + tháng/năm/mùa", "on + ngày/thứ", "at + giờ chính xác", "despite/during/because of + N"],
    signals: ["during + N vs while + S+V", "despite + N vs although + S+V"],
    examples: [
      { en: "Please submit the forms during regular business hours.", vi: "Vui lòng nộp biểu mẫu trong giờ làm việc." },
    ],
    commonMistakes: ["Dùng during với mệnh đề có chủ ngữ và động từ."],
    memoryTip: "Giới từ đi với cụm danh từ; liên từ đi với mệnh đề.",
    toeicTip: "Nhìn sau chỗ trống có động từ chia thì không để loại ngay 2 đáp án.",
    quizzes: [
      { id: "gq13", question: "_____ the heavy rain, the outdoor concert attracted hundreds of guests.", options: ["Although", "Because", "Despite", "Unless"], correctIndex: 2, explanation: "Theo sau là cụm danh từ 'the heavy rain' → cần giới từ Despite." },
    ],
  },
  {
    id: "g-conjunctions", title: "Conjunctions", vietnameseTitle: "Liên từ kết hợp & tương quan", category: "Kết nối", level: "Trung cấp",
    summary: "Dùng đúng although, whereas, provided that, unless, both...and, either...or.",
    formulas: ["although/even though + S + V", "both A and B", "either A or B", "neither A nor B", "not only A but also B"],
    signals: ["Cặp từ song hành cần cùng từ loại"],
    examples: [
      { en: "Both the brochure and the website will be updated.", vi: "Cả tờ rơi lẫn trang web đều sẽ được cập nhật." },
    ],
    commonMistakes: ["Ghép nhầm 'both ... or' hoặc 'neither ... or'."],
    memoryTip: "Both–and, Either–or, Neither–nor.",
    toeicTip: "Tận dụng nghĩa tương phản/nhân quả để chọn đúng liên từ ở Part 5–6.",
    quizzes: [
      { id: "gq14", question: "You may pay _____ by credit card or by bank transfer.", options: ["both", "neither", "either", "also"], correctIndex: 2, explanation: "Cặp tương quan chuẩn: either ... or." },
    ],
  },
  {
    id: "g-gerunds", title: "Gerunds and Infinitives", vietnameseTitle: "Danh động từ (V-ing) & Động từ nguyên mẫu (to V)", category: "Động từ", level: "Trung cấp",
    summary: "Ghi nhớ các động từ theo sau bởi V-ing và to V.",
    formulas: ["V-ing: enjoy, avoid, finish, recommend, consider, look forward to", "to V: decide, agree, afford, expect, refuse, offer"],
    signals: ["Sau mọi giới từ (in/on/at/of/for/by) → V-ing"],
    examples: [
      { en: "We look forward to welcoming you next week.", vi: "Chúng tôi mong được đón tiếp bạn vào tuần tới." },
    ],
    commonMistakes: ["Viết 'look forward to meet' thay vì 'look forward to meeting'."],
    memoryTip: "'to' trong look forward to là giới từ nên đi với V-ing!",
    toeicTip: "Từ loại đứng sau giới từ: nếu có tân ngữ phía sau thì ưu tiên V-ing.",
    quizzes: [
      { id: "gq15", question: "The committee recommended _____ the launch until April.", options: ["delay", "to delay", "delaying", "delayed"], correctIndex: 2, explanation: "recommend + V-ing." },
    ],
  },
  {
    id: "g-comparisons", title: "Comparisons", vietnameseTitle: "So sánh hơn, so sánh nhất & bằng", category: "Cấu trúc câu", level: "Trung cấp",
    summary: "Nhấn mạnh so sánh bằng much/far/significantly + so sánh hơn.",
    formulas: ["as + adj/adv + as", "adj-er / more adj + than", "the + adj-est / most adj"],
    signals: ["than → so sánh hơn; the ... in/of → so sánh nhất; much/even/far nhấn mạnh"],
    examples: [
      { en: "This laptop is significantly lighter than our previous model.", vi: "Máy tính xách tay này nhẹ hơn đáng kể so với mẫu cũ." },
    ],
    commonMistakes: ["Dùng 'very' để nhấn mạnh so sánh hơn (phải dùng much/far/even)."],
    memoryTip: "Không nói 'very better', hãy nói 'much better'.",
    toeicTip: "Rất hay ra câu chọn từ nhấn mạnh trước '-er' hoặc 'more'.",
    quizzes: [
      { id: "gq16", question: "Sales this quarter are _____ higher than expected.", options: ["very", "much", "more", "most"], correctIndex: 1, explanation: "Nhấn mạnh so sánh hơn dùng much/far/even/significantly." },
    ],
  },
  {
    id: "g-participles", title: "Participles", vietnameseTitle: "Phân từ hiện tại & quá khứ", category: "Động từ", level: "Nâng cao",
    summary: "Rút gọn hai mệnh đề cùng chủ ngữ bằng V-ing hoặc V3/V-ed.",
    formulas: ["V-ing ..., S + V (chủ động)", "V3/V-ed ..., S + V (bị động)"],
    signals: ["Đầu câu có dấu phẩy và động từ chia không đầy đủ"],
    examples: [
      { en: "Built in 2010, the stadium seats 40,000 spectators.", vi: "Được xây năm 2010, sân vận động có sức chứa 40.000 khán giả." },
    ],
    commonMistakes: ["Chọn nhầm V-ing khi chủ ngữ mệnh đề chính chịu tác động."],
    memoryTip: "Thử ghép chủ ngữ mệnh đề sau lên đầu để xem nó tự làm hay bị làm.",
    toeicTip: "Dạng phân từ rút gọn là câu phân loại điểm 700+.",
    quizzes: [
      { id: "gq17", question: "_____ by the keynote speech, attendees asked many questions.", options: ["Inspire", "Inspiring", "Inspired", "Inspiration"], correctIndex: 2, explanation: "attendees được truyền cảm hứng (bị động) → Inspired." },
    ],
  },
  {
    id: "g-modals", title: "Modal Verbs", vietnameseTitle: "Động từ khuyết thiếu", category: "Động từ", level: "Cơ bản",
    summary: "can, could, may, might, must, should, have to + động từ nguyên mẫu không 'to'.",
    formulas: ["Modal + V nguyên mẫu", "Modal + be + V3 (bị động)", "Modal + have + V3 (suy đoán quá khứ)"],
    signals: ["may/might = khả năng; must = bắt buộc; should = nên"],
    examples: [
      { en: "All visitors must wear a security pass inside the lab.", vi: "Mọi khách tham quan phải đeo thẻ an ninh trong phòng thí nghiệm." },
    ],
    commonMistakes: ["Thêm 's' hoặc 'to' ngay sau động từ khuyết thiếu."],
    memoryTip: "Sau modal verb luôn là động từ trần trụi (bare infinitive).",
    toeicTip: "Nhanh chóng loại đáp án chia -s/-ed/-ing ngay sau must/should/will.",
    quizzes: [
      { id: "gq18", question: "Employees must _____ their expenses within five days.", options: ["submit", "submits", "submitting", "to submit"], correctIndex: 0, explanation: "Sau 'must' luôn dùng động từ nguyên mẫu → submit." },
    ],
  },
  {
    id: "g-determiners", title: "Determiners", vietnameseTitle: "Từ hạn định (a, an, the, this, that, each, every)", category: "Nền tảng", level: "Cơ bản",
    summary: "Cách kết hợp chuẩn xác giữa từ hạn định và danh từ theo sau.",
    formulas: ["another + N ít", "other + N nhiều / không đếm được", "the other + N còn lại xác định"],
    signals: ["each/every + N ít", "these/those + N nhiều"],
    examples: [
      { en: "Could you send us another copy of the contract?", vi: "Bạn có thể gửi cho chúng tôi một bản hợp đồng khác không?" },
    ],
    commonMistakes: ["Dùng 'another' đi với danh từ số nhiều."],
    memoryTip: "Another = an + other (một cái khác → số ít!).",
    toeicTip: "Mỗi đề thường có ít nhất 1 câu phân biệt another / other / others.",
    quizzes: [
      { id: "gq19", question: "We need to explore _____ options before signing the lease.", options: ["another", "other", "others", "the others"], correctIndex: 1, explanation: "Trước danh từ số nhiều 'options' dùng tính từ 'other'." },
    ],
  },
  {
    id: "g-quantifiers", title: "Quantifiers", vietnameseTitle: "Lượng từ (some, any, few, little, most, all)", category: "Nền tảng", level: "Trung cấp",
    summary: "Dùng chính xác lượng từ với danh từ đếm được và không đếm được.",
    formulas: ["a few / few + N nhiều", "a little / little + N không đếm được", "most + N / most of the + N"],
    signals: ["most + N (chung chung) vs most of the + N (xác định)"],
    examples: [
      { en: "Most of the applicants had prior retail experience.", vi: "Hầu hết các ứng viên đều có kinh nghiệm bán lẻ trước đó." },
    ],
    commonMistakes: ["Viết 'most of employees' (thiếu 'the' hoặc tính từ sở hữu)."],
    memoryTip: "Có 'of' thì phải có 'the/this/my/our' phía sau.",
    toeicTip: "Phân biệt few (ít gần như không) và a few (một vài đủ dùng).",
    quizzes: [
      { id: "gq20", question: "_____ of the computers in Room 204 were upgraded last night.", options: ["Most", "Almost", "Every", "Much"], correctIndex: 0, explanation: "Cấu trúc 'Most of the + N số nhiều' → Most." },
    ],
  },
  {
    id: "g-linking", title: "Linking Verbs", vietnameseTitle: "Động từ nối (remain, become, seem, stay)", category: "Nền tảng", level: "Trung cấp",
    summary: "Động từ nối miêu tả trạng thái và luôn đi kèm TÍNH TỪ, không dùng trạng từ.",
    formulas: ["S + remain / become / stay / seem / feel / appear / look + ADJ"],
    signals: ["remain voluntary, remain confidential, stay competitive, become available"],
    examples: [
      { en: "Enrollment will remain voluntary throughout the program's second year.", vi: "Việc đăng ký sẽ vẫn mang tính tự nguyện xuyên suốt năm thứ hai." },
    ],
    commonMistakes: ["Dùng trạng từ (voluntarily) ngay sau remain vì thấy nó giống động từ thường."],
    memoryTip: "Hãy thử thay bằng 'be' — nếu vẫn có nghĩa thì đó là linking verb → chọn ADJ!",
    toeicTip: "'remain + adj' là một trong những bẫy kinh điển nhất Part 5.",
    quizzes: [
      { id: "gq21", question: "All customer records must remain strictly _____.", options: ["confidentially", "confidential", "confidence", "confide"], correctIndex: 1, explanation: "remain là linking verb → cần tính từ confidential; strictly là trạng từ bổ nghĩa cho confidential." },
    ],
  },
];
