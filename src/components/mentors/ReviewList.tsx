"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import type { Review } from "@/types/review";
import { createReview } from "@/services/reviewService";
import { useAuth } from "@/components/providers/AuthProvider";

interface ReviewListProps {
  mentorId: string;
  reviews: Review[];
  onReviewAdded: () => void;
}

/** 리뷰 목록 + 작성 폼 */
export function ReviewList({
  mentorId,
  reviews,
  onReviewAdded,
}: ReviewListProps) {
  const { firebaseUser, appUser } = useAuth();
  const [rating, setRating] = useState(5);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser || !appUser || !content.trim()) return;
    setLoading(true);
    try {
      await createReview({
        mentorId,
        authorId: firebaseUser.uid,
        authorName: appUser.displayName,
        authorPhotoURL: appUser.photoURL,
        rating,
        content: content.trim(),
      });
      setContent("");
      onReviewAdded();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="font-semibold">리뷰 ({reviews.length})</h3>

      {firebaseUser && (
        <Card className="p-4">
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRating(n)}
                  className="p-1"
                  aria-label={`${n}점`}
                >
                  <Star
                    className={`h-5 w-5 ${
                      n <= rating
                        ? "fill-amber-400 text-amber-400"
                        : "text-muted"
                    }`}
                  />
                </button>
              ))}
            </div>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={3}
              placeholder="멘토링 후기를 남겨 주세요."
              className="w-full px-3 py-2 rounded-xl bg-background border border-border text-sm"
              required
            />
            <Button type="submit" size="sm" isLoading={loading}>
              리뷰 등록
            </Button>
          </form>
        </Card>
      )}

      <ul className="space-y-3">
        {reviews.map((review) => (
          <li key={review.id}>
            <Card className="p-4 flex gap-3">
              <Avatar
                src={review.authorPhotoURL}
                name={review.authorName}
                size="sm"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm">{review.authorName}</span>
                  <div className="flex">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3 w-3 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-muted mt-1">{review.content}</p>
              </div>
            </Card>
          </li>
        ))}
        {reviews.length === 0 && (
          <p className="text-sm text-muted text-center py-6">아직 리뷰가 없습니다.</p>
        )}
      </ul>
    </div>
  );
}
