"use client";

import Link from "next/link";
import { Star } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import type { MentorProfile } from "@/types/mentor";

/** 멘토 목록용 카드 */
export function MentorCard({ mentor }: { mentor: MentorProfile }) {
  return (
    <Link href={`/mentors/${mentor.id}`}>
      <Card className="p-4 hover:border-accent/40 transition-colors h-full flex flex-col gap-3">
        <div className="flex items-start gap-3">
          <Avatar src={mentor.photoURL} name={mentor.displayName} size="lg" />
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold truncate">{mentor.displayName}</h3>
            <p className="text-sm text-muted truncate">{mentor.title}</p>
            <div className="flex items-center gap-1 mt-1 text-sm">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              <span>{mentor.rating.toFixed(1)}</span>
              <span className="text-muted">({mentor.reviewCount})</span>
            </div>
          </div>
        </div>
        <p className="text-sm text-muted line-clamp-2 flex-1">{mentor.bio}</p>
        <div className="flex flex-wrap gap-1.5">
          {mentor.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="accent">
              {tag}
            </Badge>
          ))}
        </div>
        {mentor.hourlyRate > 0 && (
          <p className="text-xs text-muted">
            ₩{mentor.hourlyRate.toLocaleString()} / 시간
          </p>
        )}
      </Card>
    </Link>
  );
}
