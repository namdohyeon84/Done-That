/**
 * 앱 사용자(멘티/멘토 공통) 타입
 * Firestore `users` 컬렉션 문서 구조와 일치합니다.
 */
export type UserRole = "mentee" | "mentor" | "both";

export interface AppUser {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string | null;
  role: UserRole;
  /** 멘토 프로필 ID (멘토인 경우) */
  mentorId?: string;
  createdAt: Date;
  updatedAt: Date;
}
