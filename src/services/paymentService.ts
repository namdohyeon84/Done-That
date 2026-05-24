/**
 * 결제 서비스 (Phase 2 — Stripe/토스 등 연동 예정)
 *
 * 사용 방법:
 * 1. API Route (`src/app/api/payments/...`) 에서 PG Secret 처리
 * 2. 이 파일의 createPaymentIntent 를 서버 액션/API에서 호출
 * 3. Firestore `payments` 컬렉션에 상태 저장
 */
import type { PaymentIntent } from "@/types/payment";

/** 결제 의도 생성 — 현재는 스텁 */
export async function createPaymentIntentStub(
  _userId: string,
  _mentorId: string,
  amount: number,
): Promise<PaymentIntent> {
  return {
    id: `pi_stub_${Date.now()}`,
    userId: _userId,
    mentorId: _mentorId,
    amount,
    currency: "KRW",
    status: "pending",
    createdAt: new Date(),
  };
}
