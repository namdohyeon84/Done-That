"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { User } from "firebase/auth";
import { subscribeAuth } from "@/lib/firebase/auth";
import { upsertUserFromAuth } from "@/services/userService";
import type { AppUser } from "@/types/user";

interface AuthContextValue {
  firebaseUser: User | null;
  appUser: AppUser | null;
  loading: boolean;
  refreshAppUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [appUser, setAppUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  const syncAppUser = async (user: User) => {
    try {
      const profile = await upsertUserFromAuth(user);
      setAppUser(profile);
    } catch (err) {
      console.error("[Auth] 사용자 프로필 동기화 실패:", err);
      setAppUser(null);
    }
  };

  const refreshAppUser = async () => {
    if (firebaseUser) await syncAppUser(firebaseUser);
  };

  useEffect(() => {
    const unsub = subscribeAuth(async (user) => {
      setFirebaseUser(user);
      if (user) {
        await syncAppUser(user);
      } else {
        setAppUser(null);
      }
      setLoading(false);
    });
    return () => unsub();
  }, []);

  return (
    <AuthContext.Provider
      value={{ firebaseUser, appUser, loading, refreshAppUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

/** 로그인 상태 훅 — 반드시 AuthProvider 하위에서 사용 */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
