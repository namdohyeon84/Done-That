import Link from "next/link";

/** MVP 푸터 */
export function Footer() {
  return (
    <footer className="border-t border-border mt-12 py-8 text-center text-sm text-muted">
      <p className="font-medium text-foreground">Done That</p>
      <p className="mt-1">멘토와 멘티를 연결하는 1:1 멘토링 플랫폼</p>
      <div className="flex justify-center gap-4 mt-4">
        <Link href="/mentors" className="hover:text-foreground">
          멘토 찾기
        </Link>
        <Link href="/setup" className="hover:text-foreground">
          Firebase 설정
        </Link>
      </div>
      <p className="mt-4 text-xs">© {new Date().getFullYear()} Done That MVP</p>
    </footer>
  );
}
