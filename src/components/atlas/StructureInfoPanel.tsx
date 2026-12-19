"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Focus, Microscope, RotateCcw, MousePointerClick } from "lucide-react";
import { useAtlas } from "@/store/atlas-store";
import { getSpecimenById } from "@/lib/anatomy-registry";
import { SYSTEM_MAP } from "@/data/systems";
import { getRelationshipsForSpecimen } from "@/lib/knowledge-graph";
import { parseZAnatomyName } from "@/lib/assets/zanatomy-mapper";
import { ProvenanceBadge } from "@/components/ui/ProvenanceBadge";
import { Button } from "@/components/ui/Button";
import { AssistantTriggerButton } from "@/components/assistant/AssistantTriggerButton";

export function StructureInfoPanel() {
  const { state, selectStructure, isolateStructure, focusPoint } = useAtlas();
  const parsedMesh = state.selectedMeshName
    ? parseZAnatomyName(state.selectedMeshName)
    : null;
  const specimen = state.selectedStructureId
    ? getSpecimenById(state.selectedStructureId)
    : undefined;

  if (!specimen && !parsedMesh) {
    return (
      <div className="flex h-full flex-col items-center justify-center p-6 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-corvant-border bg-corvant-bg text-corvant-cyan">
          <MousePointerClick className="h-5 w-5" />
        </div>
        <h3 className="text-sm font-semibold text-corvant-text">Select Any Structure</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-corvant-muted">
          Click any of the <strong className="text-corvant-text">2,827+</strong> real
          Z-Anatomy meshes — individual cranial nerves, spinal roots, coronary branches,
          muscles, bones, ligaments, or organs — to inspect and isolate it.
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
          {["femur", "heart", "brain", "lungs", "sciatic-nerve", "vagus-nerve"].map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => selectStructure(id, null)}
              className="rounded-full border border-corvant-border bg-corvant-bg px-3 py-1 text-[11px] capitalize text-corvant-text/90 hover:border-corvant-cyan/50 hover:text-corvant-cyan"
            >
              {id.replace("-", " ")}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Case: Clicked a granular Z-Anatomy mesh not yet mapped to one of our 206 specimen pages
  if (!specimen && parsedMesh) {
    const isMeshIsolated = state.isolatedMeshName === parsedMesh.rawName;
    return (
      <div className="flex h-full flex-col overflow-hidden">
        <div className="border-b border-corvant-border px-4 py-3.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-[10px] font-medium uppercase tracking-wider text-corvant-cyan">
                Z-Anatomy Mesh · {parsedMesh.side}
              </span>
              <h2 className="mt-1 text-lg font-semibold text-corvant-text leading-snug">
                {parsedMesh.label}
              </h2>
              <p className="mt-0.5 font-mono text-[10px] text-corvant-muted">
                ID: {parsedMesh.rawName}
              </p>
            </div>
            <button
              type="button"
              onClick={() => selectStructure(null, null)}
              className="text-[11px] text-corvant-muted hover:text-corvant-text"
            >
              Clear
            </button>
          </div>

          <div className="mt-2.5">
            <ProvenanceBadge kind="licensed_dataset" validated />
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            <Button
              size="sm"
              variant={isMeshIsolated ? "primary" : "secondary"}
              onClick={() => isolateStructure(null, isMeshIsolated ? null : parsedMesh.rawName)}
            >
              {isMeshIsolated ? <RotateCcw className="h-3 w-3" /> : <Focus className="h-3 w-3" />}
              {isMeshIsolated ? "Restore View" : "Isolate Mesh"}
            </Button>
            <AssistantTriggerButton
              size="sm"
              context={{
                selectedSpecimenName: parsedMesh.label,
              }}
              prefillQuestion={`Explain the anatomy and function of the ${parsedMesh.label}.`}
            />
          </div>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4 text-xs leading-relaxed corvant-scrollbar">
          <p className="text-corvant-muted">
            This structure is part of the real medical-grade{" "}
            <strong className="text-corvant-text">Z-Anatomy / BodyParts3D</strong> dataset
            (CC BY-SA 4.0). You can isolate this exact mesh, inspect its spatial
            relationships with neighboring nerves, arteries, and bones, or query the
            CORVANT Anatomy Assistant for educational context.
          </p>
          <div className="rounded-xl border border-corvant-border bg-corvant-bg/70 p-3 space-y-1">
            <div className="text-[10px] uppercase tracking-wider text-corvant-muted">
              Laterality
            </div>
            <div className="font-medium text-corvant-text">{parsedMesh.side}</div>
          </div>
        </div>

        <div className="border-t border-corvant-border p-3">
          <Link
            href={`/search?q=${encodeURIComponent(parsedMesh.label)}`}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-corvant-cyan/40 bg-corvant-cyan/12 px-4 py-2 text-xs font-medium text-corvant-cyan hover:bg-corvant-cyan/20"
          >
            Search Catalogue for "{parsedMesh.label}"
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  // Case: Matched full CORVANT specimen record (with optional exact clicked Z-Anatomy mesh label)
  const spec = specimen!;
  const systemMeta = SYSTEM_MAP[spec.system];
  const relationships = getRelationshipsForSpecimen(spec.id).slice(0, 6);
  const isIsolated =
    state.isolatedStructureId === spec.id ||
    (parsedMesh !== null && state.isolatedMeshName === parsedMesh.rawName);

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
                {systemMeta?.name ?? spec.system}
              </span>
            </div>
            <h2 className="mt-1 text-lg font-semibold text-corvant-text">
              {parsedMesh ? parsedMesh.label : spec.canonicalName}
            </h2>
            {parsedMesh ? (
              <p className="text-[11px] text-corvant-teal">
                {parsedMesh.side} · Linked to {spec.canonicalName}
              </p>
            ) : (
              spec.latinName && (
                <p className="text-xs italic text-corvant-muted">{spec.latinName}</p>
              )
            )}
          </div>
          <button
            type="button"
            onClick={() => selectStructure(null, null)}
            className="text-[11px] text-corvant-muted hover:text-corvant-text"
          >
            Clear
          </button>
        </div>

        <div className="mt-2.5">
          <ProvenanceBadge kind="licensed_dataset" validated />
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <Button
            size="sm"
            variant={isIsolated ? "primary" : "secondary"}
            onClick={() => {
              if (isIsolated) {
                isolateStructure(null, null);
              } else if (parsedMesh) {
                isolateStructure(null, parsedMesh.rawName);
              } else {
                isolateStructure(spec.id, null);
              }
            }}
          >
            {isIsolated ? <RotateCcw className="h-3 w-3" /> : <Focus className="h-3 w-3" />}
            {isIsolated ? "Restore View" : parsedMesh ? "Isolate Mesh" : "Isolate"}
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() =>
              focusPoint(
                [
                  0,
                  spec.bodyRegion === "head_neck"
                    ? 1.56
                    : spec.bodyRegion === "lower_limb"
                    ? 0.62
                    : 1.2,
                  0,
                ],
                1.0
              )
            }
          >
            Focus
          </Button>
          <AssistantTriggerButton
            size="sm"
            context={{
              selectedSpecimenId: spec.id,
              selectedSpecimenName: spec.canonicalName,
              activeSystem: spec.system,
            }}
            prefillQuestion={`What is the function of the ${(parsedMesh?.label ?? spec.canonicalName).toLowerCase()}?`}
          />
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4 text-xs leading-relaxed corvant-scrollbar">
        <section>
          <h3 className="text-[10px] font-semibold uppercase tracking-wider text-corvant-cyan">
            Classification & Location
          </h3>
          <p className="mt-1 text-corvant-text/95">{spec.classification}</p>
          <p className="mt-1 text-corvant-muted">{spec.location}</p>
        </section>

        <section>
          <h3 className="text-[10px] font-semibold uppercase tracking-wider text-corvant-cyan">
            Overview
          </h3>
          <p className="mt-1 text-corvant-text/90">{spec.description}</p>
        </section>

        <section>
          <h3 className="text-[10px] font-semibold uppercase tracking-wider text-corvant-cyan">
            Primary Function
          </h3>
          <p className="mt-1 text-corvant-text/90">{spec.biologicalFunction}</p>
        </section>

        {spec.bloodSupply && (
          <section>
            <h3 className="text-[10px] font-semibold uppercase tracking-wider text-corvant-cyan">
              Blood Supply
            </h3>
            <p className="mt-1 text-corvant-muted">{spec.bloodSupply}</p>
          </section>
        )}

        {spec.innervation && (
          <section>
            <h3 className="text-[10px] font-semibold uppercase tracking-wider text-corvant-cyan">
              Innervation
            </h3>
            <p className="mt-1 text-corvant-muted">{spec.innervation}</p>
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
                  onClick={() => selectStructure(r.otherSpecimenId, null)}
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
          href={`/specimens/${spec.id}`}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-corvant-cyan px-4 py-2 text-xs font-semibold text-corvant-bg transition-colors hover:bg-cyan-300"
        >
          Open Full Specimen Explorer
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>

        {spec.microscopicChainId && (
          <Link
            href={`/microscopic?chain=${spec.microscopicChainId}`}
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
