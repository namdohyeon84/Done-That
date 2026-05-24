import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import { COLLECTIONS, toDate } from "@/lib/firebase/firestore";
import type { MentorProfile, MentorFormData } from "@/types/mentor";

/** Firestore 문서 → MentorProfile */
function mapMentor(id: string, data: Record<string, unknown>): MentorProfile {
  return {
    id,
    userId: data.userId as string,
    displayName: data.displayName as string,
    photoURL: (data.photoURL as string) ?? null,
    title: data.title as string,
    bio: data.bio as string,
    tags: (data.tags as string[]) ?? [],
    hourlyRate: (data.hourlyRate as number) ?? 0,
    rating: (data.rating as number) ?? 0,
    reviewCount: (data.reviewCount as number) ?? 0,
    isActive: (data.isActive as boolean) ?? true,
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  };
}

/** 멘토 프로필 생성 */
export async function createMentorProfile(
  userId: string,
  displayName: string,
  photoURL: string | null,
  form: MentorFormData,
): Promise<string> {
  const mentorRef = doc(collection(db, COLLECTIONS.mentors));
  await setDoc(mentorRef, {
    userId,
    displayName,
    photoURL,
    title: form.title,
    bio: form.bio,
    tags: form.tags,
    hourlyRate: form.hourlyRate,
    rating: 0,
    reviewCount: 0,
    isActive: true,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  // 사용자 문서에 mentorId 연결
  await updateDoc(doc(db, COLLECTIONS.users, userId), {
    role: "mentor",
    mentorId: mentorRef.id,
    updatedAt: serverTimestamp(),
  });

  return mentorRef.id;
}

/** 멘토 단건 조회 */
export async function getMentorById(id: string): Promise<MentorProfile | null> {
  const snap = await getDoc(doc(db, COLLECTIONS.mentors, id));
  if (!snap.exists()) return null;
  return mapMentor(snap.id, snap.data());
}

/** 멘토 목록 검색 (태그/이름 필터는 클라이언트에서 추가 필터 가능) */
export async function searchMentors(options?: {
  tag?: string;
  max?: number;
}): Promise<MentorProfile[]> {
  const q = query(
    collection(db, COLLECTIONS.mentors),
    where("isActive", "==", true),
    orderBy("rating", "desc"),
    limit(options?.max ?? 50),
  );

  const snap = await getDocs(q);
  let mentors = snap.docs.map((d) => mapMentor(d.id, d.data()));

  if (options?.tag) {
    const tagLower = options.tag.toLowerCase();
    mentors = mentors.filter((m) =>
      m.tags.some((t) => t.toLowerCase().includes(tagLower)),
    );
  }

  return mentors;
}

/** 텍스트로 멘토 검색 (제목/이름/태그) */
export function filterMentorsByKeyword(
  mentors: MentorProfile[],
  keyword: string,
): MentorProfile[] {
  if (!keyword.trim()) return mentors;
  const q = keyword.toLowerCase();
  return mentors.filter(
    (m) =>
      m.displayName.toLowerCase().includes(q) ||
      m.title.toLowerCase().includes(q) ||
      m.bio.toLowerCase().includes(q) ||
      m.tags.some((t) => t.toLowerCase().includes(q)),
  );
}

/** 멘토 프로필 사진 업데이트 */
export async function updateMentorPhoto(mentorId: string, photoURL: string) {
  await updateDoc(doc(db, COLLECTIONS.mentors, mentorId), {
    photoURL,
    updatedAt: serverTimestamp(),
  });
}

/** 평점 집계 업데이트 (리뷰 작성 후 호출) */
export async function updateMentorRating(
  mentorId: string,
  rating: number,
  reviewCount: number,
) {
  await updateDoc(doc(db, COLLECTIONS.mentors, mentorId), {
    rating,
    reviewCount,
    updatedAt: serverTimestamp(),
  });
}
