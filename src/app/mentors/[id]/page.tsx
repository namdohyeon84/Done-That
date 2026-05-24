"use client";

import { useEffect, useState, use, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Star, MessageCircle } from "lucide-react";
import { getMentorById } from "@/services/mentorService";
import { getReviewsByMentor } from "@/services/reviewService";
import { getOrCreateChatRoom } from "@/services/chatService";
import type { MentorProfile } from "@/types/mentor";
import type { Review } from "@/types/review";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ReviewList } from "@/components/mentors/ReviewList";
import { useAuth } from "@/components/providers/AuthProvider";
import { useToast } from "@/components/providers/ToastProvider";

/** 멘토 상세 + 리뷰 + 채팅 시작 */
export default function MentorDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { firebaseUser, appUser, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const [mentor, setMentor] = useState<MentorProfile | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [chatLoading, setChatLoading] = useState(false);

  const loadData = useCallback(async () => {
    const [m, r] = await Promise.all([
      getMentorById(id),
      getReviewsByMentor(id),
    ]);
    setMentor(m);
    setReviews(r);
    setLoading(false);
  }, [id]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const startChat = async () => {
    if (!firebaseUser || !appUser || !mentor) {
      router.push("/login");
      return;
    }
    if (firebaseUser.uid === mentor.userId) {
      alert("본인과는 채팅할 수 없습니다.");
      return;
    }
    setChatLoading(true);
    try {
      const roomId = await getOrCreateChatRoom({
        mentorId: mentor.userId,
        menteeId: firebaseUser.uid,
        mentorName: mentor.displayName,
        menteeName: appUser.displayName,
      });
      toast("채팅방이 열렸습니다.", "success");
      router.push(`/chat/${roomId}`);
    } catch (e) {
      console.error(e);
      toast("채팅을 시작할 수 없습니다. Firestore 규칙을 배포했는지 확인하세요.", "error");
    } finally {
      setChatLoading(false);
    }
  };

  if (loading) {
    return <div className="h-64 rounded-2xl bg-surface-hover animate-pulse" />;
  }

  if (!mentor) {
    return <p className="text-center text-muted py-12">멘토를 찾을 수 없습니다.</p>;
  }

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <Card className="p-6 space-y-4">
        <div className="flex gap-4">
          <Avatar src={mentor.photoURL} name={mentor.displayName} size="lg" />
          <div className="flex-1">
            <h1 className="text-2xl font-bold">{mentor.displayName}</h1>
            <p className="text-muted">{mentor.title}</p>
            <div className="flex items-center gap-1 mt-2">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="font-medium">{mentor.rating.toFixed(1)}</span>
              <span className="text-muted text-sm">
                ({mentor.reviewCount}개 리뷰)
              </span>
            </div>
          </div>
        </div>
        <p className="text-sm leading-relaxed">{mentor.bio}</p>
        <div className="flex flex-wrap gap-2">
          {mentor.tags.map((tag) => (
            <Badge key={tag} variant="accent">
              {tag}
            </Badge>
          ))}
        </div>
        {mentor.hourlyRate > 0 && (
          <p className="text-sm font-medium">
            ₩{mentor.hourlyRate.toLocaleString()} / 시간
          </p>
        )}
        <Button
          className="w-full gap-2"
          onClick={startChat}
          isLoading={chatLoading || authLoading}
          disabled={!firebaseUser}
        >
          <MessageCircle className="h-4 w-4" />
          {firebaseUser ? "멘토링 문의하기" : "로그인 후 문의"}
        </Button>
      </Card>

      <ReviewList
        mentorId={id}
        reviews={reviews}
        onReviewAdded={loadData}
      />
    </div>
  );
}
