"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { isFirebaseConfigured } from "@/lib/firebase/env";
import { db } from "@/lib/firebase/config";
import { doc, getDoc } from "firebase/firestore";
import { COLLECTIONS } from "@/lib/firebase/firestore";
import { FirebaseError } from "firebase/app";

type Status = "checking" | "connected" | "misconfigured" | "error";

/**
 * Firebase 연결 상태 배지 (홈·설정 페이지용)
 */
export function FirebaseStatusBadge() {
  const [status, setStatus] = useState<Status>("checking");
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? "";

  useEffect(() => {
    if (!isFirebaseConfigured()) {
      setStatus("misconfigured");
      return;
    }

    (async () => {
      try {
        await getDoc(doc(db, COLLECTIONS.users, "__ping__"));
        setStatus("connected");
      } catch (e) {
        if (e instanceof FirebaseError && e.code === "permission-denied") {
          setStatus("connected");
        } else {
          setStatus("error");
        }
      }
    })();
  }, []);

  const map = {
    checking: {
      icon: Loader2,
      label: "Firebase 확인 중…",
      className: "text-muted border-border bg-surface-elevated",
      spin: true,
    },
    connected: {
      icon: CheckCircle2,
      label: `Firebase 연결됨 · ${projectId}`,
      className: "text-green-600 dark:text-green-400 border-green-500/30 bg-green-500/10",
      spin: false,
    },
    misconfigured: {
      icon: XCircle,
      label: "Firebase 미설정",
      className: "text-amber-600 dark:text-amber-400 border-amber-500/30 bg-amber-500/10",
      spin: false,
    },
    error: {
      icon: XCircle,
      label: "Firebase 연결 오류",
      className: "text-red-500 border-red-500/30 bg-red-500/10",
      spin: false,
    },
  }[status];

  const Icon = map.icon;

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border ${map.className}`}
    >
      <Icon className={`h-3.5 w-3.5 ${map.spin ? "animate-spin" : ""}`} />
      {map.label}
    </div>
  );
}
