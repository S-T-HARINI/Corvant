import { NextRequest, NextResponse } from "next/server";
import { getAllSpecimens, getSpecimensByLayer, getSpecimensBySystem } from "@/lib/anatomy-registry";
import type { AnatomicalSystemId, LayerNumber } from "@/types/anatomy";
import { SYSTEM_MAP } from "@/data/systems";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const systemParam = searchParams.get("system");
  const regionParam = searchParams.get("region");
  const layerParam = searchParams.get("layer");

  let results = getAllSpecimens();

  if (systemParam) {
    if (!(systemParam in SYSTEM_MAP)) {
      return NextResponse.json(
        { error: `Invalid anatomical system: "${systemParam}"` },
        { status: 400 }
      );
    }
    results = getSpecimensBySystem(systemParam as AnatomicalSystemId);
  }

  if (layerParam) {
    const num = Number(layerParam);
    if (!Number.isInteger(num) || num < 1 || num > 10) {
      return NextResponse.json(
        { error: "Layer filter must be an integer between 1 and 10." },
        { status: 400 }
      );
    }
    const byLayer = new Set(getSpecimensByLayer(num as LayerNumber).map((s) => s.id));
    results = results.filter((s) => byLayer.has(s.id));
  }

  if (regionParam) {
    results = results.filter((s) => s.bodyRegion === regionParam);
  }

  return NextResponse.json({
    count: results.length,
    specimens: results,
  });
}
