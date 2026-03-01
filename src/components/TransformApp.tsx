"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { DOCUMENT_TYPES, type DocumentType } from "@/lib/prompts";
import { EXAMPLE_MEETING_NOTES, DEMO_RESULTS } from "@/lib/demoData";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  FileText,
  Copy,
  Download,
  Loader2,
  Sparkles,
  RotateCcw,
  Check,
  BookOpen,
  Eye,
  Code,
} from "lucide-react";

export default function TransformApp() {
  const [meetingNotes, setMeetingNotes] = useState("");
  const [documentType, setDocumentType] = useState<DocumentType>("project");
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [usageCount, setUsageCount] = useState(0);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [showRawMarkdown, setShowRawMarkdown] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const demoIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const MAX_FREE = 3;

  // Cleanup demo interval on unmount
  useEffect(() => {
    return () => {
      if (demoIntervalRef.current) {
        clearInterval(demoIntervalRef.current);
      }
    };
  }, []);

  // Auto-scroll result div when content updates
  useEffect(() => {
    if (resultRef.current && isLoading) {
      resultRef.current.scrollTop = resultRef.current.scrollHeight;
    }
  }, [result, isLoading]);

  const simulateDemoStreaming = useCallback(
    (text: string) => {
      setIsLoading(true);
      setResult("");
      setIsDemoMode(true);

      let index = 0;
      const chunkSize = 3; // characters per tick

      demoIntervalRef.current = setInterval(() => {
        index += chunkSize;
        if (index >= text.length) {
          setResult(text);
          setIsLoading(false);
          if (demoIntervalRef.current) {
            clearInterval(demoIntervalRef.current);
            demoIntervalRef.current = null;
          }
        } else {
          setResult(text.slice(0, index));
        }
      }, 12);
    },
    []
  );

  async function handleTransform() {
    if (!meetingNotes.trim()) return;

    // Demo mode: simulate streaming with pre-generated results
    if (isDemoMode) {
      const demoResult = DEMO_RESULTS[documentType];
      simulateDemoStreaming(demoResult);
      return;
    }

    if (usageCount >= MAX_FREE) {
      alert(
        "무료 사용 횟수(3회)를 모두 사용했습니다. 프로 플랜으로 업그레이드하세요!"
      );
      return;
    }

    setIsLoading(true);
    setResult("");

    try {
      const response = await fetch("/api/transform", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ meetingNotes, documentType }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "변환 실패");
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let fullText = "";

      while (reader) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n").filter((l) => l.startsWith("data: "));

        for (const line of lines) {
          const data = line.replace("data: ", "");
          if (data === "[DONE]") break;
          try {
            const parsed = JSON.parse(data);
            fullText += parsed.text;
            setResult(fullText);
          } catch {
            // skip
          }
        }
      }

      setUsageCount((c) => c + 1);
    } catch (error) {
      setResult(
        `오류: ${error instanceof Error ? error.message : "알 수 없는 오류"}`
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleCopy() {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleDownload() {
    const blob = new Blob([result], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `meetingdocs-${documentType}-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleReset() {
    if (demoIntervalRef.current) {
      clearInterval(demoIntervalRef.current);
      demoIntervalRef.current = null;
    }
    setMeetingNotes("");
    setResult("");
    setIsLoading(false);
  }

  function handleLoadExample() {
    const example = EXAMPLE_MEETING_NOTES[documentType];
    setMeetingNotes(example);
    setIsDemoMode(true);
  }

  function handleDemoTransform() {
    if (!meetingNotes.trim()) return;
    setIsDemoMode(true);
    const demoResult = DEMO_RESULTS[documentType];
    simulateDemoStreaming(demoResult);
  }

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-3 sm:py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" />
            <span className="text-lg sm:text-xl font-bold text-white">
              MeetingDocs AI
            </span>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            {isDemoMode && (
              <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-1 rounded-md font-medium">
                데모 모드
              </span>
            )}
            <span className="text-xs sm:text-sm text-slate-400">
              무료 {MAX_FREE - usageCount}회 남음
            </span>
            <a
              href="#pricing"
              className="bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-medium px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg transition-colors"
            >
              프로 업그레이드
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-8">
        {/* Document Type Selector */}
        <div className="mb-4 sm:mb-6">
          <h2 className="text-sm font-medium text-slate-400 mb-2 sm:mb-3">
            문서 유형 선택
          </h2>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {Object.entries(DOCUMENT_TYPES).map(([key, config]) => (
              <button
                key={key}
                onClick={() => setDocumentType(key as DocumentType)}
                className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  documentType === key
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25"
                    : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                <span>{config.icon}</span>
                <span>{config.label}</span>
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-500 mt-2">
            {DOCUMENT_TYPES[documentType].description}
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {/* Input */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium text-slate-400">
                회의록 입력
              </h2>
              <div className="flex items-center gap-2">
                {meetingNotes && (
                  <button
                    onClick={handleReset}
                    className="text-xs text-slate-500 hover:text-slate-300 flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" /> 초기화
                  </button>
                )}
              </div>
            </div>
            <textarea
              value={meetingNotes}
              onChange={(e) => {
                setMeetingNotes(e.target.value);
                if (isDemoMode) setIsDemoMode(false);
              }}
              placeholder={`회의록을 붙여넣으세요...\n\n예시:\n오늘 마케팅팀 주간회의를 진행했습니다.\n참석자: 김팀장, 이대리, 박사원\n일시: 2026년 3월 2일 오전 10시\n\n논의사항:\n1. Q1 캠페인 성과 리뷰 - CTR 2.3% 달성, 목표 대비 115%\n2. Q2 캠페인 예산 배정 - 총 5000만원\n3. 신규 CRM 도입 건 - 세일즈포스 vs 허브스팟\n\n결정사항:\n- Q2 캠페인은 디지털 중심으로 진행\n- CRM은 다음주까지 벤더 미팅 후 결정`}
              className="w-full h-[300px] sm:h-[400px] lg:h-[500px] bg-slate-900 border border-slate-700 rounded-xl p-3 sm:p-4 text-slate-200 text-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-600"
            />

            {/* Example Load Button */}
            <button
              onClick={handleLoadExample}
              className="w-full border-2 border-dashed border-slate-700 hover:border-blue-500/50 text-slate-400 hover:text-blue-400 font-medium py-2.5 sm:py-3 rounded-xl transition-all flex items-center justify-center gap-2 text-sm"
            >
              <BookOpen className="w-4 h-4" />
              {DOCUMENT_TYPES[documentType].icon}{" "}
              {DOCUMENT_TYPES[documentType].label} 예시 회의록 불러오기
            </button>

            {/* Transform Buttons */}
            <div className="flex gap-2">
              <button
                onClick={handleTransform}
                disabled={isLoading || !meetingNotes.trim() || isDemoMode}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:from-slate-700 disabled:to-slate-700 disabled:cursor-not-allowed text-white font-semibold py-3 sm:py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 text-sm sm:text-base"
              >
                {isLoading && !isDemoMode ? (
                  <>
                    <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
                    변환 중...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
                    AI 변환
                  </>
                )}
              </button>
              <button
                onClick={handleDemoTransform}
                disabled={isLoading || !meetingNotes.trim()}
                className="px-4 sm:px-6 bg-amber-600/80 hover:bg-amber-500/80 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-semibold py-3 sm:py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
                title="API 키 없이 예시 결과를 확인합니다"
              >
                {isLoading && isDemoMode ? (
                  <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
                ) : (
                  <Eye className="w-4 h-4 sm:w-5 sm:h-5" />
                )}
                <span className="hidden sm:inline">데모</span>
              </button>
            </div>
          </div>

          {/* Output */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium text-slate-400">변환 결과</h2>
              <div className="flex items-center gap-2">
                {result && (
                  <>
                    <button
                      onClick={() => setShowRawMarkdown(!showRawMarkdown)}
                      className="text-xs text-slate-400 hover:text-white flex items-center gap-1 bg-slate-800 px-2 sm:px-3 py-1.5 rounded-lg transition-colors"
                      title={
                        showRawMarkdown
                          ? "렌더링 보기"
                          : "마크다운 원문 보기"
                      }
                    >
                      {showRawMarkdown ? (
                        <Eye className="w-3 h-3" />
                      ) : (
                        <Code className="w-3 h-3" />
                      )}
                      <span className="hidden sm:inline">
                        {showRawMarkdown ? "렌더링" : "원문"}
                      </span>
                    </button>
                    <button
                      onClick={handleCopy}
                      className="text-xs text-slate-400 hover:text-white flex items-center gap-1 bg-slate-800 px-2 sm:px-3 py-1.5 rounded-lg transition-colors"
                    >
                      {copied ? (
                        <Check className="w-3 h-3 text-green-400" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                      {copied ? "복사됨!" : "복사"}
                    </button>
                    <button
                      onClick={handleDownload}
                      className="text-xs text-slate-400 hover:text-white flex items-center gap-1 bg-slate-800 px-2 sm:px-3 py-1.5 rounded-lg transition-colors"
                    >
                      <Download className="w-3 h-3" />{" "}
                      <span className="hidden sm:inline">다운로드</span>
                    </button>
                  </>
                )}
              </div>
            </div>
            <div
              ref={resultRef}
              className="w-full h-[300px] sm:h-[400px] lg:h-[560px] bg-slate-900 border border-slate-700 rounded-xl p-3 sm:p-4 text-slate-200 text-sm overflow-y-auto"
            >
              {result ? (
                showRawMarkdown ? (
                  <pre className="whitespace-pre-wrap font-mono text-slate-300">
                    {result}
                  </pre>
                ) : (
                  <div className="markdown-body">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {result}
                    </ReactMarkdown>
                  </div>
                )
              ) : (
                <div className="h-full flex items-center justify-center text-slate-600">
                  <div className="text-center px-4">
                    <FileText className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 opacity-50" />
                    <p className="text-sm sm:text-base">
                      회의록을 입력하고 변환 버튼을 누르면
                    </p>
                    <p className="text-sm sm:text-base">
                      AI가 컴플라이언스 문서를 생성합니다
                    </p>
                    <p className="text-xs text-slate-700 mt-3">
                      API 키가 없어도 &quot;데모&quot; 버튼으로 체험 가능
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
