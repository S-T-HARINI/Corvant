export type RelationshipType =
  | "part_of"
  | "contains"
  | "adjacent_to"
  | "connected_to"
  | "supplied_by"
  | "innervated_by"
  | "attaches_to"
  | "articulates_with"
  | "composed_of";

export interface AnatomicalRelationship {
  id: string;
  sourceId: string;
  targetId: string;
  type: RelationshipType;
  label: string;
  description?: string;
}

export interface KnowledgeGraphNode {
  id: string;
  label: string;
  system: string;
  colorHex: string;
  isCenter?: boolean;
}

export interface KnowledgeGraphEdge {
  id: string;
  source: string;
  target: string;
  type: RelationshipType;
  label: string;
}

export interface KnowledgeGraphSubgraph {
  centerId: string;
  nodes: KnowledgeGraphNode[];
  edges: KnowledgeGraphEdge[];
}
