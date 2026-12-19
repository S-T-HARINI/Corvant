"use client";

import React from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { useRef } from "react";
import { prefersReducedMotion } from "@/lib/assets/webgl-support";

export function FemurDetailedMesh({
  crossSection = false,
  highlightedSubdivision = null,
}: {
  crossSection?: boolean;
  highlightedSubdivision?: string | null;
}) {
  const groupRef = useRef<Group | null>(null);

  useFrame((_, delta) => {
    if (!groupRef.current || prefersReducedMotion()) return;
    groupRef.current.rotation.y += delta * 0.08;
  });

  const isHi = (id: string) => highlightedSubdivision === id;
  const boneColor = (id: string, fallback = "#e6dfd0") => (isHi(id) ? "#67e8f9" : fallback);
  const emissive = (id: string) => (isHi(id) ? "#22d3ee" : "#000000");

  return (
    <group ref={groupRef} name="femur-detailed-specimen">
      {/* Diaphysis / Shaft */}
      {crossSection ? (
        <>
          {/* Outer cortical half-shell */}
          <mesh position={[0, -0.02, 0]} rotation={[0, -Math.PI / 2, 0]}>
            <cylinderGeometry args={[0.044, 0.048, 0.44, 24, 1, false, 0, Math.PI]} />
            <meshStandardMaterial
              color={boneColor("femoral-shaft", "#dfd7c5")}
              emissive={emissive("femoral-shaft")}
              emissiveIntensity={isHi("femoral-shaft") ? 0.5 : 0}
              roughness={0.55}
              side={2}
            />
          </mesh>
          {/* Inner endosteal wall / marrow cavity */}
          <mesh position={[0, -0.02, 0]}>
            <cylinderGeometry args={[0.024, 0.026, 0.42, 18]} />
            <meshStandardMaterial color="#b45349" roughness={0.65} />
          </mesh>
          {/* Trabecular cancellous lattice inside proximal/distal ends */}
          <mesh position={[-0.045, 0.25, 0]}>
            <sphereGeometry args={[0.056, 16, 14]} />
            <meshStandardMaterial color="#d49b6a" wireframe roughness={0.7} />
          </mesh>
          <mesh position={[0, -0.27, 0]} scale={[1.4, 0.9, 0.8]}>
            <sphereGeometry args={[0.055, 16, 12]} />
            <meshStandardMaterial color="#d49b6a" wireframe roughness={0.7} />
          </mesh>
        </>
      ) : (
        <mesh position={[0, -0.02, 0]}>
          <cylinderGeometry args={[0.042, 0.048, 0.46, 24]} />
          <meshStandardMaterial
            color={boneColor("femoral-shaft")}
            emissive={emissive("femoral-shaft")}
            emissiveIntensity={isHi("femoral-shaft") ? 0.5 : 0}
            roughness={0.58}
          />
        </mesh>
      )}

      {/* Femoral Neck (~130 deg inclination) */}
      <mesh position={[-0.055, 0.275, 0]} rotation={[0, 0, 0.82]}>
        <cylinderGeometry args={[0.032, 0.038, 0.145, 18]} />
        <meshStandardMaterial
          color={boneColor("femoral-neck", "#e2dac8")}
          emissive={emissive("femoral-neck")}
          emissiveIntensity={isHi("femoral-neck") ? 0.55 : 0}
          roughness={0.55}
        />
      </mesh>

      {/* Femoral Head + articular cartilage sheen */}
      <mesh position={[-0.12, 0.34, 0]}>
        <sphereGeometry args={[0.068, 28, 24]} />
        <meshStandardMaterial
          color={boneColor("femoral-head", "#eef1f4")}
          emissive={emissive("femoral-head")}
          emissiveIntensity={isHi("femoral-head") ? 0.55 : 0}
          roughness={0.28}
          metalness={0.05}
        />
      </mesh>

      {/* Greater Trochanter */}
      <mesh position={[0.058, 0.265, -0.006]} scale={[0.92, 1.25, 0.9]}>
        <sphereGeometry args={[0.052, 18, 16]} />
        <meshStandardMaterial
          color={boneColor("greater-trochanter", "#dfd6c2")}
          emissive={emissive("greater-trochanter")}
          emissiveIntensity={isHi("greater-trochanter") ? 0.55 : 0}
          roughness={0.62}
        />
      </mesh>

      {/* Lesser Trochanter */}
      <mesh position={[-0.025, 0.195, -0.032]} scale={[0.85, 0.9, 0.95]}>
        <sphereGeometry args={[0.028, 14, 12]} />
        <meshStandardMaterial
          color={boneColor("lesser-trochanter", "#d6ccb7")}
          emissive={emissive("lesser-trochanter")}
          emissiveIntensity={isHi("lesser-trochanter") ? 0.55 : 0}
          roughness={0.65}
        />
      </mesh>

      {/* Medial Condyle */}
      <mesh position={[-0.052, -0.295, 0.008]} scale={[0.95, 1.05, 1.25]}>
        <sphereGeometry args={[0.062, 22, 18]} />
        <meshStandardMaterial
          color={boneColor("medial-condyle", "#e9e3d5")}
          emissive={emissive("medial-condyle")}
          emissiveIntensity={isHi("medial-condyle") ? 0.55 : 0}
          roughness={0.42}
        />
      </mesh>

      {/* Lateral Condyle */}
      <mesh position={[0.052, -0.29, 0.006]} scale={[0.92, 1.0, 1.22]}>
        <sphereGeometry args={[0.059, 22, 18]} />
        <meshStandardMaterial
          color={boneColor("lateral-condyle", "#e9e3d5")}
          emissive={emissive("lateral-condyle")}
          emissiveIntensity={isHi("lateral-condyle") ? 0.55 : 0}
          roughness={0.42}
        />
      </mesh>

      {/* Distal Articular Cartilage Cap */}
      <mesh position={[0, -0.34, 0.018]} scale={[1.65, 0.35, 1.05]}>
        <sphereGeometry args={[0.06, 20, 12]} />
        <meshStandardMaterial
          color={boneColor("articular-surfaces", "#bae6fd")}
          emissive={emissive("articular-surfaces")}
          emissiveIntensity={isHi("articular-surfaces") ? 0.6 : 0.1}
          roughness={0.2}
          transparent
          opacity={0.78}
        />
      </mesh>
    </group>
  );
}
