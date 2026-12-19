"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowLeft, BookOpen, Compass, Microscope } from "lucide-react";
import type { AnatomicalEntity, SpecimenSubdivision } from "@/types/anatomy";
import { SYSTEM_MAP } from "@/data/systems";
import { getReferencesByIds } from "@/data/references";
import { useAssistant } from "@/store/assistant-store";
import { ProvenanceBadge } from "@/components/ui/ProvenanceBadge";
import { Badge } from "@/components/ui/Badge";
import { AssistantTriggerButton } from "@/components/assistant/AssistantTriggerButton";
import { ViewerSkeleton } from "@/components/ui/Skeleton";
import { SpecimenSubdivisionsList } from "./SpecimenSubdivisionsList";
import { RelationshipGraphCard } from "./RelationshipGraphCard";
import { FemurHierarchyExplorer } from "./FemurHierarchyExplorer";

const SpecimenCanvas = dynamic(
  () => import("@/components/three/specimens/SpecimenCanvas").then((m) => m.SpecimenCanvas),
  { ssr: false, loading: () => <ViewerSkeleton label="Loading 3D specimen..." /> }
);

export function SpecimenDetailView({ specimen }: { specimen: AnatomicalEntity }) {
  const { updateContext } = useAssistant();
  const [activeSub, setActiveSub] = useState<SpecimenSubdivision | null>(null);
  const [femurMode, setFemurMode] = useState<
    "macro" | "cross_section" | "osteon" | "cells" | "matrix"
  >("macro");

  const systemMeta = SYSTEM_MAP[specimen.system];
  const references = getReferencesByIds(specimen.referenceIds);

  useEffect(() => {
    updateContext({
      selectedSpecimenId: specimen.id,
      selectedSpecimenName: specimen.canonicalName,
      activeSystem: specimen.system,
      currentRoute: `/specimens/${specimen.id}`,
    });
  }, [specimen, updateContext]);

  const microOverride =
    specimen.id === "femur" &&
    (femurMode === "osteon" || femurMode === "cells" || femurMode === "matrix")
      ? femurMode
      : null;

  return (
    <div className="space-y-8">
      {/* Breadcrumb & Header */}
      <div className="flex flex-col gap-4 border-b border-corvant-border pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link
            href="/specimens"
            className="inline-flex items-center gap-1.5 text-xs text-corvant-muted hover:text-corvant-cyan"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Specimens
          </Link>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: systemMeta?.colorHex ?? "#22d3ee" }}
            />
            <Link
              href={`/systems/${systemMeta?.slug ?? specimen.system}`}
              className="text-xs font-medium uppercase tracking-[0.14em] text-corvant-cyan hover:underline"
            >
              {systemMeta?.name ?? specimen.system}
            </Link>
            <Badge variant="outline">{specimen.classification}</Badge>
          </div>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-corvant-text sm:text-4xl">
            {specimen.canonicalName}
          </h1>
          {specimen.latinName && (
            <p className="mt-0.5 text-sm italic text-corvant-muted">
              Terminologia Anatomica: {specimen.latinName}
            </p>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <ProvenanceBadge
              kind={specimen.provenance.kind}
              validated={specimen.provenance.validated}
            />
            {specimen.synonyms.length > 0 && (
              <span className="text-[11px] text-corvant-muted">
                Also known as: {specimen.synonyms.join(", ")}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href={`/atlas?structure=${specimen.id}`}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-corvant-border bg-corvant-panel px-3.5 text-xs font-medium text-corvant-text hover:border-corvant-cyan/45 hover:text-corvant-cyan"
          >
            <Compass className="h-3.5 w-3.5" />
            Locate in Full Atlas
          </Link>
          {specimen.microscopicChainId && (
            <Link
              href={`/microscopic?chain=${specimen.microscopicChainId}`}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-corvant-cyan/40 bg-corvant-cyan/12 px-3.5 text-xs font-medium text-corvant-cyan hover:bg-corvant-cyan/22"
            >
              <Microscope className="h-3.5 w-3.5" />
              Microscopic Explorer
            </Link>
          )}
          <AssistantTriggerButton
            context={{
              selectedSpecimenId: specimen.id,
              selectedSpecimenName: specimen.canonicalName,
              activeSystem: specimen.system,
            }}
            prefillQuestion={`Explain the structure and function of the ${specimen.canonicalName}.`}
          />
        </div>
      </div>

      {/* 3D Interactive Specimen Viewport + Landmarks */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <SpecimenCanvas
            specimenId={specimen.id}
            system={specimen.system}
            proceduralKey={specimen.modelAssetRef.proceduralKey}
            provenanceKind={specimen.provenance.kind}
            validated={specimen.provenance.validated}
            defaultCameraPosition={specimen.modelAssetRef.defaultCameraPosition}
            defaultTarget={specimen.modelAssetRef.defaultTarget}
            supportsCrossSection={Boolean(specimen.modelAssetRef.supportsCrossSection)}
            highlightedSubdivision={activeSub?.id ?? null}
            focusTarget={activeSub?.focusTarget ?? null}
            focusOffset={activeSub?.cameraOffset ?? null}
            microOverrideMode={microOverride}
          />
          <SpecimenSubdivisionsList
            subdivisions={specimen.subdivisions}
            activeId={activeSub?.id ?? null}
            onSelect={setActiveSub}
          />
        </div>

        <div className="space-y-4">
          <RelationshipGraphCard specimenId={specimen.id} />
          <div className="rounded-xl border border-corvant-border bg-corvant-surface/85 p-5 text-xs">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-corvant-cyan">
              Quick Facts
            </h3>
            <dl className="mt-3 space-y-2.5">
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-corvant-muted">
                  Body Region
                </dt>
                <dd className="capitalize text-corvant-text">
                  {specimen.bodyRegion.replace("_", " ")}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-corvant-muted">
                  Atlas Layers
                </dt>
                <dd className="text-corvant-text">
                  {specimen.layerNumbers.map((l) => `Layer ${String(l).padStart(2, "0")}`).join(", ")}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-corvant-muted">
                  Asset Source
                </dt>
                <dd className="text-corvant-muted">{specimen.provenance.source}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Femur 8-Level Reference Hierarchy */}
      {specimen.id === "femur" && (
        <FemurHierarchyExplorer
          onSelectViewMode={(mode) => {
            setFemurMode(mode);
            setActiveSub(null);
          }}
        />
      )}

      {/* Structured 14-Field Scientific Content Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <InfoSection title="Location" content={specimen.location} />
        <InfoSection title="Description" content={specimen.description} />
        <InfoSection title="Structural Composition" content={specimen.structuralComposition} />
        <InfoSection title="Biological Function" content={specimen.biologicalFunction} />
        <InfoSection title="Internal Anatomy" content={specimen.internalAnatomy} />
        <div className="rounded-xl border border-corvant-border bg-corvant-surface/85 p-5">
          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-corvant-cyan">
            Relevant Tissues
          </h3>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {specimen.relevantTissues.map((t) => (
              <span
                key={t}
                className="rounded-full border border-corvant-border bg-corvant-bg px-2.5 py-1 text-[11px] text-corvant-text/90"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <InfoSection
          title="Blood Supply"
          content={
            specimen.bloodSupply ??
            "Not applicable / no direct gross arterial supply at this organizational scale."
          }
        />
        <InfoSection
          title="Nerve Supply (Innervation)"
          content={
            specimen.innervation ??
            "Not applicable / no direct gross innervation recorded for this structure."
          }
        />
      </div>

      {/* Microscopic summary */}
      {specimen.microscopicSummary && (
        <div className="rounded-xl border border-corvant-cyan/25 bg-corvant-cyan/5 p-5">
          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-corvant-cyan">
            Microscopic Organization
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-corvant-text/90">
            {specimen.microscopicSummary}
          </p>
        </div>
      )}

      {/* Scientific References */}
      <div className="rounded-xl border border-corvant-border bg-corvant-surface/85 p-5">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-corvant-cyan" />
          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-corvant-text">
            Scientific References
          </h3>
        </div>
        <ul className="mt-3 space-y-2 text-xs text-corvant-muted">
          {references.map((ref) => (
            <li key={ref.id} className="leading-relaxed">
              <strong className="text-corvant-text">{ref.title}</strong> — {ref.authorsOrOrganization} ({ref.editionOrYear})
              {ref.publisher ? `, ${ref.publisher}` : ""}.
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function InfoSection({ title, content }: { title: string; content: string }) {
  return (
    <div className="rounded-xl border border-corvant-border bg-corvant-surface/85 p-5">
      <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-corvant-cyan">
        {title}
      </h3>
      <p className="mt-2 text-xs leading-relaxed text-corvant-text/90">{content}</p>
    </div>
  );
}
