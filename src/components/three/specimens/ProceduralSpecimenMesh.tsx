"use client";

import React from "react";
import { FemurDetailedMesh } from "./FemurDetailedMesh";
import { FemurMicroLevelMesh } from "./FemurMicroLevelMesh";
import { HeartDetailedMesh } from "./HeartDetailedMesh";
import { BrainDetailedMesh } from "./BrainDetailedMesh";
import { LungsDetailedMesh } from "./LungsDetailedMesh";
import { KidneyDetailedMesh } from "./KidneyDetailedMesh";
import { LiverMesh, StomachMesh } from "./LiverStomachMeshes";
import {
  ClavicleMesh,
  GenericLongBoneMesh,
  JointCapsuleMesh,
  PelvisMesh,
  RibCageMesh,
  ScapulaMesh,
  SkullMesh,
  VertebraMesh,
} from "./SkeletalSpecimensMeshes";
import {
  BicepsBrachiiMesh,
  DiaphragmMesh,
  NeuronMesh,
  QuadricepsMesh,
  SpinalCordMesh,
} from "./MuscularNervousMeshes";
import {
  AlveolusMesh,
  BladderMesh,
  NephronMesh,
  PancreasMesh,
  SkinBlockMesh,
  SpleenMesh,
  ThyroidMesh,
} from "./OrgansGlandsMeshes";

export function ProceduralSpecimenMesh({
  proceduralKey,
  crossSection = false,
  highlightedSubdivision = null,
}: {
  proceduralKey: string;
  crossSection?: boolean;
  highlightedSubdivision?: string | null;
}) {
  switch (proceduralKey) {
    case "femur-detailed":
      return (
        <FemurDetailedMesh
          crossSection={crossSection}
          highlightedSubdivision={highlightedSubdivision}
        />
      );
    case "osteon":
      return <FemurMicroLevelMesh mode="osteon" />;
    case "sarcomere":
      return <FemurMicroLevelMesh mode="matrix" />;
    case "heart-detailed":
      return <HeartDetailedMesh highlightedSubdivision={highlightedSubdivision} />;
    case "brain-detailed":
      return <BrainDetailedMesh highlightedSubdivision={highlightedSubdivision} />;
    case "lungs-detailed":
      return <LungsDetailedMesh highlightedSubdivision={highlightedSubdivision} />;
    case "kidney-detailed":
      return (
        <KidneyDetailedMesh
          crossSection={crossSection}
          highlightedSubdivision={highlightedSubdivision}
        />
      );
    case "liver":
      return <LiverMesh />;
    case "stomach":
      return <StomachMesh />;
    case "skull":
      return <SkullMesh />;
    case "vertebra":
      return <VertebraMesh />;
    case "rib-cage":
      return <RibCageMesh />;
    case "pelvis":
      return <PelvisMesh />;
    case "clavicle":
      return <ClavicleMesh />;
    case "scapula":
      return <ScapulaMesh />;
    case "humerus":
      return <GenericLongBoneMesh scaleY={0.95} />;
    case "tibia":
      return <GenericLongBoneMesh scaleY={1.08} />;
    case "patella":
      return (
        <mesh scale={[1, 1.1, 0.52]}>
          <sphereGeometry args={[0.11, 20, 16]} />
          <meshStandardMaterial color="#ece6d8" roughness={0.44} />
        </mesh>
      );
    case "knee-joint":
    case "hip-joint":
    case "elbow-joint":
    case "shoulder-joint":
      return <JointCapsuleMesh />;
    case "biceps-brachii":
      return <BicepsBrachiiMesh />;
    case "quadriceps":
      return <QuadricepsMesh />;
    case "diaphragm":
      return <DiaphragmMesh />;
    case "neuron":
      return <NeuronMesh />;
    case "spinal-cord":
      return <SpinalCordMesh />;
    case "pancreas":
      return <PancreasMesh />;
    case "spleen":
      return <SpleenMesh />;
    case "thyroid":
      return <ThyroidMesh />;
    case "skin-block":
      return <SkinBlockMesh />;
    case "alveolus":
      return <AlveolusMesh />;
    case "nephron":
      return <NephronMesh />;
    case "bladder":
      return <BladderMesh />;
    default:
      return <GenericLongBoneMesh />;
  }
}
