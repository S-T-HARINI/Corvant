"use client";

import React, { useMemo } from "react";
import { buildKnowledgeGraphSubgraph } from "@/lib/knowledge-graph";
import { RELATIONSHIP_TYPE_LABELS } from "@/data/relationships";

export function KnowledgeGraphViewer({
  centerId,
  onSelectNode,
}: {
  centerId: string;
  onSelectNode: (id: string) => void;
}) {
  const subgraph = useMemo(() => buildKnowledgeGraphSubgraph(centerId, 1), [centerId]);

  const width = 640;
  const height = 400;
  const cx = width / 2;
  const cy = height / 2;
  const radius = 148;

  const positions = useMemo(() => {
    const map = new Map<string, { x: number; y: number }>();
    const others = subgraph.nodes.filter((n) => !n.isCenter);
    map.set(centerId, { x: cx, y: cy });
    others.forEach((n, idx) => {
      const angle = (idx / Math.max(1, others.length)) * Math.PI * 2 - Math.PI / 2;
      map.set(n.id, {
        x: cx + Math.cos(angle) * radius,
        y: cy + Math.sin(angle) * radius,
      });
    });
    return map;
  }, [subgraph, centerId, cx, cy]);

  return (
    <div className="rounded-2xl border border-corvant-border bg-corvant-bg p-4">
      <div className="mb-2 flex items-center justify-between text-[11px] text-corvant-muted">
        <span>Interactive Anatomical Knowledge Graph (click any node to re-center)</span>
        <span className="font-mono text-corvant-cyan">
          {subgraph.nodes.length} nodes · {subgraph.edges.length} edges
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full rounded-xl bg-corvant-surface/60"
        role="img"
        aria-label="Radial anatomical relationship graph"
      >
        {/* Edges */}
        {subgraph.edges.map((edge) => {
          const from = positions.get(edge.source);
          const to = positions.get(edge.target);
          if (!from || !to) return null;
          const midX = (from.x + to.x) / 2;
          const midY = (from.y + to.y) / 2;
          return (
            <g key={edge.id}>
              <line
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke="#1e2e47"
                strokeWidth="1.6"
              />
              <text
                x={midX}
                y={midY - 4}
                textAnchor="middle"
                fontSize="8.5"
                fill="#7c91ab"
              >
                {RELATIONSHIP_TYPE_LABELS[edge.type]}
              </text>
            </g>
          );
        })}

        {/* Nodes */}
        {subgraph.nodes.map((node) => {
          const pos = positions.get(node.id);
          if (!pos) return null;
          return (
            <g
              key={node.id}
              onClick={() => onSelectNode(node.id)}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label={`Focus graph on ${node.label}`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectNode(node.id);
                }
              }}
            >
              <circle
                cx={pos.x}
                cy={pos.y}
                r={node.isCenter ? 28 : 19}
                fill={node.colorHex}
                fillOpacity={node.isCenter ? 0.35 : 0.22}
                stroke={node.isCenter ? "#22d3ee" : node.colorHex}
                strokeWidth={node.isCenter ? 2.5 : 1.5}
              />
              <text
                x={pos.x}
                y={pos.y + (node.isCenter ? 42 : 32)}
                textAnchor="middle"
                fontSize={node.isCenter ? "11.5" : "10"}
                fontWeight={node.isCenter ? "700" : "500"}
                fill="#e6edf6"
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
