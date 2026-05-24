import { cn } from "@/lib/utils/cn";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent";
  className?: string;
}

/** 태그/상태 뱃지 */
export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
        variant === "accent"
          ? "bg-accent/15 text-accent"
          : "bg-surface-hover text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
