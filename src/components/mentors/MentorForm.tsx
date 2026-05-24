"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import type { MentorFormData } from "@/types/mentor";

interface MentorFormProps {
  onSubmit: (data: MentorFormData) => Promise<void>;
}

/** 멘토 프로필 생성 폼 */
export function MentorForm({ onSubmit }: MentorFormProps) {
  const [title, setTitle] = useState("");
  const [bio, setBio] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [hourlyRate, setHourlyRate] = useState("0");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!title.trim() || !bio.trim()) {
      setError("제목과 소개를 입력해 주세요.");
      return;
    }
    setLoading(true);
    try {
      const tags = tagsInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      await onSubmit({
        title: title.trim(),
        bio: bio.trim(),
        tags,
        hourlyRate: Number(hourlyRate) || 0,
      });
    } catch {
      setError("저장에 실패했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="한 줄 소개 (직함)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="예: 프론트엔드 시니어 개발자"
        required
      />
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-muted">상세 소개</label>
        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          rows={5}
          className="w-full px-3 py-2 rounded-xl bg-surface-elevated border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-accent/40"
          placeholder="멘토링 경력, 강점, 스타일을 적어 주세요."
          required
        />
      </div>
      <Input
        label="태그 (쉼표로 구분)"
        value={tagsInput}
        onChange={(e) => setTagsInput(e.target.value)}
        placeholder="React, 취업, 포트폴리오"
      />
      <Input
        label="시간당 요금 (원, 0 = 무료)"
        type="number"
        min={0}
        value={hourlyRate}
        onChange={(e) => setHourlyRate(e.target.value)}
      />
      {error && <p className="text-sm text-red-400">{error}</p>}
      <Button type="submit" className="w-full" isLoading={loading}>
        멘토 프로필 등록
      </Button>
    </form>
  );
}
