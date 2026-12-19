"use client";

import React from "react";

export function PancreasMesh() {
  return (
    <group name="pancreas-specimen">
      <mesh position={[-0.14, -0.02, 0]} scale={[1.1, 1.0, 0.65]}>
        <sphereGeometry args={[0.075, 18, 14]} />
        <meshStandardMaterial color="#e0aa68" roughness={0.55} />
      </mesh>
      <mesh position={[0.04, 0.02, 0]} rotation={[0, 0, Math.PI / 2 - 0.15]}>
        <capsuleGeometry args={[0.042, 0.26, 12, 16]} />
        <meshStandardMaterial color="#e8b878" roughness={0.55} />
      </mesh>
    </group>
  );
}

export function SpleenMesh() {
  return (
    <mesh scale={[0.85, 1.32, 0.72]} rotation={[0, 0, 0.2]}>
      <sphereGeometry args={[0.135, 22, 18]} />
      <meshStandardMaterial color="#59a87a" roughness={0.44} />
    </mesh>
  );
}

export function ThyroidMesh() {
  return (
    <group name="thyroid-specimen">
      <mesh position={[-0.095, 0, 0]} scale={[0.75, 1.4, 0.7]}>
        <sphereGeometry args={[0.085, 18, 16]} />
        <meshStandardMaterial color="#8b72be" roughness={0.42} />
      </mesh>
      <mesh position={[0.095, 0, 0]} scale={[0.75, 1.4, 0.7]}>
        <sphereGeometry args={[0.085, 18, 16]} />
        <meshStandardMaterial color="#8b72be" roughness={0.42} />
      </mesh>
      <mesh position={[0, -0.015, 0.02]}>
        <boxGeometry args={[0.11, 0.055, 0.036]} />
        <meshStandardMaterial color="#7a5fb0" roughness={0.45} />
      </mesh>
    </group>
  );
}

export function SkinBlockMesh() {
  return (
    <group name="skin-block-specimen">
      {/* Epidermis */}
      <mesh position={[0, 0.13, 0]}>
        <boxGeometry args={[0.38, 0.055, 0.3]} />
        <meshStandardMaterial color="#d4ab82" roughness={0.62} />
      </mesh>
      {/* Dermis */}
      <mesh position={[0, 0.01, 0]}>
        <boxGeometry args={[0.38, 0.18, 0.3]} />
        <meshStandardMaterial color="#c47c6d" roughness={0.58} />
      </mesh>
      {/* Hypodermis */}
      <mesh position={[0, -0.14, 0]}>
        <boxGeometry args={[0.38, 0.11, 0.3]} />
        <meshStandardMaterial color="#e6c45c" roughness={0.68} />
      </mesh>
      {/* Hair shafts */}
      {[-0.09, 0.07].map((x, i) => (
        <mesh key={`hair-${i}`} position={[x, 0.14, 0.04]} rotation={[0, 0, 0.1]}>
          <cylinderGeometry args={[0.008, 0.005, 0.28, 8]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
      ))}
    </group>
  );
}

export function AlveolusMesh() {
  const offsets: Array<[number, number, number]> = [
    [0, 0.08, 0],
    [-0.09, 0.0, 0.04],
    [0.09, 0.0, -0.02],
    [0, -0.08, 0.06],
    [-0.05, 0.02, -0.09],
    [0.06, -0.06, -0.08],
  ];
  return (
    <group name="alveolus-specimen">
      {offsets.map((pos, i) => (
        <mesh key={`alv-${i}`} position={pos}>
          <sphereGeometry args={[0.072, 18, 16]} />
          <meshStandardMaterial color="#93c5fd" transparent opacity={0.78} roughness={0.32} />
        </mesh>
      ))}
      <mesh rotation={[0.4, 0.3, 0]}>
        <torusGeometry args={[0.145, 0.012, 10, 28]} />
        <meshStandardMaterial color="#dc4a4a" />
      </mesh>
      <mesh rotation={[-0.5, 0.8, 0.2]}>
        <torusGeometry args={[0.138, 0.011, 10, 28]} />
        <meshStandardMaterial color="#3b82f6" />
      </mesh>
    </group>
  );
}

export function NephronMesh() {
  return (
    <group name="nephron-specimen">
      {/* Glomerulus / Bowman's capsule */}
      <mesh position={[-0.14, 0.12, 0]}>
        <sphereGeometry args={[0.068, 18, 16]} />
        <meshStandardMaterial color="#dc4a4a" />
      </mesh>
      <mesh position={[-0.14, 0.12, 0]}>
        <sphereGeometry args={[0.085, 18, 16]} />
        <meshStandardMaterial color="#fde68a" transparent opacity={0.45} />
      </mesh>
      {/* Loop of Henle */}
      <mesh position={[0, -0.05, 0]}>
        <torusGeometry args={[0.085, 0.016, 10, 24, Math.PI]} />
        <meshStandardMaterial color="#22d3ee" />
      </mesh>
      <mesh position={[-0.085, 0.03, 0]}>
        <cylinderGeometry args={[0.016, 0.016, 0.18, 10]} />
        <meshStandardMaterial color="#38bdf8" />
      </mesh>
      <mesh position={[0.085, 0.03, 0]}>
        <cylinderGeometry args={[0.016, 0.016, 0.18, 10]} />
        <meshStandardMaterial color="#14b8a6" />
      </mesh>
      {/* Collecting duct */}
      <mesh position={[0.16, 0, 0]}>
        <cylinderGeometry args={[0.022, 0.024, 0.36, 12]} />
        <meshStandardMaterial color="#f59e0b" />
      </mesh>
    </group>
  );
}

export function BladderMesh() {
  return (
    <group name="bladder-specimen">
      <mesh scale={[1.1, 0.9, 0.92]}>
        <sphereGeometry args={[0.13, 22, 18]} />
        <meshStandardMaterial color="#b0708e" roughness={0.48} />
      </mesh>
      <mesh position={[0, -0.14, 0]}>
        <cylinderGeometry args={[0.02, 0.018, 0.12, 12]} />
        <meshStandardMaterial color="#9c607c" />
      </mesh>
    </group>
  );
}
