import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-muted">페이지를 찾을 수 없습니다.</p>
      <Link href="/">
        <Button>홈으로</Button>
      </Link>
    </div>
  );
}
