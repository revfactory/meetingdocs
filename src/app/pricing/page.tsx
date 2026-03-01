"use client";

import { useState } from "react";
import {
  FileText,
  CheckCircle2,
  ArrowLeft,
  Loader2,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import Link from "next/link";

const PLANS = [
  {
    key: "free",
    name: "무료",
    price: "0원",
    period: "영원히",
    description: "MeetingDocs AI를 체험해보세요",
    features: [
      "월 3회 변환",
      "기본 문서 유형 (프로젝트 회의록, 자유 양식)",
      "결과 복사",
      "마크다운 다운로드",
    ],
    cta: "무료로 시작",
    icon: <Sparkles className="w-6 h-6" />,
    popular: false,
    color: "slate",
  },
  {
    key: "pro",
    name: "프로",
    price: "29,000원",
    period: "월",
    description: "전문가를 위한 무제한 변환",
    features: [
      "무제한 변환",
      "모든 문서 유형 5종",
      "PDF/DOCX 다운로드",
      "변환 이력 관리",
      "우선 처리 (빠른 변환)",
      "이메일 지원",
    ],
    cta: "프로 시작하기",
    icon: <Zap className="w-6 h-6" />,
    popular: true,
    color: "blue",
    stripePriceId: process.env.NEXT_PUBLIC_STRIPE_PRO_PRICE_ID,
  },
  {
    key: "team",
    name: "팀",
    price: "19,000원",
    period: "인/월",
    description: "5인 이상 팀을 위한 플랜",
    features: [
      "프로 전체 기능 포함",
      "팀 공유 폴더",
      "커스텀 양식 제작",
      "팀 관리 기능 (멤버 초대/관리)",
      "팀 사용량 대시보드",
      "전담 지원",
    ],
    cta: "팀 시작하기",
    icon: <Users className="w-6 h-6" />,
    popular: false,
    color: "purple",
    stripePriceId: process.env.NEXT_PUBLIC_STRIPE_TEAM_PRICE_ID,
  },
];

export default function PricingPage() {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  async function handleCheckout(plan: (typeof PLANS)[number]) {
    if (plan.key === "free") {
      window.location.href = "/";
      return;
    }

    if (!plan.stripePriceId) {
      alert(
        "Stripe 가격 ID가 설정되지 않았습니다. 환경변수를 확인해주세요."
      );
      return;
    }

    setLoadingPlan(plan.key);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId: plan.stripePriceId }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || "결제 세션 생성에 실패했습니다.");
      }
    } catch {
      alert("결제 처리 중 오류가 발생했습니다.");
    } finally {
      setLoadingPlan(null);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-slate-950/80 backdrop-blur-sm border-b border-slate-800 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <FileText className="w-6 h-6 text-blue-400" />
            <span className="text-xl font-bold">MeetingDocs AI</span>
          </Link>
          <Link
            href="/"
            className="text-sm text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            홈으로
          </Link>
        </div>
      </nav>

      {/* Header */}
      <section className="pt-32 pb-12 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          심플한{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            가격
          </span>
        </h1>
        <p className="text-lg text-slate-400 max-w-xl mx-auto">
          필요한 만큼만 사용하세요. 언제든 업그레이드하거나 취소할 수 있습니다.
        </p>
      </section>

      {/* Pricing Cards */}
      <section className="pb-20 px-4">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 lg:gap-8">
          {PLANS.map((plan) => (
            <div
              key={plan.key}
              className={`relative rounded-2xl p-8 transition-all ${
                plan.popular
                  ? "bg-slate-800/80 border-2 border-blue-500 shadow-lg shadow-blue-500/10 scale-[1.02]"
                  : "bg-slate-800/50 border border-slate-700/50"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-semibold px-4 py-1 rounded-full">
                  추천
                </div>
              )}

              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                  plan.popular
                    ? "bg-blue-500/10 text-blue-400"
                    : plan.key === "team"
                    ? "bg-purple-500/10 text-purple-400"
                    : "bg-slate-700/50 text-slate-400"
                }`}
              >
                {plan.icon}
              </div>

              <h3
                className={`text-lg font-semibold ${
                  plan.popular
                    ? "text-blue-400"
                    : plan.key === "team"
                    ? "text-purple-400"
                    : "text-slate-400"
                }`}
              >
                {plan.name}
              </h3>

              <p className="text-sm text-slate-500 mt-1">{plan.description}</p>

              <div className="mt-4 mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-slate-500"> /{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleCheckout(plan)}
                disabled={loadingPlan === plan.key}
                className={`block w-full text-center py-3 rounded-xl font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                  plan.popular
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-lg shadow-blue-600/20"
                    : "border-2 border-slate-600 hover:bg-slate-700 text-white"
                }`}
              >
                {loadingPlan === plan.key ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    처리 중...
                  </span>
                ) : (
                  plan.cta
                )}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-20 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">
            결제 관련 자주 묻는 질문
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "결제 수단은 무엇인가요?",
                a: "Visa, Mastercard, American Express 등 주요 신용/체크카드로 결제 가능합니다. Stripe을 통해 안전하게 처리됩니다.",
              },
              {
                q: "언제든 취소할 수 있나요?",
                a: "네, 언제든지 구독을 취소할 수 있습니다. 취소 시 현재 결제 기간이 끝날 때까지 서비스를 이용할 수 있습니다.",
              },
              {
                q: "팀 플랜의 최소 인원은?",
                a: "팀 플랜은 5인 이상부터 이용 가능합니다. 멤버 수에 따라 유연하게 조정할 수 있습니다.",
              },
              {
                q: "환불 정책은 어떻게 되나요?",
                a: "결제 후 7일 이내에 요청하시면 전액 환불해드립니다. 고객지원으로 연락해주세요.",
              },
            ].map((faq, i) => (
              <details
                key={i}
                className="bg-slate-800/50 border border-slate-700/50 rounded-xl group"
              >
                <summary className="flex items-center justify-between p-5 cursor-pointer font-medium">
                  {faq.q}
                  <span className="text-slate-400 group-open:rotate-180 transition-transform">
                    &#9662;
                  </span>
                </summary>
                <p className="px-5 pb-5 text-slate-400 text-sm">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-800 text-slate-400">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-sm">
            &copy; 2026 MeetingDocs AI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
