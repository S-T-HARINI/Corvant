import { NextResponse } from "next/server";
import { ALL_SPECIMENS } from "@/data/specimens";
import { ANATOMICAL_RELATIONSHIPS } from "@/data/relationships";
import { ANATOMICAL_SYSTEMS } from "@/data/systems";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "corvant-human-atlas",
    counts: {
      systems: ANATOMICAL_SYSTEMS.length,
      specimens: ALL_SPECIMENS.length,
      relationships: ANATOMICAL_RELATIONSHIPS.length,
    },
    assistantMode: process.env.OPENAI_API_KEY ? "llm_rag" : "deterministic_kb",
    timestamp: new Date().toISOString(),
  });
}
