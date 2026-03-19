import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "凡影 FanYing - AI 动漫生成平台",
  description: "专业的 AI 动漫/短剧生成平台",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
