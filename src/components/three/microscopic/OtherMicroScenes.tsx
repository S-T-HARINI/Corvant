"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { prefersReducedMotion } from "@/lib/assets/webgl-support";
import { AlveolusMesh, SkinBlockMesh } from "@/components/three/specimens/OrgansGlandsMeshes";
import { NeuronMesh } from "@/components/three/specimens/MuscularNervousMeshes";

export function NervousMicroScene({ sceneKey }: { sceneKey: string }) {
  const ref = useRef<Group | null>(null);
  useFrame(() => {
    if (!ref.current || prefersReducedMotion()) return;
    ref.current.rotation.y += 0.004;
  });

  if (sceneKey === "nerve-fascicle") {
    return (
      <group ref={ref} rotation={[0.35, 0, Math.PI / 2]}>
        <mesh>
          <cylinderGeometry args={[0.22, 0.22, 0.5, 24, 1, true]} />
          <meshStandardMaterial color="#fde68a" transparent opacity={0.35} side={2} />
        </mesh>
        {[
          [0, 0],
          [0.095, 0.05],
          [-0.095, 0.05],
          [0, -0.1],
        ].map(([x, z], i) => (
          <mesh key={`nf-${i}`} position={[x, 0, z]}>
            <cylinderGeometry args={[0.052, 0.052, 0.54, 16]} />
            <meshStandardMaterial color="#eab308" roughness={0.42} />
          </mesh>
        ))}
      </group>
    );
  }
  return <NeuronMesh />;
}

export function SkinMicroScene({ sceneKey }: { sceneKey: string }) {
  const ref = useRef<Group | null>(null);
  useFrame((_, delta) => {
    if (!ref.current || prefersReducedMotion()) return;
    ref.current.rotation.y += delta * 0.14;
  });

  if (sceneKey === "skin-layers") return <SkinBlockMesh />;

  // Representative keratinocyte & organelles
  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[0.26, 26, 22]} />
        <meshStandardMaterial color="#c9a581" transparent opacity={0.28} roughness={0.4} />
      </mesh>
      {/* Nucleus */}
      <mesh position={[0, 0.02, 0]}>
        <sphereGeometry args={[0.1, 22, 18]} />
        <meshStandardMaterial color="#6366f1" roughness={0.35} />
      </mesh>
      {/* Mitochondria */}
      {[
        [0.14, -0.06, 0.08],
        [-0.14, 0.07, 0.07],
        [0.06, 0.13, -0.09],
      ].map((pos, i) => (
        <mesh key={`mito-${i}`} position={pos as [number, number, number]} rotation={[0.5, 0.8, 0.3]}>
          <capsuleGeometry args={[0.022, 0.055, 8, 12]} />
          <meshStandardMaterial color="#f59e0b" />
        </mesh>
      ))}
      {/* Golgi */}
      <mesh position={[-0.08, -0.1, 0.06]} scale={[1.4, 0.5, 0.6]}>
        <sphereGeometry args={[0.06, 14, 12]} />
        <meshStandardMaterial color="#14b8a6" />
      </mesh>
    </group>
  );
}

export function RespiratoryMicroScene({ sceneKey }: { sceneKey: string }) {
  if (sceneKey === "resp-bronchiole") {
    return (
      <group>
        <mesh position={[0, 0.12, 0]}>
          <cylinderGeometry args={[0.06, 0.048, 0.28, 18]} />
          <meshStandardMaterial color="#6ba4d4" roughness={0.45} />
        </mesh>
        <mesh position={[-0.1, -0.08, 0]} rotation={[0, 0, -0.65]}>
          <cylinderGeometry args={[0.04, 0.032, 0.26, 16]} />
          <meshStandardMaterial color="#93c5fd" />
        </mesh>
        <mesh position={[0.1, -0.08, 0]} rotation={[0, 0, 0.65]}>
          <cylinderGeometry args={[0.04, 0.032, 0.26, 16]} />
          <meshStandardMaterial color="#93c5fd" />
        </mesh>
      </group>
    );
  }
  return <AlveolusMesh />;
}
