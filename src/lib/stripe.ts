import Stripe from "stripe";

export function getStripe() {
  return new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: "2026-02-25.clover" as Stripe.LatestApiVersion,
    typescript: true,
  });
}

export const PLANS = {
  free: {
    name: "무료",
    price: 0,
    priceLabel: "0원",
    period: "영원히",
    features: [
      "월 3회 변환",
      "기본 양식 2개",
      "결과 복사",
    ],
    cta: "무료로 시작",
    popular: false,
  },
  pro: {
    name: "프로",
    price: 29000,
    priceLabel: "29,000원",
    period: "월",
    features: [
      "무제한 변환",
      "전체 양식 5종",
      "PDF/DOCX 다운로드",
      "변환 이력 관리",
      "우선 처리",
    ],
    cta: "프로 시작하기",
    popular: true,
    stripePriceId: process.env.STRIPE_PRO_PRICE_ID,
  },
  team: {
    name: "팀",
    price: 19000,
    priceLabel: "19,000원",
    period: "인/월",
    features: [
      "프로 전체 기능",
      "팀 공유 폴더",
      "커스텀 양식 제작",
      "5인 이상",
      "팀 관리 기능",
    ],
    cta: "팀 시작하기",
    popular: false,
    stripePriceId: process.env.STRIPE_TEAM_PRICE_ID,
  },
} as const;

export type PlanKey = keyof typeof PLANS;
