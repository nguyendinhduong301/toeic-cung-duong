/**
 * Smart Dictation Scoring Engine
 * Word-level alignment + character Levenshtein distance.
 * Ignores case, punctuation, and redundant whitespace.
 */

export type TokenStatus = "correct" | "typo" | "missing" | "extra";

export interface DiffToken {
  expected?: string;
  actual?: string;
  status: TokenStatus;
  similarity: number;
}

export interface DictationResult {
  tokens: DiffToken[];
  accuracy: number;
  exactMatches: number;
  typoCount: number;
  missingCount: number;
  extraCount: number;
  totalExpected: number;
  isPerfect: boolean;
}

export function normalizeWord(word: string): string {
  return word
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[^a-z0-9'-]/g, "")
    .replace(/^-+|-+$/g, "");
}

export function tokenizeSentence(text: string): string[] {
  return text
    .trim()
    .replace(/\s+/g, " ")
    .split(" ")
    .filter((t) => normalizeWord(t).length > 0);
}

export function levenshteinDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const prev = new Array<number>(n + 1);
  const curr = new Array<number>(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;

  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= n; j++) prev[j] = curr[j];
  }
  return prev[n];
}

export function wordSimilarity(a: string, b: string): number {
  const na = normalizeWord(a);
  const nb = normalizeWord(b);
  if (!na && !nb) return 1;
  if (!na || !nb) return 0;
  if (na === nb) return 1;
  const dist = levenshteinDistance(na, nb);
  return Math.max(0, 1 - dist / Math.max(na.length, nb.length));
}

export function evaluateDictation(expectedText: string, actualText: string): DictationResult {
  const expectedRaw = tokenizeSentence(expectedText);
  const actualRaw = tokenizeSentence(actualText);
  const m = expectedRaw.length;
  const n = actualRaw.length;

  if (m === 0) {
    return {
      tokens: [],
      accuracy: 100,
      exactMatches: 0,
      typoCount: 0,
      missingCount: 0,
      extraCount: n,
      totalExpected: 0,
      isPerfect: n === 0,
    };
  }

  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  const bt: ("match" | "up" | "left")[][] = Array.from({ length: m + 1 }, () =>
    new Array<"match" | "up" | "left">(n + 1).fill("up")
  );

  for (let i = 1; i <= m; i++) {
    dp[i][0] = i;
    bt[i][0] = "up";
  }
  for (let j = 1; j <= n; j++) {
    dp[0][j] = j;
    bt[0][j] = "left";
  }

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const sim = wordSimilarity(expectedRaw[i - 1], actualRaw[j - 1]);
      const subCost = sim === 1 ? 0 : sim >= 0.55 ? 0.65 : 1.15;
      const diag = dp[i - 1][j - 1] + subCost;
      const up = dp[i - 1][j] + 1;
      const left = dp[i][j - 1] + 1;

      if (diag <= up && diag <= left) {
        dp[i][j] = diag;
        bt[i][j] = "match";
      } else if (up <= left) {
        dp[i][j] = up;
        bt[i][j] = "up";
      } else {
        dp[i][j] = left;
        bt[i][j] = "left";
      }
    }
  }

  const tokens: DiffToken[] = [];
  let i = m;
  let j = n;

  while (i > 0 || j > 0) {
    const dir = bt[i][j];
    if (i > 0 && j > 0 && dir === "match") {
      const exp = expectedRaw[i - 1];
      const act = actualRaw[j - 1];
      const sim = wordSimilarity(exp, act);
      tokens.push({
        expected: exp,
        actual: act,
        status: sim === 1 ? "correct" : "typo",
        similarity: sim,
      });
      i--;
      j--;
    } else if (i > 0 && (j === 0 || dir === "up")) {
      tokens.push({ expected: expectedRaw[i - 1], status: "missing", similarity: 0 });
      i--;
    } else {
      tokens.push({ actual: actualRaw[j - 1], status: "extra", similarity: 0 });
      j--;
    }
  }

  tokens.reverse();

  let exactMatches = 0;
  let typoCount = 0;
  let missingCount = 0;
  let extraCount = 0;
  let scoreSum = 0;

  for (const t of tokens) {
    if (t.status === "correct") {
      exactMatches++;
      scoreSum += 1;
    } else if (t.status === "typo") {
      typoCount++;
      scoreSum += Math.max(0, t.similarity * 0.7);
    } else if (t.status === "missing") {
      missingCount++;
    } else if (t.status === "extra") {
      extraCount++;
    }
  }

  const rawPct = ((scoreSum - extraCount * 0.25) / m) * 100;
  const accuracy = Math.max(0, Math.min(100, Math.round(rawPct)));

  return {
    tokens,
    accuracy,
    exactMatches,
    typoCount,
    missingCount,
    extraCount,
    totalExpected: m,
    isPerfect: exactMatches === m && typoCount === 0 && missingCount === 0 && extraCount === 0,
  };
}

export function buildFirstLetterHint(sentence: string): string {
  return tokenizeSentence(sentence)
    .map((word) => {
      const clean = normalizeWord(word);
      if (clean.length <= 1) return clean;
      return `${clean[0]}${"_".repeat(clean.length - 1)}`;
    })
    .join(" ");
}
