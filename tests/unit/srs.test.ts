import { describe, it, expect } from "vitest";
import { createInitialSrsCard, reviewSrsCard, isCardDue } from "@/lib/srs";

describe("SM-2 spaced repetition engine", () => {
  it("creates initial due card on today", () => {
    const card = createInitialSrsCard("v-1", "2026-12-27");
    expect(card.status).toBe("new");
    expect(isCardDue(card, "2026-12-27")).toBe(true);
  });

  it("increases interval on repeated good/easy reviews", () => {
    let card = createInitialSrsCard("v-1", "2026-01-01");
    card = reviewSrsCard(card, 4, "2026-01-01");
    expect(card.interval).toBe(1);
    expect(card.dueDate).toBe("2026-01-02");

    card = reviewSrsCard(card, 4, "2026-01-02");
    expect(card.interval).toBe(6);
    expect(card.status).toBe("reviewing");

    card = reviewSrsCard(card, 5, "2026-01-08");
    expect(card.interval).toBeGreaterThanOrEqual(15);
  });

  it("resets repetitions and increments lapses when forgotten", () => {
    let card = createInitialSrsCard("v-2", "2026-01-01");
    card = reviewSrsCard(card, 5, "2026-01-01");
    card = reviewSrsCard(card, 5, "2026-01-05");
    card = reviewSrsCard(card, 0, "2026-01-13");
    expect(card.repetitions).toBe(0);
    expect(card.interval).toBe(1);
    expect(card.lapses).toBe(1);
    expect(card.status).toBe("learning");
  });
});
