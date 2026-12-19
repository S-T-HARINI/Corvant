# Anatomical Knowledge Graph

CORVANT models structural, vascular, neural, and biomechanical relationships as typed directed edges in `src/data/relationships.ts`.

## Supported Relationship Types

- `part_of`
- `contains`
- `adjacent_to`
- `connected_to`
- `supplied_by`
- `innervated_by`
- `attaches_to`
- `articulates_with`
- `composed_of`

## Integrity Guarantees

Unit tests in `src/__tests__/knowledge-graph.test.ts` enforce:
- Zero broken `sourceId` references.
- Zero broken `targetId` references.
- Zero self-loops (`sourceId === targetId`).
- Cycle-safe BFS subgraph extraction (`buildKnowledgeGraphSubgraph(centerId, maxDepth)`).
