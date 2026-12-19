import { NextResponse } from "next/server";
import { getSpecimenById } from "@/lib/anatomy-registry";
import { getRelationshipsForSpecimen } from "@/lib/knowledge-graph";
import { getReferencesByIds } from "@/data/references";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!id || id.length > 80) {
    return NextResponse.json({ error: "Invalid specimen ID." }, { status: 400 });
  }

  const specimen = getSpecimenById(id);
  if (!specimen) {
    return NextResponse.json(
      { error: `Specimen "${id}" not found.` },
      { status: 404 }
    );
  }

  return NextResponse.json({
    specimen,
    relationships: getRelationshipsForSpecimen(specimen.id),
    references: getReferencesByIds(specimen.referenceIds),
  });
}
