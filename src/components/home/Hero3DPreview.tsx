"use client";

import React, { useCallback, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { WebGLCanvasWrapper } from "@/components/three/WebGLCanvasWrapper";
import { LightingRig } from "@/components/three/LightingRig";
import { ZAnatomySystemLayer } from "@/components/three/layers/ZAnatomySystemLayer";
import { ZANATOMY_MODEL_URLS } from "@/lib/assets/zanatomy-mapper";
import { prefersReducedMotion } from "@/lib/assets/webgl-support";

const NO_CLIP: never[] = [];
const ZERO_OFFSET: [number, number, number] = [0, 0, 0];

function HeroRealisticBody() {
  const ref = useRef<Group | null>(null);
  const noopSelect = useCallback(() => {}, []);
  const noopHover = useCallback(() => {}, []);

  useFrame((_, delta) => {
    if (!ref.current || prefersReducedMotion()) return;
    ref.current.rotation.y += delta * 0.22;
  });

  return (
    <>
      <LightingRig showFloor />
      <group ref={ref} position={[0, 0, 0]}>
        <ZAnatomySystemLayer
          url={ZANATOMY_MODEL_URLS.skeletal}
          styleKey="skeletal"
          visible
          opacity={0.78}
          highlighted={false}
          selectedStructureId={null}
          selectedMeshName={null}
          hoveredMeshName={null}
          isolatedStructureId={null}
          isolatedMeshName={null}
          clippingPlanes={NO_CLIP}
          explodeOffset={ZERO_OFFSET}
          onSelect={noopSelect}
          onHover={noopHover}
        />
        <ZAnatomySystemLayer
          url={ZANATOMY_MODEL_URLS.nervous}
          styleKey="nervous"
          visible
          opacity={1.0}
          highlighted={false}
          selectedStructureId={null}
          selectedMeshName={null}
          hoveredMeshName={null}
          isolatedStructureId={null}
          isolatedMeshName={null}
          clippingPlanes={NO_CLIP}
          explodeOffset={ZERO_OFFSET}
          onSelect={noopSelect}
          onHover={noopHover}
        />
        <ZAnatomySystemLayer
          url={ZANATOMY_MODEL_URLS.cardiovascular}
          styleKey="cardiovascular"
          visible
          opacity={1.0}
          highlighted={false}
          selectedStructureId={null}
          selectedMeshName={null}
          hoveredMeshName={null}
          isolatedStructureId={null}
          isolatedMeshName={null}
          clippingPlanes={NO_CLIP}
          explodeOffset={ZERO_OFFSET}
          onSelect={noopSelect}
          onHover={noopHover}
        />
        <ZAnatomySystemLayer
          url={ZANATOMY_MODEL_URLS.visceral}
          styleKey="visceral"
          visible
          opacity={0.92}
          highlighted={false}
          selectedStructureId={null}
          selectedMeshName={null}
          hoveredMeshName={null}
          isolatedStructureId={null}
          isolatedMeshName={null}
          clippingPlanes={NO_CLIP}
          explodeOffset={ZERO_OFFSET}
          onSelect={noopSelect}
          onHover={noopHover}
        />
      </group>
    </>
  );
}

export function Hero3DPreview() {
  return (
    <div className="relative h-[440px] w-full overflow-hidden rounded-2xl border border-corvant-cyan/25 bg-corvant-bg/90 shadow-cyan-glow sm:h-[540px]">
      <WebGLCanvasWrapper
        cameraPosition={[0, 0.92, 2.55]}
        fov={37}
        localClippingEnabled={false}
        ariaLabel="Rotating realistic 3D human anatomy preview from Z-Anatomy / BodyParts3D"
        fallback={
          <div className="flex h-full items-center justify-center p-6 text-center text-xs text-corvant-muted">
            Interactive 3D preview requires WebGL. Enter the Human Atlas for the accessible 2D diagram fallback.
          </div>
        }
      >
        <HeroRealisticBody />
      </WebGLCanvasWrapper>

      <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 text-[10px] text-corvant-muted">
        <span className="rounded-full border border-corvant-border bg-corvant-bg/85 px-2.5 py-1 backdrop-blur">
          Skeleton · 580+ Nerves · 676+ Vessels · Organs
        </span>
        <span className="rounded-full border border-teal-500/35 bg-teal-500/15 px-2.5 py-1 text-teal-300 backdrop-blur">
          Z-Anatomy / BodyParts3D (CC BY-SA 4.0)
        </span>
      </div>
    </div>
  );
}
