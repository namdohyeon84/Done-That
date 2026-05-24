/**
 * Firestore 컬렉션 이름 상수
 * 오타 방지 + 한 곳에서 관리
 */
export const COLLECTIONS = {
  users: "users",
  mentors: "mentors",
  reviews: "reviews",
  chatRooms: "chatRooms",
  messages: "messages",
} as const;

/** Firestore Timestamp → JS Date 변환 헬퍼 */
export function toDate(value: unknown): Date {
  if (value && typeof value === "object" && "toDate" in value) {
    return (value as { toDate: () => Date }).toDate();
  }
  if (value instanceof Date) return value;
  return new Date();
}
