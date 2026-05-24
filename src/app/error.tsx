"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

/** 전역 에러 UI */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4 text-center px-4">
      <h2 className="text-xl font-bold">문제가 발생했습니다</h2>
      <p className="text-muted text-sm max-w-md">{error.message}</p>
      <Button onClick={reset}>다시 시도</Button>
    </div>
  );
}
