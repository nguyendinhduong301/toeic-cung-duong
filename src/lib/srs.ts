/**
 * SM-2 Spaced Repetition Algorithm
 * Ratings: 0 = Again (Chưa nhớ), 3 = Hard (Khó), 4 = Good (Đã nhớ), 5 = Easy (Rất dễ)
 */

export type SrsRating = 0 | 3 | 4 | 5;
export type SrsStatus = "new" | "learning" | "reviewing" | "mastered";

export interface SrsCardState {
  wordId: string;
  interval: number; // days
  easeFactor: number; // >= 1.3
  repetitions: number;
  lapses: number;
  dueDate: string; // YYYY-MM-DD
  lastReviewed?: string;
  status: SrsStatus;
  history: { date: string; rating: SrsRating; intervalAfter: number }[];
}

export function addDaysISO(dateISO: string, days: number): string {
  const [y, m, d] = dateISO.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(
    dt.getDate()
  ).padStart(2, "0")}`;
}

export function createInitialSrsCard(wordId: string, today: string): SrsCardState {
  return {
    wordId,
    interval: 0,
    easeFactor: 2.5,
    repetitions: 0,
    lapses: 0,
    dueDate: today,
    status: "new",
    history: [],
  };
}

export function reviewSrsCard(
  card: SrsCardState,
  rating: SrsRating,
  today: string
): SrsCardState {
  let { interval, easeFactor, repetitions, lapses } = card;

  if (rating < 3) {
    repetitions = 0;
    interval = 1;
    lapses += 1;
    easeFactor = Math.max(1.3, Number((easeFactor - 0.2).toFixed(2)));
  } else {
    if (repetitions === 0) {
      interval = rating === 5 ? 4 : 1;
    } else if (repetitions === 1) {
      interval = rating === 5 ? 8 : rating === 4 ? 6 : 3;
    } else {
      const mult = rating === 5 ? 1.3 : rating === 3 ? 0.8 : 1;
      interval = Math.max(1, Math.round(interval * easeFactor * mult));
    }
    repetitions += 1;
    easeFactor = easeFactor + (0.1 - (5 - rating) * (0.08 + (5 - rating) * 0.02));
    easeFactor = Math.max(1.3, Number(easeFactor.toFixed(2)));
  }

  let status: SrsStatus = "learning";
  if (interval >= 21 && repetitions >= 3) status = "mastered";
  else if (repetitions >= 2) status = "reviewing";
  else status = "learning";

  return {
    wordId: card.wordId,
    interval,
    easeFactor,
    repetitions,
    lapses,
    dueDate: addDaysISO(today, interval),
    lastReviewed: today,
    status,
    history: [...(card.history ?? []).slice(-29), { date: today, rating, intervalAfter: interval }],
  };
}

export function isCardDue(card: SrsCardState, today: string): boolean {
  return card.dueDate <= today;
}

export function getIntervalLabel(rating: SrsRating, card: SrsCardState): string {
  const simulated = reviewSrsCard(card, rating, "2026-01-01");
  if (simulated.interval <= 1) return "1 ngày";
  if (simulated.interval < 30) return `${simulated.interval} ngày`;
  return `${Math.round(simulated.interval / 30)} tháng`;
}
