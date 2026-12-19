import React from "react";
import Link from "next/link";
import { ArrowRight, Network } from "lucide-react";
import { getRelationshipsForSpecimen } from "@/lib/knowledge-graph";
import { RELATIONSHIP_TYPE_LABELS } from "@/data/relationships";
import { SYSTEM_MAP } from "@/data/systems";
import type { AnatomicalSystemId } from "@/types/anatomy";

export function RelationshipGraphCard({ specimenId }: { specimenId: string }) {
  const rels = getRelationshipsForSpecimen(specimenId);

  return (
    <div className="rounded-xl border border-corvant-border bg-corvant-surface/85 p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Network className="h-4 w-4 text-corvant-cyan" />
          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-corvant-text">
            Anatomical Relationships
          </h3>
        </div>
        <Link
          href={`/catalogue?node=${specimenId}`}
          className="text-[11px] text-corvant-cyan hover:underline"
        >
          Open Graph →
        </Link>
      </div>

      {rels.length === 0 ? (
        <p className="text-xs text-corvant-muted">
          No mapped relationship edges recorded yet for this entity.
        </p>
      ) : (
        <ul className="space-y-2">
          {rels.map((item) => {
            const sysColor =
              SYSTEM_MAP[item.otherSystem as AnatomicalSystemId]?.colorHex ?? "#22d3ee";
            return (
              <li key={item.relationship.id}>
                <Link
                  href={`/specimens/${item.otherSpecimenId}`}
                  className="flex items-center justify-between gap-3 rounded-lg border border-corvant-border bg-corvant-bg/70 px-3 py-2 text-xs transition-colors hover:border-corvant-cyan/45 hover:bg-corvant-panel"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: sysColor }}
                    />
                    <div className="min-w-0">
                      <span className="font-medium text-corvant-text">
                        {item.otherName}
                      </span>
                      <span className="ml-2 text-[11px] text-corvant-muted">
                        · {RELATIONSHIP_TYPE_LABELS[item.relationship.type]}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-corvant-muted" />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
