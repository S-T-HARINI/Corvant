import type { AnatomicalSystemId, AssetProvenance } from "@/types/anatomy";

export interface RegisteredAsset {
  id: string;
  specimenId: string;
  glbPath?: string;
  proceduralKey: string;
  provenance: AssetProvenance;
  system: AnatomicalSystemId;
  scale?: number;
  offset?: [number, number, number];
}

export const DEFAULT_PROCEDURAL_PROVENANCE: AssetProvenance = {
  kind: "illustrative_procedural",
  source: "CORVANT Procedural Geometry Engine",
  license: "MIT-compatible project source",
  notes:
    "Illustrative anatomical representation built procedurally for educational exploration. Not segmented from clinical CT/MRI imaging.",
  validated: false,
};

const ASSET_REGISTRY = new Map<string, RegisteredAsset>();

export function registerAsset(asset: RegisteredAsset): void {
  ASSET_REGISTRY.set(asset.specimenId, asset);
}

export function getRegisteredAsset(specimenId: string): RegisteredAsset | undefined {
  return ASSET_REGISTRY.get(specimenId);
}

export function listRegisteredAssets(): RegisteredAsset[] {
  return Array.from(ASSET_REGISTRY.values());
}

/**
 * Resolve the effective asset entry for any specimen, gracefully falling back
 * to illustrative procedural geometry when no external GLB asset is registered.
 */
export function resolveSpecimenAsset(
  specimenId: string,
  system: AnatomicalSystemId,
  proceduralKey: string,
  glbPath?: string,
  provenance?: AssetProvenance
): RegisteredAsset {
  const existing = ASSET_REGISTRY.get(specimenId);
  if (existing) return existing;

  return {
    id: `asset-${specimenId}`,
    specimenId,
    glbPath,
    proceduralKey,
    system,
    provenance: provenance ?? DEFAULT_PROCEDURAL_PROVENANCE,
  };
}
