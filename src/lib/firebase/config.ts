import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";
import { getStorage, type FirebaseStorage } from "firebase/storage";
import { isFirebaseConfigured } from "./env";

/**
 * Firebase 클라이언트 초기화
 * Next.js App Router에서는 브라우저에서만 실행되므로
 * 이 모듈은 'use client' 컴포넌트/훅에서만 import 하세요.
 */

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? "",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? "",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? "",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ?? "",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? "",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID ?? "",
};

if (typeof window !== "undefined" && !isFirebaseConfigured()) {
  console.warn(
    "[Firebase] 환경 변수가 비어 있습니다. /setup 페이지를 참고해 .env.local 을 설정하세요.",
  );
}

/** 싱글톤 — HMR 시 중복 초기화 방지 (설정 없으면 더미 앱으로 크래시 방지) */
function getFirebaseApp(): FirebaseApp {
  if (getApps().length > 0) return getApp();
  if (!isFirebaseConfigured()) {
    // 미설정 시 placeholder — UI는 FirebaseSetupBanner로 안내
    return initializeApp({
      apiKey: "not-configured",
      authDomain: "not-configured.firebaseapp.com",
      projectId: "not-configured",
      storageBucket: "not-configured.appspot.com",
      appId: "not-configured",
    });
  }
  return initializeApp(firebaseConfig);
}

export const firebaseApp: FirebaseApp = getFirebaseApp();
export const auth: Auth = getAuth(firebaseApp);
export const db: Firestore = getFirestore(firebaseApp);
export const storage: FirebaseStorage = getStorage(firebaseApp);
export { isFirebaseConfigured };
