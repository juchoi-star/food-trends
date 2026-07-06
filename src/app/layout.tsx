import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "외식트렌드 | 오늘의 외식 키워드",
  description: "매일 업데이트되는 외식 트렌드 키워드와 관련 기사, 식당, 식재료를 한눈에 확인하세요.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className="h-full">
      <body className="h-full flex flex-col">{children}</body>
    </html>
  );
}
