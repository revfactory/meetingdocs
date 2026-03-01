"use client";

import { FileText, XCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function CheckoutCancelPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <XCircle className="w-10 h-10 text-red-400" />
          </div>
          <h1 className="text-3xl font-bold mb-3">결제가 취소되었습니다</h1>
          <p className="text-slate-400">
            결제가 완료되지 않았습니다.
            <br />
            무료 플랜으로 계속 이용하실 수 있습니다.
          </p>
        </div>

        <div className="space-y-3">
          <Link
            href="/pricing"
            className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-blue-600/20"
          >
            <ArrowLeft className="w-4 h-4" />
            가격 페이지로 돌아가기
          </Link>
          <Link
            href="/"
            className="flex items-center justify-center gap-2 w-full border border-slate-700 text-slate-300 hover:bg-slate-800 font-medium py-3 rounded-xl transition-colors text-sm"
          >
            무료로 계속 사용하기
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
