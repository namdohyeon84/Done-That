"use client";

import { use, useEffect, useState } from "react";
import { RequireAuth } from "@/components/auth/RequireAuth";
import { getChatRoom } from "@/services/chatService";
import { ChatRoom } from "@/components/chat/ChatRoom";
import { useAuth } from "@/components/providers/AuthProvider";

/** 실시간 채팅 페이지 */
function ChatContent({ roomId }: { roomId: string }) {
  const { firebaseUser, appUser, loading: authLoading } = useAuth();
  const [title, setTitle] = useState("채팅");

  useEffect(() => {
    if (authLoading || !firebaseUser) return;
    getChatRoom(roomId).then((room) => {
      if (!room) return;
      const other =
        firebaseUser.uid === room.menteeId ? room.mentorName : room.menteeName;
      setTitle(other);
    });
  }, [roomId, firebaseUser, authLoading]);

  if (authLoading || !firebaseUser || !appUser) {
    return <div className="h-full rounded-2xl bg-surface-hover animate-pulse" />;
  }

  return (
    <div className="space-y-2">
      <h1 className="text-lg font-semibold px-1">{title}</h1>
      <ChatRoom
        roomId={roomId}
        currentUserId={firebaseUser.uid}
        currentUserName={appUser.displayName}
      />
    </div>
  );
}

export default function ChatPage({
  params,
}: {
  params: Promise<{ roomId: string }>;
}) {
  const { roomId } = use(params);
  return (
    <RequireAuth>
      <ChatContent roomId={roomId} />
    </RequireAuth>
  );
}
