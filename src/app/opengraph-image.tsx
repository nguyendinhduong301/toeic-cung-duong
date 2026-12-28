import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 72,
          background: "linear-gradient(135deg, #0F172A 0%, #312E81 55%, #0284C7 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#A78BFA", fontWeight: 700, marginBottom: 16 }}>
          TOEIC WITH DUONG
        </div>
        <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.15, marginBottom: 24 }}>
          Luyện thi TOEIC cùng Dương Đây Rồi!
        </div>
        <div style={{ fontSize: 28, color: "#E2E8F0", maxWidth: 900 }}>
          Học mỗi ngày – Tiến bộ mỗi ngày – Chinh phục TOEIC 300–990 với Dictation, SRS, Dương AI &amp; Study Space.
        </div>
      </div>
    ),
    { ...size }
  );
}
