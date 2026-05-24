"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/Input";

interface MentorSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

/** 멘토 검색 입력 */
export function MentorSearch({
  value,
  onChange,
  placeholder = "이름, 분야, 키워드로 검색",
}: MentorSearchProps) {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted pointer-events-none" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="pl-10"
      />
    </div>
  );
}
