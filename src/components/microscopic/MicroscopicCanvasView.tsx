"use client";

import React from "react";
import { WebGLCanvasWrapper } from "@/components/three/WebGLCanvasWrapper";
import { LightingRig } from "@/components/three/LightingRig";
import { CameraController } from "@/components/three/CameraController";
import { AnatomicalLabelPin } from "@/components/three/AnatomicalLabelPin";
import { BoneMicroScene, MuscleMicroScene } from "@/components/three/microscopic/BoneMuscleMicroScenes";
import {
  NervousMicroScene,
  RespiratoryMicroScene,
  SkinMicroScene,
} from "@/components/three/microscopic/OtherMicroScenes";
import type { MicroscopicScaleLevel } from "@/types/microscopic";

export function MicroscopicCanvasView({
  chainId,
  level,
  showLabels,
}: {
  chainId: string;
  level: MicroscopicScaleLevel;
  showLabels: boolean;
}) {
  const renderScene = () => {
    switch (chainId) {
      case "bone-chain":
        return <BoneMicroScene sceneKey={level.sceneKey} />;
      case "muscle-chain":
        return <MuscleMicroScene sceneKey={level.sceneKey} />;
      case "nervous-chain":
        return <NervousMicroScene sceneKey={level.sceneKey} />;
      case "skin-chain":
        return <SkinMicroScene sceneKey={level.sceneKey} />;
      case "respiratory-chain":
        return <RespiratoryMicroScene sceneKey={level.sceneKey} />;
      default:
        return <BoneMicroScene sceneKey="bone-osteon" />;
    }
  };

  return (
    <WebGLCanvasWrapper
      cameraPosition={[0.28, 0.2, 0.92]}
      fov={42}
      localClippingEnabled={false}
      ariaLabel={`3D microscopic scene: ${level.title}`}
    >
      <LightingRig showFloor={false} />
      <CameraController
        desiredPosition={[0.28, 0.2, 0.92]}
        desiredTarget={[0, 0, 0]}
        revision={level.levelIndex + chainId.length * 10}
        minDistance={0.3}
        maxDistance={2.8}
      />
      <group key={level.id}>{renderScene()}</group>
      {showLabels &&
        level.labels.map((lbl) => (
          <AnatomicalLabelPin
            key={lbl.id}
            label={lbl.name}
            position={lbl.position}
            colorHex="#22d3ee"
          />
        ))}
    </WebGLCanvasWrapper>
  );
}
