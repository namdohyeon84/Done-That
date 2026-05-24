"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RequireAuth } from "@/components/auth/RequireAuth";
import { getChatRoomsForUser } from "@/services/chatService";
import type { ChatRoom } from "@/types/chat";
import { Card } from "@/components/ui/Card";
import { useAuth } from "@/components/providers/AuthProvider";

/** 내 채팅방 목록 */
function ChatsContent() {
  const { firebaseUser, loading: authLoading } = useAuth();
  const [rooms, setRooms] = useState<ChatRoom[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading || !firebaseUser) return;
    getChatRoomsForUser(firebaseUser.uid)
      .then(setRooms)
      .finally(() => setLoading(false));
  }, [firebaseUser, authLoading]);

  if (loading) {
    return <div className="h-32 rounded-2xl bg-surface-hover animate-pulse" />;
  }

  return (
    <div className="space-y-4 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold">채팅</h1>
      <ul className="space-y-2">
        {rooms.map((room) => {
          const otherName =
            firebaseUser?.uid === room.menteeId
              ? room.mentorName
              : room.menteeName;
          return (
            <li key={room.id}>
              <Link href={`/chat/${room.id}`}>
                <Card className="p-4 hover:border-accent/40 transition-colors">
                  <p className="font-medium">{otherName}</p>
                  <p className="text-sm text-muted truncate">
                    {room.lastMessage || "대화를 시작해 보세요"}
                  </p>
                </Card>
              </Link>
            </li>
          );
        })}
      </ul>
      {rooms.length === 0 && (
        <p className="text-center text-muted py-12">
          아직 채팅방이 없습니다. 멘토 상세에서 문의를 시작하세요.
        </p>
      )}
    </div>
  );
}

export default function ChatsPage() {
  return (
    <RequireAuth>
      <ChatsContent />
    </RequireAuth>
  );
}
