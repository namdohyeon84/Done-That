"use client";

import { useEffect, useState, useMemo } from "react";
import { MentorSearch } from "@/components/mentors/MentorSearch";
import { MentorCard } from "@/components/mentors/MentorCard";
import { searchMentors, filterMentorsByKeyword } from "@/services/mentorService";
import type { MentorProfile } from "@/types/mentor";

/** 멘토 검색·목록 페이지 */
export default function MentorsPage() {
  const [mentors, setMentors] = useState<MentorProfile[]>([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    searchMentors()
      .then(setMentors)
      .catch(() => setError("멘토 목록을 불러오지 못했습니다."))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(
    () => filterMentorsByKeyword(mentors, keyword),
    [mentors, keyword],
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">멘토 찾기</h1>
        <p className="text-muted text-sm mt-1">
          분야와 키워드로 원하는 멘토를 검색하세요.
        </p>
      </div>

      <MentorSearch value={keyword} onChange={setKeyword} />

      {loading && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-48 rounded-2xl bg-surface-hover animate-pulse"
            />
          ))}
        </div>
      )}

      {error && <p className="text-red-400 text-sm">{error}</p>}

      {!loading && !error && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((mentor) => (
            <MentorCard key={mentor.id} mentor={mentor} />
          ))}
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <p className="text-center text-muted py-12">검색 결과가 없습니다.</p>
      )}
    </div>
  );
}
