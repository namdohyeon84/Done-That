"use client";

import { useEffect, useRef, useState } from "react";
import { subscribeMessages, sendMessage } from "@/services/chatService";
import type { ChatMessage } from "@/types/chat";
import { Avatar } from "@/components/ui/Avatar";
import { MessageInput } from "./MessageInput";
import { cn } from "@/lib/utils/cn";

interface ChatRoomProps {
  roomId: string;
  currentUserId: string;
  currentUserName: string;
}

/** 실시간 채팅 UI */
export function ChatRoom({
  roomId,
  currentUserId,
  currentUserName,
}: ChatRoomProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsub = subscribeMessages(roomId, setMessages);
    return () => unsub();
  }, [roomId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (text: string) => {
    await sendMessage({
      roomId,
      senderId: currentUserId,
      senderName: currentUserName,
      text,
    });
  };

  return (
    <div className="flex flex-col h-[calc(100dvh-8rem)] md:h-[calc(100dvh-6rem)]">
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map((msg) => {
          const isMine = msg.senderId === currentUserId;
          return (
            <div
              key={msg.id}
              className={cn(
                "flex gap-2 max-w-[85%]",
                isMine ? "ml-auto flex-row-reverse" : "",
              )}
            >
              {!isMine && (
                <Avatar src={null} name={msg.senderName} size="sm" />
              )}
              <div
                className={cn(
                  "rounded-2xl px-4 py-2 text-sm",
                  isMine
                    ? "bg-accent text-white rounded-br-md"
                    : "bg-surface-elevated border border-border rounded-bl-md",
                )}
              >
                {!isMine && (
                  <p className="text-xs text-muted mb-0.5">{msg.senderName}</p>
                )}
                <p>{msg.text}</p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>
      <MessageInput onSend={handleSend} />
    </div>
  );
}
