import { daysAgoISO } from "./utils";

export function calculateLevel(xp: number): {
  level: number;
  title: string;
  currentLevelXp: number;
  nextLevelXp: number;
  progressPct: number;
} {
  const safeXp = Math.max(0, Math.floor(xp));
  const level = Math.floor(Math.sqrt(safeXp / 60)) + 1;
  const currentThreshold = Math.pow(level - 1, 2) * 60;
  const nextThreshold = Math.pow(level, 2) * 60;
  const span = Math.max(1, nextThreshold - currentThreshold);
  const progressPct = Math.min(100, Math.round(((safeXp - currentThreshold) / span) * 100));

  const titles = [
    "Tân binh TOEIC",
    "Người khởi hành",
    "Học viên chăm chỉ",
    "Chiến binh Nghe chép",
    "Bậc thầy Từ vựng",
    "Cao thủ Luyện đề",
    "Huyền thoại Dương Đây Rồi!",
  ];
  const title = titles[Math.min(titles.length - 1, Math.floor((level - 1) / 2))];

  return {
    level,
    title,
    currentLevelXp: safeXp - currentThreshold,
    nextLevelXp: span,
    progressPct,
  };
}

export function calculateStreak(activeDates: string[]): number {
  if (!activeDates.length) return 0;
  const set = new Set(activeDates);
  const today = daysAgoISO(0);
  const yesterday = daysAgoISO(1);

  if (!set.has(today) && !set.has(yesterday)) return 0;

  let streak = 0;
  let offset = set.has(today) ? 0 : 1;
  while (set.has(daysAgoISO(offset))) {
    streak++;
    offset++;
  }
  return streak;
}

/**
 * Configurable TOEIC estimated score conversion (10..990).
 * Returns null if fewer than 6 questions answered so stats stay honest.
 */
export function estimateToeicScore(stats: {
  listeningCorrect: number;
  listeningTotal: number;
  readingCorrect: number;
  readingTotal: number;
}): { listening: number; reading: number; total: number } | null {
  const totalQ = stats.listeningTotal + stats.readingTotal;
  if (totalQ < 6) return null;

  const lRatio = stats.listeningTotal > 0 ? stats.listeningCorrect / stats.listeningTotal : 0.4;
  const rRatio = stats.readingTotal > 0 ? stats.readingCorrect / stats.readingTotal : 0.4;

  const toScore = (ratio: number) => {
    const raw = Math.round((5 + ratio * 490) / 5) * 5;
    return Math.max(5, Math.min(495, raw));
  };

  const listening = toScore(lRatio);
  const reading = toScore(rRatio);
  return { listening, reading, total: listening + reading };
}

export function determineRoadmapTrack(scoreOrLevel: number | string): string {
  if (typeof scoreOrLevel === "string") {
    switch (scoreOrLevel) {
      case "beginner":
        return "0-350";
      case "elementary":
        return "350-500";
      case "intermediate":
        return "500-650";
      case "upper":
        return "650-750";
      case "advanced":
        return "750-900";
      default:
        return "350-500";
    }
  }
  if (scoreOrLevel < 350) return "0-350";
  if (scoreOrLevel < 500) return "350-500";
  if (scoreOrLevel < 650) return "500-650";
  if (scoreOrLevel < 750) return "650-750";
  return "750-900";
}
