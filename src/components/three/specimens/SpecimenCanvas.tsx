"use client";

import React, { Suspense, useState } from "react";
import { RotateCcw, Scissors } from "lucide-react";
import { WebGLCanvasWrapper } from "@/components/three/WebGLCanvasWrapper";
import { LightingRig } from "@/components/three/LightingRig";
import { CameraController } from "@/components/three/CameraController";
import { ProceduralSpecimenMesh } from "./ProceduralSpecimenMesh";
import { FemurMicroLevelMesh } from "./FemurMicroLevelMesh";
import { ProvenanceBadge } from "@/components/ui/ProvenanceBadge";
import { ViewerSkeleton } from "@/components/ui/Skeleton";
import { Button } from "@/components/ui/Button";
import type { AssetProvenanceKind } from "@/types/anatomy";

export interface SpecimenCanvasProps {
  proceduralKey: string;
  provenanceKind: AssetProvenanceKind;
  validated?: boolean;
  defaultCameraPosition?: [number, number, number];
  defaultTarget?: [number, number, number];
  supportsCrossSection?: boolean;
  highlightedSubdivision?: string | null;
  focusTarget?: [number, number, number] | null;
  focusOffset?: [number, number, number] | null;
  microOverrideMode?: "osteon" | "cells" | "matrix" | null;
  heightClass?: string;
}

export function SpecimenCanvas({
  proceduralKey,
  provenanceKind,
  validated = false,
  defaultCameraPosition = [0.28, 0.14, 0.72],
  defaultTarget = [0, 0, 0],
  supportsCrossSection = false,
  highlightedSubdivision = null,
  focusTarget = null,
  focusOffset = null,
  microOverrideMode = null,
  heightClass = "h-[420px] sm:h-[480px]",
}: SpecimenCanvasProps) {
  const [crossSection, setCrossSection] = useState(false);
  const [resetTick, setResetTick] = useState(0);

  const desiredTarget: [number, number, number] = focusTarget ?? defaultTarget;
  const desiredPos: [number, number, number] = focusTarget
    ? [
        focusTarget[0] + (focusOffset?.[0] ?? 0.22),
        focusTarget[1] + (focusOffset?.[1] ?? 0.08),
        focusTarget[2] + (focusOffset?.[2] ?? 0.36),
      ]
    : defaultCameraPosition;

  const revision = resetTick + (focusTarget ? Math.round((focusTarget[0] + focusTarget[1]) * 1000) + 1 : 0);

  return (
    <div className={`relative w-full overflow-hidden rounded-2xl border border-corvant-border bg-corvant-bg ${heightClass}`}>
      <Suspense fallback={<ViewerSkeleton label="Loading 3D specimen viewport..." />}>
        <WebGLCanvasWrapper
          cameraPosition={defaultCameraPosition}
          fov={42}
          localClippingEnabled={false}
          ariaLabel="Interactive 3D anatomical specimen viewport"
        >
          <LightingRig showFloor={false} />
          <CameraController
            desiredPosition={desiredPos}
            desiredTarget={desiredTarget}
            revision={revision}
            minDistance={0.18}
            maxDistance={2.8}
          />
          {microOverrideMode ? (
            <FemurMicroLevelMesh mode={microOverrideMode} />
          ) : (
            <ProceduralSpecimenMesh
              proceduralKey={proceduralKey}
              crossSection={crossSection}
              highlightedSubdivision={highlightedSubdivision}
            />
          )}
        </WebGLCanvasWrapper>
      </Suspense>

      <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-2">
        <div className="pointer-events-auto">
          <ProvenanceBadge kind={provenanceKind} validated={validated} />
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-3 inset-x-3 flex items-center justify-between gap-2">
        <p className="hidden rounded-full border border-corvant-border bg-corvant-bg/80 px-3 py-1 text-[10px] text-corvant-muted backdrop-blur sm:block">
          Drag to rotate · Scroll to zoom · Right-drag to pan
        </p>
        <div className="pointer-events-auto ml-auto flex items-center gap-2">
          {supportsCrossSection && !microOverrideMode && (
            <Button
              size="sm"
              variant={crossSection ? "primary" : "secondary"}
              onClick={() => setCrossSection((v) => !v)}
            >
              <Scissors className="h-3.5 w-3.5" />
              {crossSection ? "Cutaway Active" : "Cross-Section"}
            </Button>
          )}
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setResetTick((t) => t + 1)}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset View
          </Button>
        </div>
      </div>
    </div>
  );
}
