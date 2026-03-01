"use client";

import { useState } from "react";
import {
  FileText,
  Shield,
  Zap,
  Clock,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import Link from "next/link";
import TransformApp from "@/components/TransformApp";

export default function Home() {
  const [showApp, setShowApp] = useState(false);

  if (showApp) {
    return <TransformApp />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-slate-950/80 backdrop-blur-sm border-b border-slate-800 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-6 h-6 text-blue-400" />
            <span className="text-xl font-bold">MeetingDocs AI</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#features" className="text-sm text-slate-400 hover:text-white hidden sm:block">
              기능
            </a>
            <Link href="/pricing" className="text-sm text-slate-400 hover:text-white hidden sm:block">
              가격
            </Link>
            <button
              onClick={() => setShowApp(true)}
              className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              무료로 시작
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-8">
            <span className="text-blue-400 text-sm font-medium">
              지금 런칭 - 무료로 3번 체험하세요
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
            회의는 끝났는데,
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
              문서 작성은 시작도 못했나요?
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mt-6 max-w-2xl mx-auto">
            회의록을 붙여넣으면{" "}
            <strong className="text-white">30초 만에</strong> ISO 감사보고서,
            이사회 의사록, ISMS 증적자료가 완성됩니다.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setShowApp(true)}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all hover:shadow-lg hover:shadow-blue-500/25 flex items-center justify-center gap-2"
            >
              무료로 3번 변환해보기 <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          <p className="text-sm text-slate-500 mt-4">
            카드 불필요 - 회원가입 없이 즉시 시작
          </p>
        </div>
      </section>

      {/* Social Proof Numbers */}
      <section className="py-16 border-y border-slate-800">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-3 gap-4 sm:gap-8 text-center">
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold">30초</div>
              <div className="text-slate-400 mt-1 text-xs sm:text-sm">평균 변환 시간</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold">5가지</div>
              <div className="text-slate-400 mt-1 text-xs sm:text-sm">
                컴플라이언스 양식
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold">90%</div>
              <div className="text-slate-400 mt-1 text-xs sm:text-sm">
                문서 작성 시간 절감
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            기존 방식 vs MeetingDocs AI
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-red-950/30 border border-red-900/30 p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-red-400 mb-6">
                기존 방식
              </h3>
              <ul className="space-y-4 text-red-200/80">
                <li className="flex items-start gap-3">
                  <span className="text-red-500 mt-0.5">✗</span>
                  <span>회의 끝나고 30분~1시간 문서 작성</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 mt-0.5">✗</span>
                  <span>ISO/ISMS 양식 찾아서 수동으로 맞추기</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 mt-0.5">✗</span>
                  <span>감사 때마다 증적자료 만드느라 야근</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 mt-0.5">✗</span>
                  <span>양식 오류로 컴플라이언스 지적 받기</span>
                </li>
              </ul>
            </div>
            <div className="bg-green-950/30 border border-green-900/30 p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-green-400 mb-6">
                MeetingDocs AI
              </h3>
              <ul className="space-y-4 text-green-200/80">
                <li className="flex items-start gap-3">
                  <span className="text-green-500 mt-0.5">✓</span>
                  <span>회의록 붙여넣기만 하면 30초 완성</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 mt-0.5">✓</span>
                  <span>ISO, ISMS, 이사회 양식 자동 적용</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 mt-0.5">✓</span>
                  <span>감사 증적자료 원클릭 생성</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 mt-0.5">✓</span>
                  <span>규격에 맞는 완벽한 문서 품질</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            핵심 기능
          </h2>
          <p className="text-slate-400 text-center mb-16 max-w-xl mx-auto">
            Otter, Fireflies, 클로바노트에서 끝나는 곳에서 시작합니다
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700/50">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-2xl mb-6">
                <Zap className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">30초 즉시 변환</h3>
              <p className="text-slate-400">
                회의록 텍스트를 붙여넣기만 하면 AI가 규격 문서를 즉시
                생성합니다. 대기 시간 제로.
              </p>
            </div>
            <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700/50">
              <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center text-2xl mb-6">
                <Shield className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">5가지 컴플라이언스 양식</h3>
              <p className="text-slate-400">
                ISO 감사, ISMS 증적, 이사회 의사록, 프로젝트 회의록, 자유
                양식까지 완벽 지원.
              </p>
            </div>
            <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700/50">
              <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center text-2xl mb-6">
                <Clock className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">기존 도구와 호환</h3>
              <p className="text-slate-400">
                Otter, Fireflies, 클로바노트, 네이버 MYBOX 등에서 복사한
                회의록을 그대로 사용 가능.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            3단계로 간단하게
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center text-2xl font-bold text-blue-400 mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-bold mb-3">회의록 붙여넣기</h3>
              <p className="text-slate-400">
                회의록 텍스트를 복사해서 붙여넣기만 하세요. 어떤 형식이든
                괜찮습니다.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500/10 rounded-full flex items-center justify-center text-2xl font-bold text-purple-400 mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-bold mb-3">양식 선택</h3>
              <p className="text-slate-400">
                ISO, ISMS, 이사회, 프로젝트 등 원하는 문서 양식을 클릭하세요.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center text-2xl font-bold text-green-400 mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-bold mb-3">완성 문서 다운로드</h3>
              <p className="text-slate-400">
                30초 후 완성된 문서를 복사하거나 마크다운 파일로 다운로드하세요.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            심플한 가격
          </h2>
          <p className="text-slate-400 text-center mb-16">
            필요한 만큼만 사용하세요
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Free */}
            <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700/50">
              <h3 className="text-lg font-semibold text-slate-400">무료</h3>
              <div className="mt-4 mb-6">
                <span className="text-4xl font-bold">0원</span>
                <span className="text-slate-500"> /영원히</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> 월 3회
                  변환
                </li>
                <li className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> 기본
                  양식 2개
                </li>
                <li className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> 결과
                  복사
                </li>
              </ul>
              <button
                onClick={() => setShowApp(true)}
                className="block w-full text-center py-3 rounded-xl border-2 border-slate-600 font-semibold hover:bg-slate-700 transition-colors"
              >
                무료로 시작
              </button>
            </div>
            {/* Pro */}
            <div className="bg-slate-800/50 p-8 rounded-2xl border-2 border-blue-500 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-500 text-white text-sm font-semibold px-4 py-1 rounded-full">
                추천
              </div>
              <h3 className="text-lg font-semibold text-blue-400">프로</h3>
              <div className="mt-4 mb-6">
                <span className="text-4xl font-bold">29,000원</span>
                <span className="text-slate-500"> /월</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />{" "}
                  무제한 변환
                </li>
                <li className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />{" "}
                  전체 양식 5종
                </li>
                <li className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />{" "}
                  PDF/DOCX 다운로드
                </li>
                <li className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />{" "}
                  변환 이력 관리
                </li>
              </ul>
              <Link href="/pricing" className="block w-full text-center py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-colors">
                프로 시작하기
              </Link>
            </div>
            {/* Team */}
            <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700/50">
              <h3 className="text-lg font-semibold text-slate-400">팀</h3>
              <div className="mt-4 mb-6">
                <span className="text-4xl font-bold">19,000원</span>
                <span className="text-slate-500"> /인/월</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />{" "}
                  프로 전체 기능
                </li>
                <li className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />{" "}
                  팀 공유 폴더
                </li>
                <li className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />{" "}
                  커스텀 양식 제작
                </li>
                <li className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />{" "}
                  5인 이상
                </li>
              </ul>
              <Link href="/pricing" className="block w-full text-center py-3 rounded-xl border-2 border-slate-600 font-semibold hover:bg-slate-700 transition-colors">
                팀 시작하기
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            자주 묻는 질문
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "어떤 회의록이든 가능한가요?",
                a: "네, 어떤 형식의 회의록이든 가능합니다. Otter, Fireflies, 클로바노트에서 복사한 텍스트, 직접 작성한 메모, 심지어 불완전한 회의 노트도 AI가 구조화합니다.",
              },
              {
                q: "ISO 감사에 실제로 사용할 수 있나요?",
                a: "네, ISO 9001/27001 감사 요구사항에 맞는 구조로 문서를 생성합니다. 다만 최종 검토는 담당자가 확인하시는 것을 권장합니다.",
              },
              {
                q: "데이터는 안전한가요?",
                a: "회의록 데이터는 변환 처리 후 서버에 저장하지 않습니다. 프로 플랜의 이력 관리 기능 사용 시에만 암호화하여 저장됩니다.",
              },
              {
                q: "무료 플랜에 제한이 있나요?",
                a: "무료 플랜은 월 3회 변환, 기본 양식 2종(프로젝트 회의록, 자유 양식)을 제공합니다. 카드 등록 없이 영원히 무료입니다.",
              },
            ].map((faq, i) => (
              <details
                key={i}
                className="bg-slate-800/50 border border-slate-700/50 rounded-xl group"
              >
                <summary className="flex items-center justify-between p-6 cursor-pointer text-lg font-medium">
                  {faq.q}
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform" />
                </summary>
                <p className="px-6 pb-6 text-slate-400">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-900/50 to-purple-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            지금 바로 시작하세요
          </h2>
          <p className="text-xl text-slate-300 mb-10">
            회의록 붙여넣기 한 번이면 됩니다. 30초 후 결과를 확인하세요.
          </p>
          <button
            onClick={() => setShowApp(true)}
            className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold px-10 py-4 rounded-xl text-lg hover:shadow-lg hover:shadow-blue-500/25 transition-all"
          >
            무료로 3번 변환해보기 →
          </button>
          <p className="text-sm text-slate-500 mt-6">
            카드 불필요 - 회원가입 없이 즉시 시작
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-950 border-t border-slate-800 text-slate-400">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <FileText className="w-5 h-5 text-blue-400" />
            <span className="text-lg font-bold text-white">
              MeetingDocs AI
            </span>
          </div>
          <p className="text-sm">
            &copy; 2026 MeetingDocs AI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
