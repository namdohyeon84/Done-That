/**
 * 멘토 프로필 타입
 * Firestore `mentors` 컬렉션 문서 구조
 */
export interface MentorProfile {
  id: string;
  userId: string;
  displayName: string;
  photoURL: string | null;
  title: string;
  bio: string;
  /** 전문 분야 태그 (예: React, 취업, 포트폴리오) */
  tags: string[];
  /** 시간당 상담 요금 (원) — 추후 결제 연동용 */
  hourlyRate: number;
  /** 평균 평점 (리뷰에서 계산) */
  rating: number;
  reviewCount: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/** 멘토 생성/수정 폼 입력값 */
export interface MentorFormData {
  title: string;
  bio: string;
  tags: string[];
  hourlyRate: number;
}
