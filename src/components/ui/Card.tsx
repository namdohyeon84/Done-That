import { cn } from "@/lib/utils/cn";
import type { HTMLAttributes } from "react";

/** 디스코드/인스타 느낌의 카드 컨테이너 */
export function Card({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-surface-elevated/80 backdrop-blur-sm",
        "shadow-sm shadow-black/5 dark:shadow-black/20",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
