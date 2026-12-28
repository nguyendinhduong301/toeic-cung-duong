import { describe, it, expect } from "vitest";
import { calculateLevel, estimateToeicScore, determineRoadmapTrack } from "@/lib/scoring";

describe("scoring and level calculation", () => {
  it("computes levels cleanly from XP", () => {
    expect(calculateLevel(0).level).toBe(1);
    expect(calculateLevel(60).level).toBe(2);
    expect(calculateLevel(240).level).toBe(3);
  });

  it("returns null TOEIC estimate when fewer than 6 questions answered", () => {
    expect(
      estimateToeicScore({
        listeningCorrect: 2,
        listeningTotal: 2,
        readingCorrect: 2,
        readingTotal: 2,
      })
    ).toBeNull();
  });

  it("computes bounded estimated TOEIC scores when enough data exists", () => {
    const res = estimateToeicScore({
      listeningCorrect: 8,
      listeningTotal: 10,
      readingCorrect: 7,
      readingTotal: 10,
    });
    expect(res).not.toBeNull();
    expect(res!.total).toBe(res!.listening + res!.reading);
    expect(res!.total).toBeGreaterThan(500);
    expect(res!.total).toBeLessThanOrEqual(990);
  });

  it("maps scores to roadmap tracks", () => {
    expect(determineRoadmapTrack(280)).toBe("0-350");
    expect(determineRoadmapTrack(450)).toBe("350-500");
    expect(determineRoadmapTrack(600)).toBe("500-650");
    expect(determineRoadmapTrack(720)).toBe("650-750");
    expect(determineRoadmapTrack(850)).toBe("750-900");
  });
});
