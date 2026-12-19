import type {
  AnatomicalRelationship,
  KnowledgeGraphEdge,
  KnowledgeGraphNode,
  KnowledgeGraphSubgraph,
  RelationshipType,
} from "@/types/knowledge-graph";
import { ANATOMICAL_RELATIONSHIPS } from "@/data/relationships";
import { getSpecimenById } from "./anatomy-registry";
import { SYSTEM_MAP } from "@/data/systems";

export interface ConnectedRelationship {
  relationship: AnatomicalRelationship;
  direction: "outgoing" | "incoming";
  otherSpecimenId: string;
  otherName: string;
  otherSystem: string;
}

export function getRelationshipsForSpecimen(
  specimenId: string,
  filterType?: RelationshipType
): ConnectedRelationship[] {
  const results: ConnectedRelationship[] = [];

  for (const rel of ANATOMICAL_RELATIONSHIPS) {
    if (filterType && rel.type !== filterType) continue;

    if (rel.sourceId === specimenId) {
      const target = getSpecimenById(rel.targetId);
      if (!target) continue;
      results.push({
        relationship: rel,
        direction: "outgoing",
        otherSpecimenId: target.id,
        otherName: target.canonicalName,
        otherSystem: target.system,
      });
    } else if (rel.targetId === specimenId) {
      const source = getSpecimenById(rel.sourceId);
      if (!source) continue;
      results.push({
        relationship: rel,
        direction: "incoming",
        otherSpecimenId: source.id,
        otherName: source.canonicalName,
        otherSystem: source.system,
      });
    }
  }

  return results;
}

export function buildKnowledgeGraphSubgraph(
  centerId: string,
  maxDepth = 1
): KnowledgeGraphSubgraph {
  const visited = new Set<string>([centerId]);
  const nodesMap = new Map<string, KnowledgeGraphNode>();
  const edgesMap = new Map<string, KnowledgeGraphEdge>();

  const addNode = (id: string, isCenter = false) => {
    if (nodesMap.has(id)) return;
    const spec = getSpecimenById(id);
    if (!spec) return;
    nodesMap.set(id, {
      id: spec.id,
      label: spec.canonicalName,
      system: spec.system,
      colorHex: SYSTEM_MAP[spec.system]?.colorHex ?? "#22d3ee",
      isCenter,
    });
  };

  addNode(centerId, true);

  let frontier = [centerId];
  for (let depth = 0; depth < maxDepth; depth++) {
    const nextFrontier: string[] = [];
    for (const currentId of frontier) {
      for (const rel of ANATOMICAL_RELATIONSHIPS) {
        if (rel.sourceId === currentId || rel.targetId === currentId) {
          const other = rel.sourceId === currentId ? rel.targetId : rel.sourceId;
          if (!getSpecimenById(other)) continue;
          addNode(other, false);
          edgesMap.set(rel.id, {
            id: rel.id,
            source: rel.sourceId,
            target: rel.targetId,
            type: rel.type,
            label: rel.label,
          });
          if (!visited.has(other)) {
            visited.add(other);
            nextFrontier.push(other);
          }
        }
      }
    }
    frontier = nextFrontier;
  }

  return {
    centerId,
    nodes: Array.from(nodesMap.values()),
    edges: Array.from(edgesMap.values()),
  };
}

export function validateRelationshipLinks(): {
  brokenSources: string[];
  brokenTargets: string[];
  selfLoops: string[];
  total: number;
} {
  const brokenSources: string[] = [];
  const brokenTargets: string[] = [];
  const selfLoops: string[] = [];

  for (const rel of ANATOMICAL_RELATIONSHIPS) {
    if (!getSpecimenById(rel.sourceId)) brokenSources.push(rel.id);
    if (!getSpecimenById(rel.targetId)) brokenTargets.push(rel.id);
    if (rel.sourceId === rel.targetId) selfLoops.push(rel.id);
  }

  return {
    brokenSources,
    brokenTargets,
    selfLoops,
    total: ANATOMICAL_RELATIONSHIPS.length,
  };
}
