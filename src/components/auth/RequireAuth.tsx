"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/providers/AuthProvider";

/**
 * 로그인 필수 페이지 래퍼
 */
export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { firebaseUser, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !firebaseUser) {
      router.replace("/login");
    }
  }, [loading, firebaseUser, router]);

  if (loading) {
    return (
      <div className="space-y-3">
        <div className="h-12 rounded-xl bg-surface-hover animate-pulse" />
        <div className="h-48 rounded-2xl bg-surface-hover animate-pulse" />
      </div>
    );
  }

  if (!firebaseUser) return null;

  return <>{children}</>;
}
