"use client";

import { cn } from "@/lib/utils/cn";
import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

/** 라벨 + 에러 메시지 지원 입력 필드 */
export function Input({ label, error, className, id, ...props }: InputProps) {
  const inputId = id ?? label?.replace(/\s/g, "-").toLowerCase();
  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-muted">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={cn(
          "w-full h-10 px-3 rounded-xl bg-surface-elevated border border-border",
          "text-foreground placeholder:text-muted/60",
          "focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent",
          error && "border-red-400 focus:ring-red-400/40",
          className,
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}
