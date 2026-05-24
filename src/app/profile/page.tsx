"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, UserPlus } from "lucide-react";
import { signOut } from "@/lib/firebase/auth";
import { uploadProfileImage } from "@/lib/firebase/storage";
import { updateUserPhoto } from "@/services/userService";
import { updateMentorPhoto } from "@/services/mentorService";
import { useAuth } from "@/components/providers/AuthProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { GoogleSignInButton } from "@/components/auth/GoogleSignInButton";

/** 내 프로필 + 이미지 업로드 */
export default function ProfilePage() {
  const router = useRouter();
  const { firebaseUser, appUser, loading, refreshAppUser } = useAuth();
  const { toast } = useToast();
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !firebaseUser) return;
    setUploading(true);
    try {
      const url = await uploadProfileImage(firebaseUser.uid, file);
      await updateUserPhoto(firebaseUser.uid, url);
      if (appUser?.mentorId) {
        await updateMentorPhoto(appUser.mentorId, url);
      }
      await refreshAppUser();
      toast("프로필 사진이 업데이트되었습니다.", "success");
    } catch (err) {
      console.error(err);
      toast("이미지 업로드에 실패했습니다.", "error");
    } finally {
      setUploading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
    router.refresh();
  };

  if (loading) {
    return <div className="h-64 rounded-2xl bg-surface-hover animate-pulse" />;
  }

  if (!firebaseUser || !appUser) {
    return (
      <div className="flex flex-col items-center py-12 space-y-6">
        <p className="text-muted">로그인이 필요합니다.</p>
        <GoogleSignInButton />
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto space-y-6">
      <h1 className="text-2xl font-bold">프로필</h1>
      <Card className="p-6 flex flex-col items-center gap-4">
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="relative group"
          disabled={uploading}
        >
          <Avatar src={appUser.photoURL} name={appUser.displayName} size="lg" />
          <span className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-xs transition-opacity">
            {uploading ? "업로드 중" : "변경"}
          </span>
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleImageChange}
        />
        <div className="text-center">
          <p className="font-semibold text-lg">{appUser.displayName}</p>
          <p className="text-sm text-muted">{appUser.email}</p>
          <p className="text-xs text-muted mt-1 capitalize">역할: {appUser.role}</p>
        </div>

        {!appUser.mentorId && (
          <Link href="/mentor/create" className="w-full">
            <Button variant="secondary" className="w-full gap-2">
              <UserPlus className="h-4 w-4" />
              멘토로 등록
            </Button>
          </Link>
        )}

        {appUser.mentorId && (
          <Link href={`/mentors/${appUser.mentorId}`} className="w-full">
            <Button variant="secondary" className="w-full">
              내 멘토 프로필
            </Button>
          </Link>
        )}

        <Button variant="ghost" className="w-full gap-2 text-muted" onClick={handleSignOut}>
          <LogOut className="h-4 w-4" />
          로그아웃
        </Button>
      </Card>
    </div>
  );
}
