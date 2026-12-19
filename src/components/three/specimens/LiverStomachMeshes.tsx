"use client";

import React from "react";

export function LiverMesh() {
  return (
    <group name="liver-specimen">
      {/* Right lobe */}
      <mesh position={[-0.08, 0.02, 0]} scale={[1.38, 0.85, 0.9]} rotation={[0, 0, 0.14]}>
        <sphereGeometry args={[0.15, 24, 18]} />
        <meshStandardMaterial color="#8f4f32" roughness={0.42} />
      </mesh>
      {/* Left lobe */}
      <mesh position={[0.13, 0.04, 0.01]} scale={[1.15, 0.56, 0.65]} rotation={[0, 0, -0.22]}>
        <sphereGeometry args={[0.11, 20, 16]} />
        <meshStandardMaterial color="#9c5a3a" roughness={0.42} />
      </mesh>
      {/* Gallbladder */}
      <mesh position={[-0.04, -0.1, 0.06]} scale={[0.75, 1.35, 0.75]}>
        <sphereGeometry args={[0.042, 16, 14]} />
        <meshStandardMaterial color="#4d9a6a" roughness={0.35} />
      </mesh>
    </group>
  );
}

export function StomachMesh() {
  return (
    <group name="stomach-specimen">
      <mesh position={[-0.06, 0.14, 0]}>
        <cylinderGeometry args={[0.028, 0.032, 0.18, 16]} />
        <meshStandardMaterial color="#d48c6a" roughness={0.45} />
      </mesh>
      {/* Fundus */}
      <mesh position={[0.05, 0.08, 0]}>
        <sphereGeometry args={[0.095, 20, 18]} />
        <meshStandardMaterial color="#c97d56" roughness={0.45} />
      </mesh>
      {/* Body */}
      <mesh position={[0.01, -0.04, 0.01]} scale={[0.92, 1.32, 0.78]} rotation={[0, 0, -0.42]}>
        <sphereGeometry args={[0.115, 24, 18]} />
        <meshStandardMaterial color="#d68d64" roughness={0.46} />
      </mesh>
      {/* Pylorus */}
      <mesh position={[-0.1, -0.12, 0.01]} rotation={[0, 0, Math.PI / 2.2]}>
        <cylinderGeometry args={[0.036, 0.052, 0.14, 16]} />
        <meshStandardMaterial color="#b86c48" roughness={0.46} />
      </mesh>
    </group>
  );
}
