import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  type User,
} from "firebase/auth";
import { auth } from "./config";

/** Google OAuth 제공자 (팝업 로그인) */
const googleProvider = new GoogleAuthProvider();

/**
 * Google 로그인
 * 성공 시 Firebase User 객체 반환
 */
export async function signInWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

/** 로그아웃 */
export async function signOut(): Promise<void> {
  await firebaseSignOut(auth);
}

/**
 * 로그인 상태 구독
 * @param callback - 사용자가 있으면 User, 없으면 null
 * @returns unsubscribe 함수
 */
export function subscribeAuth(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}
