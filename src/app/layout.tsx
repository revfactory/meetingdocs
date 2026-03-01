import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MeetingDocs AI - 회의록을 컴플라이언스 문서로 30초 변환",
  description:
    "회의록을 붙여넣으면 ISO 감사보고서, 이사회 의사록, ISMS 증적자료가 30초 만에 완성됩니다. 무료 체험 가능.",
  keywords:
    "회의록, 컴플라이언스, ISO, ISMS, 이사회 의사록, AI, 문서 자동화, ISO 27001, ISO 9001, ISMS-P, 감사 보고서, 프로젝트 회의록, AI 문서 작성",
  authors: [{ name: "MeetingDocs AI" }],
  creator: "MeetingDocs AI",
  publisher: "MeetingDocs AI",
  metadataBase: new URL("https://meetingdocs.ai"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "MeetingDocs AI - 회의록 → 컴플라이언스 문서 30초 변환",
    description:
      "회의록을 붙여넣으면 ISO 감사보고서, 이사회 의사록, ISMS 증적자료가 자동 완성됩니다. 카드 불필요, 무료 3회 체험.",
    type: "website",
    siteName: "MeetingDocs AI",
    locale: "ko_KR",
    url: "https://meetingdocs.ai",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "MeetingDocs AI - 회의록을 컴플라이언스 문서로 30초 변환",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MeetingDocs AI - 회의록 → 컴플라이언스 문서 30초 변환",
    description:
      "회의록을 붙여넣으면 ISO 감사보고서, 이사회 의사록, ISMS 증적자료가 자동 완성됩니다.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "verification-code-here",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "MeetingDocs AI",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "회의록을 붙여넣으면 ISO 감사보고서, 이사회 의사록, ISMS 증적자료가 30초 만에 완성되는 AI 문서 자동화 서비스",
  offers: [
    {
      "@type": "Offer",
      price: "0",
      priceCurrency: "KRW",
      name: "무료 플랜",
      description: "월 3회 변환, 기본 양식 2개",
    },
    {
      "@type": "Offer",
      price: "29000",
      priceCurrency: "KRW",
      name: "프로 플랜",
      description: "무제한 변환, 전체 양식 5종, PDF/DOCX 다운로드",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "150",
  },
  featureList: [
    "ISO 27001 감사 회의록 자동 생성",
    "ISMS-P 증적자료 자동 생성",
    "이사회 의사록 자동 생성",
    "프로젝트 회의록 자동 생성",
    "실시간 AI 스트리밍 변환",
    "마크다운 다운로드",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
