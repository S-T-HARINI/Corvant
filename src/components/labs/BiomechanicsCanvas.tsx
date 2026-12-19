"use client";

import React from "react";
import { WebGLCanvasWrapper } from "@/components/three/WebGLCanvasWrapper";
import { LightingRig } from "@/components/three/LightingRig";
import { CameraController } from "@/components/three/CameraController";
import type { MovementPlane } from "@/types/simulation";

function PlaneGuide({ plane, active }: { plane: MovementPlane; active: boolean }) {
  if (!active) return null;
  const rotation: [number, number, number] =
    plane === "sagittal" ? [0, Math.PI / 2, 0] : plane === "coronal" ? [0, 0, 0] : [Math.PI / 2, 0, 0];
  return (
    <mesh rotation={rotation}>
      <planeGeometry args={[1.2, 1.2]} />
      <meshBasicMaterial color="#22d3ee" transparent opacity={0.1} side={2} depthWrite={false} />
    </mesh>
  );
}

export function BiomechanicsCanvas({
  jointId,
  flexionDeg,
  abductionDeg,
  showPlanes,
}: {
  jointId: string;
  flexionDeg: number;
  abductionDeg: number;
  showPlanes: Record<MovementPlane, boolean>;
}) {
  const flexRad = (flexionDeg * Math.PI) / 180;
  const abdRad = (abductionDeg * Math.PI) / 180;

  return (
    <WebGLCanvasWrapper
      cameraPosition={[0.9, 0.25, 1.2]}
      fov={40}
      localClippingEnabled={false}
      ariaLabel={`3D biomechanics joint rig: ${jointId}`}
    >
      <LightingRig showFloor={false} />
      <CameraController
        desiredPosition={[0.9, 0.25, 1.2]}
        desiredTarget={[0, 0, 0]}
        revision={jointId.length}
        minDistance={0.5}
        maxDistance={3.2}
      />

      <PlaneGuide plane="sagittal" active={showPlanes.sagittal} />
      <PlaneGuide plane="coronal" active={showPlanes.coronal} />
      <PlaneGuide plane="transverse" active={showPlanes.transverse} />

      {/* Proximal fixed segment */}
      <group position={[0, 0.28, 0]}>
        <mesh>
          <cylinderGeometry args={[0.042, 0.048, 0.52, 18]} />
          <meshStandardMaterial color="#e2ddd0" roughness={0.55} />
        </mesh>
        {/* Agonist muscle belly */}
        <mesh position={[jointId === "knee" ? 0 : 0.065, 0, jointId === "knee" ? -0.065 : 0.04]} scale={[0.8, 1.4, 0.8]}>
          <sphereGeometry args={[0.052, 16, 14]} />
          <meshStandardMaterial color="#c45c5c" emissive={Math.abs(flexionDeg) > 40 ? "#7f1d1d" : "#000000"} emissiveIntensity={0.4} />
        </mesh>
      </group>

      {/* Joint pivot */}
      <mesh>
        <sphereGeometry args={[0.062, 20, 18]} />
        <meshStandardMaterial color="#7dd3fc" transparent opacity={0.78} roughness={0.25} />
      </mesh>

      {/* Distal articulated segment clamped to anatomical ROM */}
      <group
        rotation={
          jointId === "shoulder"
            ? [-flexRad, 0, abdRad]
            : jointId === "knee"
            ? [flexRad, 0, 0]
            : [-flexRad, 0, 0]
        }
      >
        <mesh position={[0, -0.26, 0]}>
          <cylinderGeometry args={[0.038, 0.032, 0.5, 18]} />
          <meshStandardMaterial color="#d8d1be" roughness={0.55} />
        </mesh>
        <mesh position={[0, -0.52, 0]}>
          <sphereGeometry args={[0.042, 14, 14]} />
          <meshStandardMaterial color="#22d3ee" />
        </mesh>
      </group>
    </WebGLCanvasWrapper>
  );
}
