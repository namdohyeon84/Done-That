"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle, Search, User } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Avatar } from "@/components/ui/Avatar";
import { useAuth } from "@/components/providers/AuthProvider";
import { cn } from "@/lib/utils/cn";

const navItems = [
  { href: "/mentors", label: "멘토 찾기", icon: Search },
  { href: "/chats", label: "채팅", icon: MessageCircle },
  { href: "/profile", label: "프로필", icon: User },
];

/** 상단 네비게이션 — 데스크톱 */
export function Header() {
  const pathname = usePathname();
  const { firebaseUser, appUser, loading } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
          <span className="h-8 w-8 rounded-xl bg-accent flex items-center justify-center text-white text-sm">
            D
          </span>
          <span className="hidden sm:inline">Done That</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors",
                pathname.startsWith(href)
                  ? "text-foreground bg-surface-hover"
                  : "text-muted hover:text-foreground hover:bg-surface-hover",
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {!loading && (
            <>
              {firebaseUser ? (
                <Link href="/profile" className="flex items-center gap-2">
                  <Avatar
                    src={appUser?.photoURL}
                    name={appUser?.displayName ?? "U"}
                    size="sm"
                  />
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="text-sm font-medium text-accent hover:underline"
                >
                  로그인
                </Link>
              )}
            </>
          )}
        </div>
      </div>
    </header>
  );
}
