"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Focus, Microscope, RotateCcw, MousePointerClick } from "lucide-react";
import { useAtlas } from "@/store/atlas-store";
import { getSpecimenById } from "@/lib/anatomy-registry";
import { SYSTEM_MAP } from "@/data/systems";
import { getRelationshipsForSpecimen } from "@/lib/knowledge-graph";
import { ProvenanceBadge } from "@/components/ui/ProvenanceBadge";
import { Button } from "@/components/ui/Button";
import { AssistantTriggerButton } from "@/components/assistant/AssistantTriggerButton";

export function StructureInfoPanel() {
  const { state, selectStructure, isolateStructure, focusPoint } = useAtlas();
  const specimen = state.selectedStructureId
    ? getSpecimenById(state.selectedStructureId)
    : undefined;

  if (!specimen) {
    return (
      <div className="flex h-full flex-col items-center justify-center p-6 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-corvant-border bg-corvant-bg text-corvant-cyan">
          <MousePointerClick className="h-5 w-5" />
        </div>
        <h3 className="text-sm font-semibold text-corvant-text">Select a Structure</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-corvant-muted">
          Click any bone, muscle, organ, vessel, nerve, joint, or microscopic marker in
          the 3D Human Atlas to inspect its anatomy, blood supply, relationships, and
          deep specimen view.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-1.5">
          {["femur", "heart", "brain", "lungs", "kidney"].map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => selectStructure(id)}
              className="rounded-full border border-corvant-border bg-corvant-bg px-3 py-1 text-[11px] capitalize text-corvant-text/90 hover:border-corvant-cyan/50 hover:text-corvant-cyan"
            >
              {id}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const systemMeta = SYSTEM_MAP[specimen.system];
  const relationships = getRelationshipsForSpecimen(specimen.id).slice(0, 6);
  const isIsolated = state.isolatedStructureId === specimen.id;

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="border-b border-corvant-border px-4 py-3.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full shrink-0"
                style={{ backgroundColor: systemMeta?.colorHex ?? "#22d3ee" }}
              />
              <span className="text-[11px] font-medium uppercase tracking-wider text-corvant-muted">
                {systemMeta?.name ?? specimen.system}
              </span>
            </div>
            <h2 className="mt-1 text-lg font-semibold text-corvant-text">
              {specimen.canonicalName}
            </h2>
            {specimen.latinName && (
              <p className="text-xs italic text-corvant-muted">{specimen.latinName}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => selectStructure(null)}
            className="text-[11px] text-corvant-muted hover:text-corvant-text"
          >
            Clear
          </button>
        </div>

        <div className="mt-2.5">
          <ProvenanceBadge kind={specimen.provenance.kind} validated={specimen.provenance.validated} />
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <Button
            size="sm"
            variant={isIsolated ? "primary" : "secondary"}
            onClick={() => isolateStructure(isIsolated ? null : specimen.id)}
          >
            {isIsolated ? <RotateCcw className="h-3 w-3" /> : <Focus className="h-3 w-3" />}
            {isIsolated ? "Restore View" : "Isolate"}
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => focusPoint([0, specimen.bodyRegion === "head_neck" ? 1.56 : specimen.bodyRegion === "lower_limb" ? 0.62 : 1.2, 0], 1.15)}
          >
            Focus
          </Button>
          <AssistantTriggerButton
            size="sm"
            context={{
              selectedSpecimenId: specimen.id,
              selectedSpecimenName: specimen.canonicalName,
              activeSystem: specimen.system,
            }}
            prefillQuestion={`What is the function of the ${specimen.canonicalName.toLowerCase()}?`}
          />
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4 text-xs leading-relaxed corvant-scrollbar">
        <section>
          <h3 className="text-[10px] font-semibold uppercase tracking-wider text-corvant-cyan">
            Classification & Location
          </h3>
          <p className="mt-1 text-corvant-text/95">{specimen.classification}</p>
          <p className="mt-1 text-corvant-muted">{specimen.location}</p>
        </section>

        <section>
          <h3 className="text-[10px] font-semibold uppercase tracking-wider text-corvant-cyan">
            Overview
          </h3>
          <p className="mt-1 text-corvant-text/90">{specimen.description}</p>
        </section>

        <section>
          <h3 className="text-[10px] font-semibold uppercase tracking-wider text-corvant-cyan">
            Primary Function
          </h3>
          <p className="mt-1 text-corvant-text/90">{specimen.biologicalFunction}</p>
        </section>

        {specimen.bloodSupply && (
          <section>
            <h3 className="text-[10px] font-semibold uppercase tracking-wider text-corvant-cyan">
              Blood Supply
            </h3>
            <p className="mt-1 text-corvant-muted">{specimen.bloodSupply}</p>
          </section>
        )}

        {specimen.innervation && (
          <section>
            <h3 className="text-[10px] font-semibold uppercase tracking-wider text-corvant-cyan">
              Innervation
            </h3>
            <p className="mt-1 text-corvant-muted">{specimen.innervation}</p>
          </section>
        )}

        {relationships.length > 0 && (
          <section>
            <h3 className="text-[10px] font-semibold uppercase tracking-wider text-corvant-cyan">
              Related Structures
            </h3>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {relationships.map((r) => (
                <button
                  key={r.relationship.id}
                  type="button"
                  onClick={() => selectStructure(r.otherSpecimenId)}
                  className="rounded-md border border-corvant-border bg-corvant-bg px-2 py-1 text-[10px] text-corvant-text/90 hover:border-corvant-cyan/45 hover:text-corvant-cyan"
                >
                  {r.otherName}
                </button>
              ))}
            </div>
          </section>
        )}
      </div>

      <div className="border-t border-corvant-border p-3 space-y-2">
        <Link
          href={`/specimens/${specimen.id}`}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-corvant-cyan px-4 py-2 text-xs font-semibold text-corvant-bg transition-colors hover:bg-cyan-300"
        >
          Open Full Specimen Explorer
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>

        {specimen.microscopicChainId && (
          <Link
            href={`/microscopic?chain=${specimen.microscopicChainId}`}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-corvant-border bg-corvant-bg px-4 py-1.5 text-[11px] font-medium text-corvant-cyan hover:border-corvant-cyan/45"
          >
            <Microscope className="h-3.5 w-3.5" />
            Explore Microscopic Scale
          </Link>
        )}
      </div>
    </div>
  );
}
