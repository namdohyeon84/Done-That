import { GoogleSignInButton } from "@/components/auth/GoogleSignInButton";
import { Card } from "@/components/ui/Card";

/** Google 로그인 페이지 */
export default function LoginPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <Card className="p-8 w-full max-w-md text-center space-y-6">
        <div>
          <h1 className="text-2xl font-bold">로그인</h1>
          <p className="text-muted text-sm mt-2">
            Google 계정으로 간편하게 시작하세요.
          </p>
        </div>
        <GoogleSignInButton redirectTo="/profile" />
      </Card>
    </div>
  );
}
