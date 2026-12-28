import { NextRequest, NextResponse } from "next/server";
import { VOCABULARY_BANK } from "@/data/vocabulary";
import { getOxfordDictionaryUrl } from "@/lib/speech";
import { levenshteinDistance } from "@/lib/dictation";

export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") || "").trim().toLowerCase();
  if (!q) {
    return NextResponse.json({ results: VOCABULARY_BANK.slice(0, 12), suggestions: [], source: "local" });
  }

  const exactAndPrefix = VOCABULARY_BANK.filter(
    (v) =>
      v.word.toLowerCase().includes(q) ||
      v.meaning.toLowerCase().includes(q) ||
      v.topic.toLowerCase().includes(q)
  ).slice(0, 20);

  const suggestions =
    exactAndPrefix.length === 0
      ? VOCABULARY_BANK.map((v) => ({ word: v.word, dist: levenshteinDistance(q, v.word.toLowerCase()) }))
          .filter((s) => s.dist <= 3)
          .sort((a, b) => a.dist - b.dist)
          .slice(0, 5)
          .map((s) => s.word)
      : [];

  return NextResponse.json({
    query: q,
    results: exactAndPrefix,
    suggestions,
    oxfordUrl: getOxfordDictionaryUrl(q),
    source:
      process.env.OXFORD_APP_ID && process.env.OXFORD_APP_KEY
        ? "Oxford API configured + Local TOEIC Bank"
        : "Local TOEIC Bank (tự biên soạn — không phải dữ liệu Oxford API)",
  });
}
