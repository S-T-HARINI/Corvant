"use client";

import React, { useMemo } from "react";
import { ANATOMICAL_LAYERS } from "@/data/layers";
import { useAtlas } from "@/store/atlas-store";
import { LightingRig } from "./LightingRig";
import { CameraController } from "./CameraController";
import { ClippingPlaneGuide, useSectionalClippingPlane } from "./ClippingPlaneHelper";
import { AnatomicalLabelPin } from "./AnatomicalLabelPin";
import { ExternalAnatomyLayer } from "./layers/ExternalAnatomyLayer";
import { SkinSubcutaneousLayer } from "./layers/SkinSubcutaneousLayer";
import { FasciaLayer } from "./layers/FasciaLayer";
import { MuscularLayer } from "./layers/MuscularLayer";
import { CirculatoryLayer } from "./layers/CirculatoryLayer";
import { NervousLayer } from "./layers/NervousLayer";
import { InternalOrgansLayer } from "./layers/InternalOrgansLayer";
import { SkeletalLayer } from "./layers/SkeletalLayer";
import { JointsLigamentsLayer } from "./layers/JointsLigamentsLayer";
import { MicroscopicMarkersLayer } from "./layers/MicroscopicMarkersLayer";
import { ZAnatomySystemLayer } from "./layers/ZAnatomySystemLayer";
import { ZANATOMY_MODEL_URLS } from "@/lib/assets/zanatomy-mapper";
import type { LayerNumber } from "@/types/anatomy";

const ATLAS_LABELS: Array<{ id: string; label: string; pos: [number, number, number]; color: string }> = [
  { id: "brain", label: "Brain", pos: [0.09, 1.64, 0.03], color: "#e6c656" },
  { id: "thyroid-gland", label: "Thyroid", pos: [0.07, 1.445, 0.06], color: "#8b72be" },
  { id: "heart", label: "Heart", pos: [0.1, 1.29, 0.09], color: "#dc4a4a" },
  { id: "lungs", label: "Lungs", pos: [-0.15, 1.32, 0.05], color: "#6ba4d4" },
  { id: "liver", label: "Liver", pos: [-0.13, 1.135, 0.08], color: "#c98b5b" },
  { id: "stomach", label: "Stomach", pos: [0.13, 1.115, 0.08], color: "#d99b66" },
  { id: "kidney", label: "Kidneys", pos: [0.13, 1.07, -0.06], color: "#a8708c" },
  { id: "pelvis", label: "Pelvis", pos: [0.17, 0.94, 0.04], color: "#e2ddd0" },
  { id: "femur", label: "Femur", pos: [-0.17, 0.67, 0.04], color: "#e2ddd0" },
  { id: "knee-joint", label: "Knee Joint", pos: [0.16, 0.46, 0.05], color: "#7dd3fc" },
  { id: "tibia", label: "Tibia", pos: [-0.16, 0.27, 0.04], color: "#e2ddd0" },
];

export function HumanAtlasScene({
  onSystemLoadState,
}: {
  onSystemLoadState?: (key: string, loaded: boolean) => void;
}) {
  const { state, selectStructure, hoverStructure } = useAtlas();

  const sectionalActive = state.dissectionMode === "sectional";
  const clippingPlanes = useSectionalClippingPlane(
    sectionalActive,
    state.clippingAxis,
    state.clippingOffset,
    state.clippingInverted
  );

  const explodeOffsets = useMemo(() => {
    const scale = state.dissectionMode === "exploded" ? state.explodeFactor : 0;
    const map = {} as Record<LayerNumber, [number, number, number]>;
    for (const meta of ANATOMICAL_LAYERS) {
      map[meta.number] = [
        meta.explodeVector[0] * scale,
        meta.explodeVector[1] * scale,
        meta.explodeVector[2] * scale,
      ];
    }
    return map;
  }, [state.dissectionMode, state.explodeFactor]);

  const effectiveOpacity = (layerNum: LayerNumber): number => {
    const base = state.layers[layerNum].opacity;
    if (state.dissectionMode === "layer_transition") {
      const threshold = 1 - (layerNum - 1) / 10;
      const diff = state.layerTransitionValue - (threshold - 0.12);
      if (diff <= 0) return 0;
      return Math.min(base, base * Math.min(1, diff * 5));
    }
    return base;
  };

  const layerProps = (layerNum: LayerNumber) => {
    const op = effectiveOpacity(layerNum);
    return {
      visible: state.layers[layerNum].visible && op > 0.01,
      opacity: op,
      highlighted: state.layers[layerNum].highlighted,
      selectedId: state.selectedStructureId,
      hoveredId: state.hoveredStructureId,
      isolatedId: state.isolatedStructureId,
      clippingPlanes,
      explodeOffset: explodeOffsets[layerNum],
      onSelect: (id: string) => selectStructure(id, null),
      onHover: (id: string | null) => hoverStructure(id, null),
    };
  };

  const zProps = (layerNum: LayerNumber) => {
    const op = effectiveOpacity(layerNum);
    return {
      visible: state.layers[layerNum].visible && op > 0.01,
      opacity: op,
      highlighted: state.layers[layerNum].highlighted,
      selectedStructureId: state.selectedStructureId,
      selectedMeshName: state.selectedMeshName,
      hoveredMeshName: state.hoveredMeshName,
      isolatedStructureId: state.isolatedStructureId,
      isolatedMeshName: state.isolatedMeshName,
      clippingPlanes,
      explodeOffset: explodeOffsets[layerNum],
      onSelect: selectStructure,
      onHover: hoverStructure,
      onLoadState: onSystemLoadState,
    };
  };

  return (
    <>
      <LightingRig showFloor />
      <CameraController
        desiredPosition={state.camera.position}
        desiredTarget={state.camera.target}
        revision={state.camera.revision}
        minDistance={0.18}
        maxDistance={6.0}
      />

      <ClippingPlaneGuide
        enabled={sectionalActive}
        axis={state.clippingAxis}
        offsetNormalized={state.clippingOffset}
      />

      <group name="corvant-human-atlas-root">
        {/* Optional surface & fascial reference layers */}
        <ExternalAnatomyLayer {...layerProps(1)} />
        <SkinSubcutaneousLayer {...layerProps(2)} />
        <FasciaLayer {...layerProps(3)} />

        {/* Real medical-grade Z-Anatomy / BodyParts3D (CC BY-SA 4.0) 3D systems */}
        <ZAnatomySystemLayer
          url={ZANATOMY_MODEL_URLS.muscular}
          styleKey="muscular"
          fallback={<MuscularLayer {...layerProps(4)} />}
          {...zProps(4)}
        />
        <ZAnatomySystemLayer
          url={ZANATOMY_MODEL_URLS.cardiovascular}
          styleKey="cardiovascular"
          fallback={<CirculatoryLayer {...layerProps(5)} />}
          {...zProps(5)}
        />
        <ZAnatomySystemLayer
          url={ZANATOMY_MODEL_URLS.nervous}
          styleKey="nervous"
          fallback={<NervousLayer {...layerProps(6)} />}
          {...zProps(6)}
        />
        <ZAnatomySystemLayer
          url={ZANATOMY_MODEL_URLS.visceral}
          styleKey="visceral"
          fallback={<InternalOrgansLayer {...layerProps(7)} />}
          {...zProps(7)}
        />
        <ZAnatomySystemLayer
          url={ZANATOMY_MODEL_URLS.lymphatic}
          styleKey="lymphatic"
          {...zProps(7)}
        />
        <ZAnatomySystemLayer
          url={ZANATOMY_MODEL_URLS.skeletal}
          styleKey="skeletal"
          fallback={<SkeletalLayer {...layerProps(8)} />}
          {...zProps(8)}
        />
        <ZAnatomySystemLayer
          url={ZANATOMY_MODEL_URLS.joints}
          styleKey="joints"
          fallback={<JointsLigamentsLayer {...layerProps(9)} />}
          {...zProps(9)}
        />

        {/* Layer 10: Interactive microscopic portal anchors */}
        <MicroscopicMarkersLayer {...layerProps(10)} />
      </group>

      {state.showLabels &&
        ATLAS_LABELS.map((item) => (
          <AnatomicalLabelPin
            key={item.id}
            label={item.label}
            position={item.pos}
            colorHex={item.color}
            active={state.selectedStructureId === item.id}
            onClick={() => selectStructure(item.id, null)}
          />
        ))}
    </>
  );
}
