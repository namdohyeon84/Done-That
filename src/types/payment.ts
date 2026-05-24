/**
 * 추후 유료 결제 연동을 위한 타입 (Stripe/토스 등)
 * 현재는 구조만 정의 — 실제 결제 로직은 Phase 2에서 구현
 */
export type PaymentStatus =
  | "pending"
  | "completed"
  | "failed"
  | "refunded";

export interface PaymentIntent {
  id: string;
  userId: string;
  mentorId: string;
  amount: number;
  currency: "KRW";
  status: PaymentStatus;
  /** 외부 PG사 결제 ID */
  providerPaymentId?: string;
  createdAt: Date;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  priceMonthly: number;
  features: string[];
}
