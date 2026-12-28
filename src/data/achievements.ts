export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  category: "starter" | "vocab" | "dictation" | "streak" | "test" | "study";
  target: number;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: "first-step", title: "Bước chân đầu tiên", description: "Hoàn thành hoạt động học tập đầu tiên cùng Dương", icon: "🚀", xpReward: 50, category: "starter", target: 1 },
  { id: "vocab-10", title: "Khởi động từ vựng", description: "Học hoặc lưu 10 từ vựng TOEIC", icon: "📖", xpReward: 60, category: "vocab", target: 10 },
  { id: "vocab-50", title: "Kho từ đang lớn", description: "Học hoặc lưu 50 từ vựng TOEIC", icon: "📚", xpReward: 150, category: "vocab", target: 50 },
  { id: "vocab-100", title: "Chiến thần 100 từ", description: "Chinh phục 100 từ vựng TOEIC", icon: "💎", xpReward: 300, category: "vocab", target: 100 },
  { id: "vocab-500", title: "Bậc thầy 500 từ", description: "Tích lũy 500 từ vựng trong hệ thống SRS", icon: "👑", xpReward: 800, category: "vocab", target: 500 },
  { id: "dict-1", title: "Đôi tai nhạy bén", description: "Hoàn thành câu nghe chép chính tả đầu tiên", icon: "🎧", xpReward: 40, category: "dictation", target: 1 },
  { id: "dict-perfect", title: "Chính xác 100%", description: "Đạt 100% độ chính xác trong một bài Dictation", icon: "✨", xpReward: 120, category: "dictation", target: 1 },
  { id: "dict-10", title: "Bậc thầy chép chính tả", description: "Hoàn thành 10 lượt nghe chép chính tả", icon: "🎙️", xpReward: 200, category: "dictation", target: 10 },
  { id: "streak-3", title: "Khởi động bền bỉ", description: "Duy trì chuỗi học liên tục 3 ngày", icon: "🔥", xpReward: 80, category: "streak", target: 3 },
  { id: "streak-7", title: "Tuần lễ rực lửa", description: "Duy trì chuỗi học liên tục 7 ngày", icon: "⚡", xpReward: 250, category: "streak", target: 7 },
  { id: "streak-30", title: "Kỷ luật sắt đá", description: "Duy trì chuỗi học liên tục 30 ngày", icon: "🏆", xpReward: 1000, category: "streak", target: 30 },
  { id: "test-1", title: "Dũng cảm đối mặt", description: "Hoàn thành bài kiểm tra đầu tiên (Mini/Full Test)", icon: "📝", xpReward: 100, category: "test", target: 1 },
  { id: "full-test-1", title: "Chiến binh Full Test", description: "Hoàn thành bài thi thử Full Test đầu tiên", icon: "🎯", xpReward: 350, category: "test", target: 1 },
  { id: "pomodoro-3", title: "Tập trung sâu", description: "Hoàn thành 3 phiên Pomodoro trong Góc học tập", icon: "☕", xpReward: 100, category: "study", target: 3 },
];
