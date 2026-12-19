import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";
import { generateAssistantResponse } from "@/lib/assistant-engine";
import type { AssistantContext } from "@/types/assistant";

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local-client";

  const rl = checkRateLimit(`assistant:${ip}`);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Please wait briefly before asking another question." },
      { status: 429, headers: { "X-RateLimit-Remaining": "0" } }
    );
  }

  let body: { question?: unknown; context?: AssistantContext };
  try {
    body = (await request.json()) as { question?: unknown; context?: AssistantContext };
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const question = typeof body.question === "string" ? body.question.trim() : "";
  if (!question) {
    return NextResponse.json({ error: "Question must not be empty." }, { status: 400 });
  }
  if (question.length > 800) {
    return NextResponse.json(
      { error: "Question must be 800 characters or fewer." },
      { status: 400 }
    );
  }

  const response = await generateAssistantResponse(question, body.context ?? {});
  return NextResponse.json(response, {
    headers: { "X-RateLimit-Remaining": String(rl.remaining) },
  });
}
