import { NextRequest } from "next/server";
import OpenAI from "openai";
import { DOCUMENT_TYPES, type DocumentType } from "@/lib/prompts";

function getOpenAIClient() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not configured");
  }
  return new OpenAI({ apiKey });
}

export async function POST(request: NextRequest) {
  try {
    const { meetingNotes, documentType } = await request.json();

    if (!meetingNotes || !documentType) {
      return Response.json(
        { error: "회의록 내용과 문서 유형을 입력해주세요." },
        { status: 400 }
      );
    }

    if (!(documentType in DOCUMENT_TYPES)) {
      return Response.json(
        { error: "유효하지 않은 문서 유형입니다." },
        { status: 400 }
      );
    }

    const openai = getOpenAIClient();
    const docConfig = DOCUMENT_TYPES[documentType as DocumentType];

    const stream = await openai.chat.completions.create({
      model: "gpt-4o",
      stream: true,
      messages: [
        {
          role: "system",
          content: docConfig.prompt + "\n\n출력은 마크다운 형식으로 작성하세요. 한국어로 작성하세요.",
        },
        {
          role: "user",
          content: `다음 회의록을 변환해주세요:\n\n${meetingNotes}`,
        },
      ],
      temperature: 0.3,
      max_tokens: 4000,
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        for await (const chunk of stream) {
          const text = chunk.choices[0]?.delta?.content || "";
          if (text) {
            controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text })}\n\n`));
          }
        }
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("Transform error:", error);
    return Response.json(
      { error: "문서 변환 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요." },
      { status: 500 }
    );
  }
}
