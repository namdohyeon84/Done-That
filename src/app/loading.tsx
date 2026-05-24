/** 전역 로딩 UI */
export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[40vh]">
      <div className="h-10 w-10 rounded-full border-2 border-accent border-t-transparent animate-spin" />
    </div>
  );
}
