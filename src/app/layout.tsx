import type { Metadata } from "next";
import { Be_Vietnam_Pro, Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/layout/Providers";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Luyện thi TOEIC cùng Dương Đây Rồi! | TOEIC with Duong",
    template: "%s | Dương Đây Rồi!",
  },
  description:
    "Học mỗi ngày – Tiến bộ mỗi ngày – Chinh phục TOEIC cùng Dương! Nền tảng luyện thi TOEIC 300–990 kết hợp nghe chép chính tả thông minh, từ vựng SRS, gia sư Dương AI và góc học tập thư giãn.",
  keywords: [
    "luyện thi TOEIC",
    "Dương Đây Rồi",
    "TOEIC with Duong",
    "nghe chép chính tả TOEIC",
    "từ vựng TOEIC",
    "flashcard SRS",
    "gia sư AI tiếng Anh",
  ],
  openGraph: {
    title: "Luyện thi TOEIC cùng Dương Đây Rồi!",
    description:
      "Nền tảng EdTech luyện thi TOEIC thông minh: Dictation, Vocabulary SRS, Listening/Reading, Dương AI & Study Space.",
    locale: "vi_VN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${beVietnamPro.variable} ${plusJakartaSans.variable} ${inter.variable}`}
    >
      <body className="min-h-screen overflow-x-hidden">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
