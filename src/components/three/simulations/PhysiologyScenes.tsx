"use client";

import React from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { useRef } from "react";

export function CardiacCycleSimScene({ progress }: { progress: number }) {
  const atriumScale = progress < 0.2 ? 0.84 : 1.0 + Math.sin(progress * Math.PI) * 0.08;
  const ventScale =
    progress >= 0.2 && progress < 0.52
      ? 0.78 + (1 - Math.sin(((progress - 0.2) / 0.32) * Math.PI)) * 0.16
      : 1.0 + (progress - 0.52) * 0.12;
  const ejecting = progress >= 0.24 && progress < 0.5;

  return (
    <group>
      {/* Atria */}
      <mesh position={[-0.1, 0.14, 0]} scale={[atriumScale, atriumScale, atriumScale]}>
        <sphereGeometry args={[0.09, 20, 16]} />
        <meshStandardMaterial color="#991b1b" />
      </mesh>
      <mesh position={[0.1, 0.14, 0]} scale={[atriumScale, atriumScale, atriumScale]}>
        <sphereGeometry args={[0.088, 20, 16]} />
        <meshStandardMaterial color="#a32020" />
      </mesh>
      {/* Ventricles */}
      <mesh position={[0.06, -0.07, 0]} scale={[0.92 * ventScale, 1.25 * ventScale, 0.92 * ventScale]}>
        <sphereGeometry args={[0.135, 24, 20]} />
        <meshStandardMaterial color="#dc2626" emissive={ejecting ? "#991b1b" : "#000000"} emissiveIntensity={ejecting ? 0.4 : 0} />
      </mesh>
      <mesh position={[-0.08, -0.06, 0.03]} scale={[0.86 * ventScale, 1.12 * ventScale, 0.86 * ventScale]}>
        <sphereGeometry args={[0.12, 22, 18]} />
        <meshStandardMaterial color="#b91c1c" />
      </mesh>
      {/* Aortic pulse ring */}
      <mesh position={[0.02, 0.26, 0]}>
        <torusGeometry args={[0.08, 0.025, 12, 24, Math.PI]} />
        <meshStandardMaterial color="#ef4444" emissive={ejecting ? "#ef4444" : "#000000"} emissiveIntensity={ejecting ? 0.65 : 0} />
      </mesh>
    </group>
  );
}

export function BreathingMechanicsSimScene({ progress }: { progress: number }) {
  const expand = progress < 0.45 ? progress / 0.45 : progress < 0.55 ? 1 : 1 - (progress - 0.55) / 0.45;
  const lungScaleX = 0.92 + expand * 0.16;
  const lungScaleY = 1.0 + expand * 0.12;
  const diaphragmY = -0.22 - expand * 0.08;

  return (
    <group>
      <mesh position={[0, 0.24, 0]}>
        <cylinderGeometry args={[0.028, 0.03, 0.22, 14]} />
        <meshStandardMaterial color="#93c5fd" />
      </mesh>
      {[-0.14, 0.14].map((x, i) => (
        <mesh key={`bl-${i}`} position={[x, 0.02, 0]} scale={[lungScaleX, lungScaleY, lungScaleX]}>
          <sphereGeometry args={[0.125, 22, 18]} />
          <meshStandardMaterial color="#6ba4d4" transparent opacity={0.85} />
        </mesh>
      ))}
      <mesh position={[0, diaphragmY, 0]} scale={[1.45, 0.42 - expand * 0.18, 0.9]}>
        <sphereGeometry args={[0.2, 26, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#c45c5c" side={2} />
      </mesh>
    </group>
  );
}

export function MuscleContractionSimScene({ progress }: { progress: number }) {
  const shorten = progress < 0.25 ? 0 : progress < 0.65 ? (progress - 0.25) / 0.4 : 1 - (progress - 0.65) / 0.35;
  const zOffset = 0.38 - shorten * 0.11;

  return (
    <group>
      <mesh position={[-zOffset, 0, 0]}>
        <boxGeometry args={[0.026, 0.36, 0.2]} />
        <meshStandardMaterial color="#22d3ee" />
      </mesh>
      <mesh position={[zOffset, 0, 0]}>
        <boxGeometry args={[0.026, 0.36, 0.2]} />
        <meshStandardMaterial color="#22d3ee" />
      </mesh>
      {[-0.12, -0.04, 0.04, 0.12].map((y, i) => (
        <React.Fragment key={`sa-${i}`}>
          <mesh position={[-zOffset + 0.15, y, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.011, 0.011, 0.28, 10]} />
            <meshStandardMaterial color="#fbbf24" />
          </mesh>
          <mesh position={[zOffset - 0.15, y, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.011, 0.011, 0.28, 10]} />
            <meshStandardMaterial color="#fbbf24" />
          </mesh>
        </React.Fragment>
      ))}
      {[-0.08, 0, 0.08].map((y, i) => (
        <mesh key={`sm-${i}`} position={[0, y, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.022, 0.022, 0.36, 12]} />
          <meshStandardMaterial color="#dc2626" emissive="#991b1b" emissiveIntensity={shorten * 0.45} />
        </mesh>
      ))}
    </group>
  );
}

export function NeuralImpulseSimScene({ progress }: { progress: number }) {
  const pulseX = -0.34 + progress * 0.68;
  return (
    <group>
      <mesh position={[-0.36, 0, 0]}>
        <sphereGeometry args={[0.085, 20, 16]} />
        <meshStandardMaterial color="#e6c656" />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.016, 0.016, 0.72, 12]} />
        <meshStandardMaterial color="#eab308" />
      </mesh>
      {[-0.18, 0, 0.18].map((x, i) => (
        <mesh key={`nm-${i}`} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.036, 0.095, 10, 14]} />
          <meshStandardMaterial color="#93c5fd" transparent opacity={0.82} />
        </mesh>
      ))}
      <mesh position={[pulseX, 0, 0]}>
        <sphereGeometry args={[0.056, 18, 16]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.2} transparent opacity={0.88} />
      </mesh>
      <mesh position={[0.38, 0, 0]}>
        <sphereGeometry args={[0.048, 16, 14]} />
        <meshStandardMaterial color={progress > 0.8 ? "#14b8a6" : "#64748b"} emissive={progress > 0.8 ? "#14b8a6" : "#000000"} emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

export function BloodCirculationSimScene({ progress }: { progress: number }) {
  const groupRef = useRef<Group | null>(null);
  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = 0.2;
  });
  const angle = progress * Math.PI * 2;
  const rx = Math.cos(angle) * 0.28;
  const ry = Math.sin(angle) * 0.16;
  const isOxygenated = Math.cos(angle) >= 0;

  return (
    <group ref={groupRef}>
      {/* Figure-8 loop approximation */}
      <mesh position={[-0.16, 0, 0]}>
        <torusGeometry args={[0.16, 0.018, 10, 28]} />
        <meshStandardMaterial color="#3b82f6" />
      </mesh>
      <mesh position={[0.16, 0, 0]}>
        <torusGeometry args={[0.16, 0.018, 10, 28]} />
        <meshStandardMaterial color="#ef4444" />
      </mesh>
      {/* Central heart hub */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.068, 20, 16]} />
        <meshStandardMaterial color="#dc2626" />
      </mesh>
      {/* Traveling bolus marker */}
      <mesh position={[rx, ry, 0.03]}>
        <sphereGeometry args={[0.038, 16, 14]} />
        <meshStandardMaterial
          color={isOxygenated ? "#ef4444" : "#3b82f6"}
          emissive={isOxygenated ? "#dc2626" : "#2563eb"}
          emissiveIntensity={0.8}
        />
      </mesh>
    </group>
  );
}

export function KidneyFiltrationSimScene({ progress }: { progress: number }) {
  const dropY = progress < 0.35 ? 0.12 - progress * 0.65 : -0.1 + (progress - 0.35) * 0.35;
  const dropX = progress < 0.35 ? -0.1 : -0.1 + (progress - 0.35) * 0.42;

  return (
    <group>
      <mesh position={[-0.14, 0.12, 0]}>
        <sphereGeometry args={[0.075, 18, 16]} />
        <meshStandardMaterial color="#dc4a4a" />
      </mesh>
      <mesh position={[-0.14, 0.12, 0]}>
        <sphereGeometry args={[0.095, 18, 16]} />
        <meshStandardMaterial color="#fde68a" transparent opacity={0.42} />
      </mesh>
      <mesh position={[0, -0.05, 0]}>
        <torusGeometry args={[0.1, 0.018, 10, 24, Math.PI]} />
        <meshStandardMaterial color="#22d3ee" />
      </mesh>
      <mesh position={[0.18, 0, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.36, 12]} />
        <meshStandardMaterial color="#f59e0b" />
      </mesh>
      <mesh position={[dropX, dropY, 0.04]}>
        <sphereGeometry args={[0.032, 14, 14]} />
        <meshStandardMaterial color="#67e8f9" emissive="#22d3ee" emissiveIntensity={0.85} />
      </mesh>
    </group>
  );
}
