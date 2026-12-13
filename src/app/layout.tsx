import type { Metadata, Viewport } from "next";
// Pretendard: 한글/라틴을 함께 지원하는 산세리프. 화면에 쓰인 글자 조각(subset)만 내려받음
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "링크나무",
  description: "내 모든 링크를 한 페이지에 모아 두고, 하나의 URL로 공유하세요.",
};

export const viewport: Viewport = {
  themeColor: "#fdf6ec",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
