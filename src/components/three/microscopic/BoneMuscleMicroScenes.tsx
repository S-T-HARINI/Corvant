"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { prefersReducedMotion } from "@/lib/assets/webgl-support";
import { FemurDetailedMesh } from "@/components/three/specimens/FemurDetailedMesh";
import { FemurMicroLevelMesh } from "@/components/three/specimens/FemurMicroLevelMesh";

export function BoneMicroScene({ sceneKey }: { sceneKey: string }) {
  if (sceneKey === "bone-macro") return <FemurDetailedMesh crossSection />;
  if (sceneKey === "bone-osteon") return <FemurMicroLevelMesh mode="osteon" />;
  if (sceneKey === "bone-cells") return <FemurMicroLevelMesh mode="cells" />;
  return <FemurMicroLevelMesh mode="matrix" />;
}

export function MuscleMicroScene({ sceneKey }: { sceneKey: string }) {
  const ref = useRef<Group | null>(null);
  useFrame(({ clock }) => {
    if (!ref.current || prefersReducedMotion()) return;
    if (sceneKey === "muscle-sarcomere") {
      ref.current.rotation.y = Math.sin(clock.elapsedTime * 0.4) * 0.2;
    } else {
      ref.current.rotation.y += 0.004;
    }
  });

  if (sceneKey === "muscle-fascicle") {
    return (
      <group ref={ref} rotation={[0.35, 0, Math.PI / 2]}>
        <mesh>
          <cylinderGeometry args={[0.24, 0.24, 0.5, 24, 1, true]} />
          <meshStandardMaterial color="#e6dfd0" transparent opacity={0.4} side={2} />
        </mesh>
        {[
          [0, 0],
          [0.11, 0],
          [-0.11, 0],
          [0.055, 0.095],
          [-0.055, 0.095],
          [0.055, -0.095],
          [-0.055, -0.095],
        ].map(([x, z], i) => (
          <mesh key={`fas-${i}`} position={[x, 0, z]}>
            <cylinderGeometry args={[0.048, 0.048, 0.54, 16]} />
            <meshStandardMaterial color="#b94848" roughness={0.48} />
          </mesh>
        ))}
      </group>
    );
  }

  if (sceneKey === "muscle-fiber") {
    return (
      <group ref={ref} rotation={[0.25, 0, Math.PI / 2]}>
        <mesh>
          <cylinderGeometry args={[0.18, 0.18, 0.62, 24, 1, true]} />
          <meshStandardMaterial color="#fda4af" transparent opacity={0.3} side={2} />
        </mesh>
        {[
          [0, 0],
          [0.085, 0],
          [-0.085, 0],
          [0, 0.085],
          [0, -0.085],
        ].map(([x, z], i) => (
          <mesh key={`myo-${i}`} position={[x, 0, z]}>
            <cylinderGeometry args={[0.032, 0.032, 0.66, 14]} />
            <meshStandardMaterial color="#dc2626" roughness={0.45} />
          </mesh>
        ))}
      </group>
    );
  }

  // Sarcomere
  return (
    <group ref={ref}>
      {/* Z-discs */}
      <mesh position={[-0.38, 0, 0]}>
        <boxGeometry args={[0.025, 0.38, 0.2]} />
        <meshStandardMaterial color="#22d3ee" />
      </mesh>
      <mesh position={[0.38, 0, 0]}>
        <boxGeometry args={[0.025, 0.38, 0.2]} />
        <meshStandardMaterial color="#22d3ee" />
      </mesh>
      {/* Thin actin filaments */}
      {[-0.12, -0.04, 0.04, 0.12].map((y, i) => (
        <React.Fragment key={`act-${i}`}>
          <mesh position={[-0.22, y, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.01, 0.01, 0.3, 10]} />
            <meshStandardMaterial color="#fbbf24" />
          </mesh>
          <mesh position={[0.22, y, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.01, 0.01, 0.3, 10]} />
            <meshStandardMaterial color="#fbbf24" />
          </mesh>
        </React.Fragment>
      ))}
      {/* Thick myosin filaments */}
      {[-0.08, 0, 0.08].map((y, i) => (
        <mesh key={`myos-${i}`} position={[0, y, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.02, 0.02, 0.42, 12]} />
          <meshStandardMaterial color="#c45c5c" />
        </mesh>
      ))}
    </group>
  );
}
