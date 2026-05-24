"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Circle, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { FirebaseStatusBadge } from "@/components/firebase/FirebaseStatusBadge";
import { isFirebaseConfigured, getMissingFirebaseEnvKeys } from "@/lib/firebase/env";
import { db } from "@/lib/firebase/config";
import { doc, getDoc } from "firebase/firestore";
import { FirebaseError } from "firebase/app";
import { COLLECTIONS } from "@/lib/firebase/firestore";

type Step = { id: string; label: string; done: boolean };

/**
 * Firebase 연결 상태 확인 + 설정 체크리스트
 */
export default function SetupPage() {
  const [steps, setSteps] = useState<Step[]>([]);
  const [connectionTest, setConnectionTest] = useState<
    "idle" | "testing" | "ok" | "fail"
  >("idle");
  const [testError, setTestError] = useState<string | null>(null);

  useEffect(() => {
    const envOk = isFirebaseConfigured();
    const missing = getMissingFirebaseEnvKeys();

    setSteps([
      {
        id: "env",
        label: envOk
          ? ".env.local 환경 변수 설정 완료"
          : `환경 변수 누락 (${missing.length}개)`,
        done: envOk,
      },
      {
        id: "auth",
        label: "Firebase Console → Authentication → Google 로그인 활성화",
        done: false,
      },
      {
        id: "firestore",
        label: "Firestore 데이터베이스 생성",
        done: false,
      },
      {
        id: "storage",
        label: "Storage 버킷 생성",
        done: false,
      },
      {
        id: "rules",
        label: "firestore.rules / storage.rules 배포",
        done: false,
      },
    ]);
  }, []);

  const testConnection = async () => {
    if (!isFirebaseConfigured()) {
      setTestError("환경 변수를 먼저 설정하세요.");
      setConnectionTest("fail");
      return;
    }
    setConnectionTest("testing");
    setTestError(null);
    try {
      // Firestore 접속 시도 — permission-denied 도 연결 성공으로 간주
      await getDoc(doc(db, COLLECTIONS.users, "__connection_test__"));
      setConnectionTest("ok");
    } catch (e) {
      if (e instanceof FirebaseError && e.code === "permission-denied") {
        setConnectionTest("ok");
        return;
      }
      setConnectionTest("fail");
      setTestError(
        e instanceof Error ? e.message : "연결 테스트 실패",
      );
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 py-4">
      <div className="space-y-3">
        <FirebaseStatusBadge />
        <h1 className="text-2xl font-bold">Firebase 연결</h1>
        <p className="text-muted text-sm mt-1">
          아래 순서대로 진행하면 Done That과 Firebase가 연결됩니다.
        </p>
      </div>

      <Card className="p-6 space-y-4">
        <h2 className="font-semibold">1. 환경 변수 (.env.local)</h2>
        <p className="text-sm text-muted">
          Firebase Console → 프로젝트 설정 → 일반 → 내 앱 → SDK 설정 에서
          <code className="mx-1 px-1.5 py-0.5 rounded bg-surface-hover text-xs">
            firebaseConfig
          </code>
          를 복사해 프로젝트 루트에 저장하세요.
        </p>
        <pre className="text-xs p-4 rounded-xl bg-background border border-border overflow-x-auto">
{`# .env.local 예시
NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-app.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-app
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-app.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123:web:abc`}
        </pre>
        <p className="text-sm text-muted">
          터미널에서 자동 생성:{" "}
          <code className="px-1.5 py-0.5 rounded bg-surface-hover text-xs">
            node scripts/set-firebase-env.mjs
          </code>
        </p>
        <a
          href="https://console.firebase.google.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm text-accent hover:underline"
        >
          Firebase Console 열기
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </Card>

      <Card className="p-6 space-y-3">
        <h2 className="font-semibold">2. 체크리스트</h2>
        <ul className="space-y-2">
          {steps.map((step) => (
            <li key={step.id} className="flex items-center gap-2 text-sm">
              {step.done ? (
                <CheckCircle2 className="h-4 w-4 text-green-500" />
              ) : (
                <Circle className="h-4 w-4 text-muted" />
              )}
              {step.label}
            </li>
          ))}
        </ul>
      </Card>

      <Card className="p-6 space-y-4">
        <h2 className="font-semibold">3. 연결 테스트</h2>
        <button
          type="button"
          onClick={testConnection}
          disabled={connectionTest === "testing"}
          className="px-4 py-2 rounded-xl bg-accent text-white text-sm font-medium disabled:opacity-50"
        >
          {connectionTest === "testing" ? "테스트 중..." : "연결 테스트"}
        </button>
        {connectionTest === "ok" && (
          <p className="text-sm text-green-500">Firebase 연결 성공!</p>
        )}
        {connectionTest === "fail" && testError && (
          <p className="text-sm text-red-400">{testError}</p>
        )}
      </Card>

      <Card className="p-6 space-y-3">
        <h2 className="font-semibold">4. 보안 규칙 배포 (선택)</h2>
        <pre className="text-xs p-3 rounded-xl bg-background border border-border">
{`npm run firebase:login
npm run firebase:deploy-rules`}
        </pre>
      </Card>

      <Link href="/" className="text-sm text-accent hover:underline">
        ← 홈으로
      </Link>
    </div>
  );
}
