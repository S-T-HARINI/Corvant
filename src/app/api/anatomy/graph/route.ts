import { NextRequest, NextResponse } from "next/server";
import { getSpecimenById } from "@/lib/anatomy-registry";
import { buildKnowledgeGraphSubgraph } from "@/lib/knowledge-graph";

export async function GET(request: NextRequest) {
  const node = request.nextUrl.searchParams.get("node") ?? "femur";
  if (!getSpecimenById(node)) {
    return NextResponse.json(
      { error: `Unknown graph node ID: "${node}"` },
      { status: 404 }
    );
  }

  const depthRaw = Number(request.nextUrl.searchParams.get("depth") ?? 1);
  const depth = Number.isFinite(depthRaw) ? Math.max(1, Math.min(3, Math.round(depthRaw))) : 1;

  const subgraph = buildKnowledgeGraphSubgraph(node, depth);
  return NextResponse.json(subgraph);
}
