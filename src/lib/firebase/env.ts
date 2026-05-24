/**
 * Firebase 환경 변수 검증
 * 클라이언트/서버 공통으로 사용
 */

const ENV_KEYS = [
  "NEXT_PUBLIC_FIREBASE_API_KEY",
  "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
  "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
  "NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET",
  "NEXT_PUBLIC_FIREBASE_APP_ID",
] as const;

export type FirebaseEnvKey = (typeof ENV_KEYS)[number];

/** 누락된 환경 변수 목록 반환 */
export function getMissingFirebaseEnvKeys(): FirebaseEnvKey[] {
  return ENV_KEYS.filter((key) => !process.env[key]?.trim());
}

/** Firebase 연결에 필요한 값이 모두 있는지 */
export function isFirebaseConfigured(): boolean {
  return getMissingFirebaseEnvKeys().length === 0;
}
