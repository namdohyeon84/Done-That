"use client";

import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { isFirebaseConfigured, getMissingFirebaseEnvKeys } from "@/lib/firebase/env";

/**
 * Firebase 미설정 시 상단에 안내 배너 표시
 */
export function FirebaseSetupBanner() {
  if (isFirebaseConfigured()) return null;

  const missing = getMissingFirebaseEnvKeys();

  return (
    <div className="mb-4 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 flex gap-3 text-sm">
      <AlertCircle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
      <div>
        <p className="font-medium text-amber-600 dark:text-amber-400">
          Firebase가 아직 연결되지 않았습니다
        </p>
        <p className="text-muted mt-1">
          `.env.local`에 설정값을 입력한 뒤 개발 서버를 재시작하세요.
          누락: {missing.join(", ")}
        </p>
        <Link
          href="/setup"
          className="inline-block mt-2 text-accent font-medium hover:underline"
        >
          연결 가이드 보기 →
        </Link>
      </div>
    </div>
  );
}
