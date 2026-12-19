"use client";

import React from "react";

export function SkullMesh() {
  return (
    <group name="skull-specimen">
      <mesh position={[0, 0.05, -0.01]} scale={[0.9, 1.06, 1.02]}>
        <sphereGeometry args={[0.165, 28, 22]} />
        <meshStandardMaterial color="#e5decb" roughness={0.58} />
      </mesh>
      {/* Orbits */}
      {[-0.058, 0.058].map((x, i) => (
        <mesh key={`orb-${i}`} position={[x, 0.03, 0.145]}>
          <sphereGeometry args={[0.035, 16, 14]} />
          <meshStandardMaterial color="#0b111c" roughness={0.95} />
        </mesh>
      ))}
      {/* Mandible */}
      <mesh position={[0, -0.105, 0.055]} scale={[1.15, 0.56, 0.92]}>
        <boxGeometry args={[0.145, 0.11, 0.13]} />
        <meshStandardMaterial color="#dad2bf" roughness={0.62} />
      </mesh>
    </group>
  );
}

export function VertebraMesh() {
  return (
    <group name="vertebra-specimen">
      <mesh position={[0, 0, 0.06]}>
        <cylinderGeometry args={[0.095, 0.098, 0.09, 22]} />
        <meshStandardMaterial color="#e5decb" roughness={0.58} />
      </mesh>
      <mesh position={[0, 0, -0.03]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.072, 0.022, 12, 20]} />
        <meshStandardMaterial color="#d9d1bc" roughness={0.6} />
      </mesh>
      {/* Spinous process */}
      <mesh position={[0, -0.02, -0.15]} rotation={[0.4, 0, 0]}>
        <boxGeometry args={[0.028, 0.04, 0.16]} />
        <meshStandardMaterial color="#dfd8c5" roughness={0.6} />
      </mesh>
      {/* Transverse processes */}
      {[-1, 1].map((side) => (
        <mesh key={`tp-${side}`} position={[side * 0.125, 0.01, -0.04]} rotation={[0, side * 0.25, Math.PI / 2]}>
          <cylinderGeometry args={[0.02, 0.026, 0.12, 12]} />
          <meshStandardMaterial color="#dfd8c5" roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

export function RibCageMesh() {
  return (
    <group name="ribcage-specimen">
      <mesh position={[0, 0.02, 0.14]}>
        <boxGeometry args={[0.048, 0.28, 0.018]} />
        <meshStandardMaterial color="#e8e1cf" roughness={0.58} />
      </mesh>
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh key={`rc-${i}`} position={[0, 0.16 - i * 0.052, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.22, 0.76, 1]}>
          <torusGeometry args={[0.15 + Math.sin((i / 7) * Math.PI) * 0.045, 0.01, 10, 32]} />
          <meshStandardMaterial color="#e2dac6" roughness={0.58} />
        </mesh>
      ))}
    </group>
  );
}

export function PelvisMesh() {
  return (
    <group name="pelvis-specimen">
      <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1.3, 0.72, 1]}>
        <torusGeometry args={[0.16, 0.036, 14, 28]} />
        <meshStandardMaterial color="#e4ddcb" roughness={0.58} />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={`il-${side}`} position={[side * 0.18, 0.08, -0.02]} rotation={[0, side * 0.35, -side * 0.25]}>
          <boxGeometry args={[0.14, 0.18, 0.03]} />
          <meshStandardMaterial color="#ded7c3" roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

export function GenericLongBoneMesh({ scaleY = 1 }: { scaleY?: number }) {
  return (
    <group scale={[1, scaleY, 1]}>
      <mesh>
        <cylinderGeometry args={[0.035, 0.038, 0.44, 18]} />
        <meshStandardMaterial color="#e5decb" roughness={0.56} />
      </mesh>
      <mesh position={[0, 0.24, 0]}>
        <sphereGeometry args={[0.062, 18, 16]} />
        <meshStandardMaterial color="#ece6d8" roughness={0.42} />
      </mesh>
      <mesh position={[0, -0.24, 0]} scale={[1.35, 0.8, 0.95]}>
        <sphereGeometry args={[0.056, 18, 16]} />
        <meshStandardMaterial color="#ece6d8" roughness={0.42} />
      </mesh>
    </group>
  );
}

export function ClavicleMesh() {
  return (
    <mesh rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.022, 0.026, 0.38, 16]} />
      <meshStandardMaterial color="#e5decb" roughness={0.54} />
    </mesh>
  );
}

export function ScapulaMesh() {
  return (
    <group>
      <mesh rotation={[0, 0, 0.2]}>
        <coneGeometry args={[0.16, 0.28, 3]} />
        <meshStandardMaterial color="#e4ddcb" roughness={0.58} />
      </mesh>
      <mesh position={[0, 0.06, 0.03]} rotation={[0, 0, 0.35]}>
        <boxGeometry args={[0.22, 0.032, 0.04]} />
        <meshStandardMaterial color="#d8d0bc" roughness={0.6} />
      </mesh>
    </group>
  );
}

export function JointCapsuleMesh({ color = "#7dd3fc" }: { color?: string }) {
  return (
    <group>
      <mesh position={[0, 0.16, 0]}>
        <cylinderGeometry args={[0.048, 0.052, 0.2, 18]} />
        <meshStandardMaterial color="#e2ddd0" roughness={0.55} />
      </mesh>
      <mesh position={[0, -0.16, 0]}>
        <cylinderGeometry args={[0.048, 0.044, 0.2, 18]} />
        <meshStandardMaterial color="#e2ddd0" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.072, 0.02, 12, 24]} />
        <meshStandardMaterial color={color} transparent opacity={0.72} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.064, 18, 14]} />
        <meshStandardMaterial color="#bae6fd" transparent opacity={0.35} roughness={0.2} />
      </mesh>
    </group>
  );
}
