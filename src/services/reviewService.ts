import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import { COLLECTIONS, toDate } from "@/lib/firebase/firestore";
import type { Review } from "@/types/review";
import { updateMentorRating } from "./mentorService";

function mapReview(id: string, data: Record<string, unknown>): Review {
  return {
    id,
    mentorId: data.mentorId as string,
    authorId: data.authorId as string,
    authorName: data.authorName as string,
    authorPhotoURL: (data.authorPhotoURL as string) ?? null,
    rating: data.rating as number,
    content: data.content as string,
    createdAt: toDate(data.createdAt),
  };
}

/** 멘토 리뷰 목록 */
export async function getReviewsByMentor(mentorId: string): Promise<Review[]> {
  const q = query(
    collection(db, COLLECTIONS.reviews),
    where("mentorId", "==", mentorId),
    orderBy("createdAt", "desc"),
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => mapReview(d.id, d.data()));
}

/** 리뷰 작성 + 멘토 평균 평점 재계산 */
export async function createReview(input: {
  mentorId: string;
  authorId: string;
  authorName: string;
  authorPhotoURL: string | null;
  rating: number;
  content: string;
}): Promise<void> {
  await addDoc(collection(db, COLLECTIONS.reviews), {
    ...input,
    createdAt: serverTimestamp(),
  });

  const reviews = await getReviewsByMentor(input.mentorId);
  const allRatings = [...reviews.map((r) => r.rating), input.rating];
  const avg =
    allRatings.reduce((sum, r) => sum + r, 0) / Math.max(allRatings.length, 1);

  await updateMentorRating(
    input.mentorId,
    Math.round(avg * 10) / 10,
    allRatings.length,
  );
}
