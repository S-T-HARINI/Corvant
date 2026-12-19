import type { AnatomicalEntity, AnatomicalSystemId, LayerNumber } from "@/types/anatomy";
import { ALL_SPECIMENS } from "@/data/specimens";

const SPECIMEN_MAP = new Map<string, AnatomicalEntity>();
for (const specimen of ALL_SPECIMENS) {
  SPECIMEN_MAP.set(specimen.id, specimen);
}

export function getAllSpecimens(): AnatomicalEntity[] {
  return ALL_SPECIMENS;
}

export function getSpecimenById(id: string): AnatomicalEntity | undefined {
  return SPECIMEN_MAP.get(id);
}

export function getSpecimensBySystem(system: AnatomicalSystemId): AnatomicalEntity[] {
  return ALL_SPECIMENS.filter(
    (s) => s.system === system || s.secondarySystems?.includes(system)
  );
}

export function getSpecimensByLayer(layerNumber: LayerNumber): AnatomicalEntity[] {
  return ALL_SPECIMENS.filter((s) => s.layerNumbers.includes(layerNumber));
}

export function getFeaturedSpecimens(): AnatomicalEntity[] {
  return ALL_SPECIMENS.filter((s) => s.featured);
}

export function getSpecimenCountBySystem(): Record<AnatomicalSystemId, number> {
  const counts: Record<AnatomicalSystemId, number> = {
    skeletal: 0,
    muscular: 0,
    nervous: 0,
    cardiovascular: 0,
    respiratory: 0,
    digestive: 0,
    urinary: 0,
    endocrine: 0,
    lymphatic: 0,
    reproductive: 0,
    integumentary: 0,
  };
  for (const s of ALL_SPECIMENS) {
    counts[s.system] += 1;
  }
  return counts;
}

export function validateSpecimenIntegrity(): {
  duplicateIds: string[];
  brokenParentIds: string[];
  brokenChildIds: string[];
  total: number;
} {
  const seen = new Set<string>();
  const duplicateIds: string[] = [];
  const brokenParentIds: string[] = [];
  const brokenChildIds: string[] = [];

  for (const s of ALL_SPECIMENS) {
    if (seen.has(s.id)) duplicateIds.push(s.id);
    seen.add(s.id);
  }

  for (const s of ALL_SPECIMENS) {
    if (s.parentStructureId && !SPECIMEN_MAP.has(s.parentStructureId)) {
      brokenParentIds.push(`${s.id}->${s.parentStructureId}`);
    }
    for (const childId of s.childStructureIds) {
      if (!SPECIMEN_MAP.has(childId)) {
        brokenChildIds.push(`${s.id}->${childId}`);
      }
    }
  }

  return {
    duplicateIds,
    brokenParentIds,
    brokenChildIds,
    total: ALL_SPECIMENS.length,
  };
}
