import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { ToastProvider } from "@/components/providers/ToastProvider";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { Header } from "@/components/layout/Header";
import { MobileNav } from "@/components/layout/MobileNav";
import { Footer } from "@/components/layout/Footer";
import { FirebaseSetupBanner } from "@/components/firebase/FirebaseSetupBanner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Done That — 멘토·멘티 매칭",
    template: "%s | Done That",
  },
  description:
    "개발·취업·포트폴리오 멘토링. Google 로그인, 실시간 채팅, 리뷰까지 한 번에.",
  openGraph: {
    title: "Done That",
    description: "멘토와 멘티를 연결하는 1:1 멘토링 플랫폼",
    type: "website",
  },
};

/**
 * 루트 레이아웃
 * - ThemeProvider: 다크모드
 * - AuthProvider: Firebase 로그인 상태
 * - Header + MobileNav: 반응형 네비게이션
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans min-h-dvh`}
      >
        <ThemeProvider>
          <ToastProvider>
            <AuthProvider>
              <Header />
              <main className="mx-auto max-w-6xl px-4 pb-24 md:pb-8 pt-4 min-h-[calc(100dvh-3.5rem)]">
                <FirebaseSetupBanner />
                {children}
                <Footer />
              </main>
              <MobileNav />
            </AuthProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
