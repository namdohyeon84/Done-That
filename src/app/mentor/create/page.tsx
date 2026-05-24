"use client";

import { useRouter } from "next/navigation";
import { MentorForm } from "@/components/mentors/MentorForm";
import { Card } from "@/components/ui/Card";
import { RequireAuth } from "@/components/auth/RequireAuth";
import { useAuth } from "@/components/providers/AuthProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { createMentorProfile } from "@/services/mentorService";

/** 멘토 프로필 생성 페이지 */
function CreateMentorContent() {
  const router = useRouter();
  const { firebaseUser, appUser, refreshAppUser } = useAuth();
  const { toast } = useToast();

  if (!firebaseUser || !appUser) return null;

  if (appUser.mentorId) {
    return (
      <Card className="p-6 text-center space-y-4">
        <p>이미 멘토 프로필이 등록되어 있습니다.</p>
        <button
          type="button"
          className="text-accent underline"
          onClick={() => router.push(`/mentors/${appUser.mentorId}`)}
        >
          내 프로필 보기
        </button>
      </Card>
    );
  }

  const handleSubmit = async (
    data: import("@/types/mentor").MentorFormData,
  ) => {
    try {
      const mentorId = await createMentorProfile(
        firebaseUser.uid,
        appUser.displayName,
        appUser.photoURL,
        data,
      );
      await refreshAppUser();
      toast("멘토 프로필이 등록되었습니다!", "success");
      router.push(`/mentors/${mentorId}`);
    } catch (e) {
      console.error(e);
      toast("등록에 실패했습니다. Firestore 규칙을 확인하세요.", "error");
    }
  };

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">멘토 등록</h1>
        <p className="text-muted text-sm mt-1">
          프로필을 작성하고 멘티를 만나 보세요.
        </p>
      </div>
      <Card className="p-6">
        <MentorForm onSubmit={handleSubmit} />
      </Card>
    </div>
  );
}

export default function CreateMentorPage() {
  return (
    <RequireAuth>
      <CreateMentorContent />
    </RequireAuth>
  );
}
