import type { Metadata, Viewport } from "next";
import "./globals.css";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: `${profile.name} | 링크나무`,
  description: profile.bio,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// 화면이 그려지기 전에 테마를 적용해 깜빡임을 막습니다.
const themeScript = `
(function () {
  try {
    var saved = localStorage.getItem("theme");
    var dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (dark) document.documentElement.classList.add("dark");
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Pretendard: 한글이 깔끔한 둥근 산세리프 (필요한 글자만 내려받는 버전) */}
        <link
          rel="stylesheet"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="min-h-screen font-sans text-stone-800 antialiased dark:text-stone-100">
        {/* 배경: 크림 → 연한 살구 그라데이션 (모바일에서도 고정되도록 별도 레이어) */}
        <div
          aria-hidden
          className="fixed inset-0 -z-10 bg-gradient-to-b from-[#FFF8EF] via-[#FFEFE3] to-[#FFDCC8] transition-colors dark:from-[#1C1714] dark:via-[#211915] dark:to-[#2B1D16]"
        />
        {children}
      </body>
    </html>
  );
}
