import { describe, it, expect } from "vitest";
import {
  evaluateDictation,
  levenshteinDistance,
  normalizeWord,
  buildFirstLetterHint,
} from "@/lib/dictation";

describe("dictation scoring engine", () => {
  it("computes Levenshtein distance accurately", () => {
    expect(levenshteinDistance("accommodate", "accomodate")).toBe(1);
    expect(levenshteinDistance("kitten", "sitting")).toBe(3);
    expect(levenshteinDistance("same", "same")).toBe(0);
  });

  it("ignores case, punctuation, and redundant spaces", () => {
    const res = evaluateDictation(
      "Good morning, everyone!",
      "  good   MORNING everyone  "
    );
    expect(res.isPerfect).toBe(true);
    expect(res.accuracy).toBe(100);
    expect(res.exactMatches).toBe(3);
  });

  it("detects typos, missing words, and extra words", () => {
    const res = evaluateDictation(
      "The hotel can accommodate up to 200 guests.",
      "The hotel accomodate up to 200 extra guests"
    );
    expect(res.isPerfect).toBe(false);
    expect(res.typoCount).toBe(1);
    expect(res.missingCount).toBe(1);
    expect(res.extraCount).toBe(1);
    expect(res.accuracy).toBeGreaterThan(50);
    expect(res.accuracy).toBeLessThan(95);
  });

  it("normalizes apostrophes and symbols", () => {
    expect(normalizeWord("today’s!")).toBe("today's");
  });

  it("generates first-letter hints properly", () => {
    expect(buildFirstLetterHint("I love TOEIC.")).toBe("i l___ t____");
  });
});
