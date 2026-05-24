/**
 * 멘토 리뷰 타입
 * Firestore `reviews` 컬렉션
 */
export interface Review {
  id: string;
  mentorId: string;
  authorId: string;
  authorName: string;
  authorPhotoURL: string | null;
  rating: number;
  content: string;
  createdAt: Date;
}
