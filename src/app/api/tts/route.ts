import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const ttsSchema = z.object({
  text: z.string().min(1).max(600),
  accent: z.enum(["en-GB", "en-US", "en-CA", "en-AU"]).default("en-GB"),
});

/**
 * Cloud TTS Integration Hook (Azure Speech / Google Cloud TTS).
 * When keys are missing, honestly returns fallback: "web-speech"
 * so the frontend uses Web Speech API and labels the source accurately.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = ttsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid TTS payload" }, { status: 400 });
    }

    const hasAzure = Boolean(process.env.AZURE_SPEECH_KEY && process.env.AZURE_SPEECH_REGION);
    const hasGoogle = Boolean(process.env.GOOGLE_TTS_API_KEY);

    if (!hasAzure && !hasGoogle) {
      return NextResponse.json({
        provider: "web-speech",
        configured: false,
        message: "Chưa cấu hình AZURE_SPEECH_KEY hoặc GOOGLE_TTS_API_KEY — sử dụng Web Speech API của trình duyệt.",
      });
    }

    return NextResponse.json({
      provider: hasAzure ? "azure-ready" : "google-ready",
      configured: true,
      accent: parsed.data.accent,
      message: "Cloud TTS provider đã sẵn sàng cấu hình endpoint stream audio.",
    });
  } catch {
    return NextResponse.json({ error: "TTS route error" }, { status: 500 });
  }
}
