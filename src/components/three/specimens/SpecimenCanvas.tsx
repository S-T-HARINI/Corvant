"use client";

import React, { Suspense, useEffect, useState } from "react";
import * as THREE from "three";
import { RotateCcw, Scissors } from "lucide-react";
import { WebGLCanvasWrapper } from "@/components/three/WebGLCanvasWrapper";
import { LightingRig } from "@/components/three/LightingRig";
import { CameraController } from "@/components/three/CameraController";
import { ProceduralSpecimenMesh } from "./ProceduralSpecimenMesh";
import { FemurMicroLevelMesh } from "./FemurMicroLevelMesh";
import { loadGLTFAsset } from "@/lib/assets/gltf-loader";
import { getZAnatomyObjectName } from "@/lib/assets/zanatomy-alignment";
import {
  getZAnatomySystemForSpecimen,
  matchZAnatomyToSpecimenId,
} from "@/lib/assets/zanatomy-mapper";
import { ProvenanceBadge } from "@/components/ui/ProvenanceBadge";
import { ViewerSkeleton } from "@/components/ui/Skeleton";
import { Button } from "@/components/ui/Button";
import type { AssetProvenanceKind } from "@/types/anatomy";

function ZAnatomyExtractedSpecimen({
  specimenId,
  system,
  onStatus,
}: {
  specimenId: string;
  system: string;
  onStatus: (found: boolean) => void;
}) {
  const [group, setGroup] = useState<THREE.Group | null>(null);

  useEffect(() => {
    let active = true;
    const targetInfo = getZAnatomySystemForSpecimen(system, specimenId);
    if (!targetInfo) {
      onStatus(false);
      return;
    }

    loadGLTFAsset(targetInfo.url).then((gltf) => {
      if (!active || !gltf) {
        onStatus(false);
        return;
      }

      const matches: THREE.Mesh[] = [];
      gltf.scene.updateMatrixWorld(true);
      gltf.scene.traverse((obj) => {
        if (!(obj instanceof THREE.Mesh)) return;
        const zaName = getZAnatomyObjectName(obj);
        const matchedId = matchZAnatomyToSpecimenId(zaName);
        if (matchedId === specimenId) {
          matches.push(obj);
        }
      });

      if (matches.length === 0) {
        onStatus(false);
        return;
      }

      const container = new THREE.Group();
      const matList: THREE.MeshStandardMaterial[] = [];

      for (const src of matches) {
        const clone = src.clone();
        clone.geometry = src.geometry;
        src.matrixWorld.decompose(clone.position, clone.quaternion, clone.scale);

        const baseMat = (
          Array.isArray(src.material) ? src.material[0] : src.material
        ) as THREE.MeshStandardMaterial;

        const mat = new THREE.MeshStandardMaterial({
          color:
            system === "nervous"
              ? "#efd160"
              : system === "cardiovascular"
              ? "#dc3545"
              : system === "muscular"
              ? "#a8383b"
              : system === "skeletal"
              ? "#e8e0cc"
              : baseMat?.color?.clone() ?? "#c88462",
          roughness: system === "cardiovascular" ? 0.3 : 0.45,
          metalness: 0.05,
          side: THREE.DoubleSide,
        });
        clone.material = mat;
        matList.push(mat);
        container.add(clone);
      }

      // Normalize extracted specimen to fit nicely inside viewport
      const box = new THREE.Box3().setFromObject(container);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);
      const maxDim = Math.max(0.001, size.x, size.y, size.z);
      const normScale = 0.56 / maxDim;

      const wrapper = new THREE.Group();
      container.position.set(-center.x, -center.y, -center.z);
      wrapper.add(container);
      wrapper.scale.setScalar(normScale);

      setGroup(wrapper);
      onStatus(true);
    });

    return () => {
      active = false;
    };
  }, [specimenId, system, onStatus]);

  if (!group) return null;
  return <primitive object={group} />;
}

export interface SpecimenCanvasProps {
  specimenId?: string;
  system?: string;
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
  specimenId,
  system,
  proceduralKey,
  provenanceKind,
  validated = false,
  defaultCameraPosition = [0.28, 0.14, 0.85],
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
  const [hasRealMesh, setHasRealMesh] = useState<boolean>(false);

  const tryRealZAnatomy =
    Boolean(specimenId && system) &&
    !crossSection &&
    !microOverrideMode &&
    !highlightedSubdivision;

  const desiredTarget: [number, number, number] = focusTarget ?? defaultTarget;
  const desiredPos: [number, number, number] = focusTarget
    ? [
        focusTarget[0] + (focusOffset?.[0] ?? 0.22),
        focusTarget[1] + (focusOffset?.[1] ?? 0.08),
        focusTarget[2] + (focusOffset?.[2] ?? 0.36),
      ]
    : defaultCameraPosition;

  const revision =
    resetTick +
    (focusTarget ? Math.round((focusTarget[0] + focusTarget[1]) * 1000) + 1 : 0);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-corvant-border bg-corvant-bg ${heightClass}`}
    >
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
          ) : tryRealZAnatomy ? (
            <>
              <ZAnatomyExtractedSpecimen
                specimenId={specimenId!}
                system={system!}
                onStatus={setHasRealMesh}
              />
              {!hasRealMesh && (
                <ProceduralSpecimenMesh
                  proceduralKey={proceduralKey}
                  crossSection={crossSection}
                  highlightedSubdivision={highlightedSubdivision}
                />
              )}
            </>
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
          <ProvenanceBadge
            kind={tryRealZAnatomy && hasRealMesh ? "licensed_dataset" : provenanceKind}
            validated={tryRealZAnatomy && hasRealMesh ? true : validated}
          />
        </div>
        {tryRealZAnatomy && hasRealMesh && (
          <span className="rounded-full border border-teal-500/35 bg-teal-500/15 px-2.5 py-0.5 text-[10px] text-teal-300 backdrop-blur">
            Z-Anatomy Real Mesh
          </span>
        )}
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
