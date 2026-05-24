import Link from "next/link";
import { ArrowRight, Sparkles, Shield } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FirebaseStatusBadge } from "@/components/firebase/FirebaseStatusBadge";

/**
 * 랜딩 페이지 — 서비스 소개 + CTA
 */
export default function HomePage() {
  return (
    <div className="space-y-12 py-8 md:py-16">
      <section className="text-center space-y-6 max-w-2xl mx-auto">
        <div className="flex justify-center">
          <FirebaseStatusBadge />
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium">
          <Sparkles className="h-4 w-4" />
          1:1 멘토링, 지금 시작
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
          당신의 다음 커리어를
          <br />
          <span className="text-accent">멘토</span>와 함께
        </h1>
        <p className="text-muted text-lg">
          개발, 취업, 포트폴리오 — 검증된 멘토와 실시간으로 연결하세요.
          디스코드처럼 편하고, 인스타처럼 세련되게.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/mentors">
            <Button size="lg" className="w-full sm:w-auto gap-2">
              멘토 찾기
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/mentor/create">
            <Button variant="secondary" size="lg" className="w-full sm:w-auto">
              멘토로 등록하기
            </Button>
          </Link>
        </div>
      </section>

      <section className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { title: "Google 로그인", desc: "Firebase Auth" },
          { title: "실시간 채팅", desc: "Firestore" },
          { title: "리뷰·평점", desc: "신뢰 기반 선택" },
          { title: "결제 준비", desc: "hourlyRate 구조" },
        ].map((item) => (
          <Card key={item.title} className="p-4 text-center space-y-1">
            <Shield className="h-5 w-5 text-accent mx-auto" />
            <h3 className="font-semibold text-sm">{item.title}</h3>
            <p className="text-xs text-muted">{item.desc}</p>
          </Card>
        ))}
      </section>

      <section className="grid md:grid-cols-3 gap-4">
        {[
          {
            title: "맞춤 검색",
            desc: "분야·키워드로 나에게 맞는 멘토를 찾아보세요.",
          },
          {
            title: "실시간 채팅",
            desc: "Firestore 기반 즉시 메시지로 빠르게 소통합니다.",
          },
          {
            title: "신뢰 리뷰",
            desc: "실제 멘티 후기로 멘토를 선택하세요.",
          },
        ].map((item) => (
          <Card key={item.title} className="p-6 space-y-2">
            <h3 className="font-semibold">{item.title}</h3>
            <p className="text-sm text-muted">{item.desc}</p>
          </Card>
        ))}
      </section>
    </div>
  );
}
