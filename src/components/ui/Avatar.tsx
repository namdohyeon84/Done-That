"use client";

import Image from "next/image";
import { cn } from "@/lib/utils/cn";

interface AvatarProps {
  src?: string | null;
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-lg",
};

/** 프로필 아바타 — 이미지 없으면 이니셜 표시 */
export function Avatar({ src, name, size = "md", className }: AvatarProps) {
  const initial = name.charAt(0).toUpperCase();
  const dim = size === "sm" ? 32 : size === "md" ? 40 : 56;

  if (src) {
    return (
      <Image
        src={src}
        alt={name}
        width={dim}
        height={dim}
        className={cn("rounded-full object-cover ring-2 ring-border", sizeMap[size], className)}
      />
    );
  }

  return (
    <div
      className={cn(
        "rounded-full bg-accent/20 text-accent font-semibold flex items-center justify-center ring-2 ring-border",
        sizeMap[size],
        className,
      )}
      aria-hidden
    >
      {initial}
    </div>
  );
}
