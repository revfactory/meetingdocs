"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { FileText, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-400" />
          </div>
          <h1 className="text-3xl font-bold mb-3">결제 완료!</h1>
          <p className="text-slate-400">
            MeetingDocs AI 프로 플랜이 활성화되었습니다.
            <br />
            이제 무제한으로 문서를 변환할 수 있습니다.
          </p>
        </div>

        {sessionId && (
          <p className="text-xs text-slate-600 mb-8">
            세션 ID: {sessionId.slice(0, 20)}...
          </p>
        )}

        <div className="space-y-3">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-blue-600/20"
          >
            문서 변환 시작하기 <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/pricing"
            className="flex items-center justify-center gap-2 w-full border border-slate-700 text-slate-300 hover:bg-slate-800 font-medium py-3 rounded-xl transition-colors text-sm"
          >
            구독 관리
          </Link>
        </div>

        <div className="mt-12 flex items-center justify-center gap-2 text-slate-600">
          <FileText className="w-4 h-4" />
          <span className="text-sm font-medium">MeetingDocs AI</span>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
          <p className="text-slate-400">로딩 중...</p>
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
