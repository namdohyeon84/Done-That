"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface MessageInputProps {
  onSend: (text: string) => Promise<void>;
}

/** 채팅 메시지 입력창 */
export function MessageInput({ onSend }: MessageInputProps) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    setLoading(true);
    try {
      await onSend(trimmed);
      setText("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border-t border-border p-3 flex gap-2 bg-background"
    >
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="메시지를 입력하세요..."
        className="flex-1 h-10 px-4 rounded-full bg-surface-elevated border border-border text-sm focus:outline-none focus:ring-2 focus:ring-accent/40"
      />
      <Button
        type="submit"
        size="md"
        className="rounded-full px-4"
        disabled={!text.trim()}
        isLoading={loading}
        aria-label="전송"
      >
        <Send className="h-4 w-4" />
      </Button>
    </form>
  );
}
