"use client";

import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { LayerNumber } from "@/types/anatomy";
import type {
  AtlasState,
  CameraPresetId,
  ClippingAxis,
  DissectionMode,
  LayerState,
} from "@/types/atlas";
import { ANATOMICAL_LAYERS, LAYER_PRESET_COMBOS } from "@/data/layers";
import { CAMERA_PRESETS, MODEL_CENTER } from "@/lib/assets/coordinate-system";

export function createInitialLayersState(): Record<LayerNumber, LayerState> {
  const state = {} as Record<LayerNumber, LayerState>;
  for (const layer of ANATOMICAL_LAYERS) {
    state[layer.number] = {
      visible: layer.defaultVisible,
      opacity: layer.defaultOpacity,
      highlighted: false,
      isolated: false,
    };
  }
  return state;
}

export function createInitialAtlasState(): AtlasState {
  return {
    layers: createInitialLayersState(),
    selectedStructureId: null,
    selectedMeshName: null,
    hoveredStructureId: null,
    hoveredMeshName: null,
    isolatedStructureId: null,
    isolatedMeshName: null,
    dissectionMode: "normal",
    explodeFactor: 0,
    clippingAxis: "sagittal",
    clippingOffset: 0,
    clippingInverted: false,
    layerTransitionValue: 1,
    showLabels: false,
    isFullscreen: false,
    camera: {
      position: [...CAMERA_PRESETS.anterior.position],
      target: [...CAMERA_PRESETS.anterior.target],
      preset: "anterior",
      revision: 0,
    },
  };
}

export function toggleLayerVisibilityReducer(
  prev: AtlasState,
  layerNumber: LayerNumber
): AtlasState {
  return {
    ...prev,
    layers: {
      ...prev.layers,
      [layerNumber]: {
        ...prev.layers[layerNumber],
        visible: !prev.layers[layerNumber].visible,
      },
    },
  };
}

export function setLayerOpacityReducer(
  prev: AtlasState,
  layerNumber: LayerNumber,
  opacity: number
): AtlasState {
  const clamped = Math.max(0.05, Math.min(1, opacity));
  return {
    ...prev,
    layers: {
      ...prev.layers,
      [layerNumber]: {
        ...prev.layers[layerNumber],
        opacity: clamped,
      },
    },
  };
}

export function isolateLayerReducer(
  prev: AtlasState,
  layerNumber: LayerNumber
): AtlasState {
  const currentlyIsolated = prev.layers[layerNumber].isolated;
  const nextLayers = {} as Record<LayerNumber, LayerState>;

  for (const layer of ANATOMICAL_LAYERS) {
    if (currentlyIsolated) {
      nextLayers[layer.number] = {
        ...prev.layers[layer.number],
        visible: layer.defaultVisible,
        isolated: false,
        opacity: layer.defaultOpacity,
      };
    } else {
      const isTarget = layer.number === layerNumber;
      nextLayers[layer.number] = {
        ...prev.layers[layer.number],
        visible: isTarget,
        isolated: isTarget,
        opacity: isTarget ? 1.0 : prev.layers[layer.number].opacity,
      };
    }
  }

  return {
    ...prev,
    layers: nextLayers,
    isolatedStructureId: null,
    isolatedMeshName: null,
    dissectionMode: currentlyIsolated ? "normal" : "isolation",
  };
}

export function toggleLayerHighlightReducer(
  prev: AtlasState,
  layerNumber: LayerNumber
): AtlasState {
  return {
    ...prev,
    layers: {
      ...prev.layers,
      [layerNumber]: {
        ...prev.layers[layerNumber],
        highlighted: !prev.layers[layerNumber].highlighted,
      },
    },
  };
}

export interface AtlasStoreValue {
  state: AtlasState;
  toggleLayerVisibility: (layer: LayerNumber) => void;
  setLayerOpacity: (layer: LayerNumber, opacity: number) => void;
  isolateLayer: (layer: LayerNumber) => void;
  toggleLayerHighlight: (layer: LayerNumber) => void;
  applyLayerPreset: (presetId: string) => void;
  resetVisibility: () => void;
  selectStructure: (id: string | null, meshName?: string | null) => void;
  hoverStructure: (id: string | null, meshName?: string | null) => void;
  isolateStructure: (id: string | null, meshName?: string | null) => void;
  setDissectionMode: (mode: DissectionMode) => void;
  setExplodeFactor: (value: number) => void;
  setClippingAxis: (axis: ClippingAxis) => void;
  setClippingOffset: (offset: number) => void;
  toggleClippingInverted: () => void;
  setLayerTransitionValue: (value: number) => void;
  toggleLabels: () => void;
  setFullscreen: (value: boolean) => void;
  setCameraPreset: (preset: CameraPresetId) => void;
  focusPoint: (target: [number, number, number], distance?: number) => void;
  resetCamera: () => void;
}

const AtlasContext = createContext<AtlasStoreValue | null>(null);

export function AtlasProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AtlasState>(() => createInitialAtlasState());

  const toggleLayerVisibility = useCallback((layer: LayerNumber) => {
    setState((prev) => toggleLayerVisibilityReducer(prev, layer));
  }, []);

  const setLayerOpacity = useCallback((layer: LayerNumber, opacity: number) => {
    setState((prev) => setLayerOpacityReducer(prev, layer, opacity));
  }, []);

  const isolateLayer = useCallback((layer: LayerNumber) => {
    setState((prev) => isolateLayerReducer(prev, layer));
  }, []);

  const toggleLayerHighlight = useCallback((layer: LayerNumber) => {
    setState((prev) => toggleLayerHighlightReducer(prev, layer));
  }, []);

  const applyLayerPreset = useCallback((presetId: string) => {
    const preset = LAYER_PRESET_COMBOS.find((p) => p.id === presetId);
    if (!preset) return;
    setState((prev) => {
      const nextLayers = {} as Record<LayerNumber, LayerState>;
      for (const layer of ANATOMICAL_LAYERS) {
        const visible = preset.visibleLayers.includes(layer.number);
        const opacity = preset.opacityOverrides?.[layer.number] ?? layer.defaultOpacity;
        nextLayers[layer.number] = {
          visible,
          opacity: visible ? opacity : layer.defaultOpacity,
          highlighted: false,
          isolated: false,
        };
      }
      return {
        ...prev,
        layers: nextLayers,
        isolatedStructureId: null,
        isolatedMeshName: null,
        dissectionMode: "normal",
      };
    });
  }, []);

  const resetVisibility = useCallback(() => {
    setState((prev) => ({
      ...prev,
      layers: createInitialLayersState(),
      isolatedStructureId: null,
      isolatedMeshName: null,
      dissectionMode: "normal",
      explodeFactor: 0,
      clippingOffset: 0,
      layerTransitionValue: 1,
    }));
  }, []);

  const selectStructure = useCallback((id: string | null, meshName: string | null = null) => {
    setState((prev) => ({
      ...prev,
      selectedStructureId: id,
      selectedMeshName: meshName,
    }));
  }, []);

  const hoverStructure = useCallback((id: string | null, meshName: string | null = null) => {
    setState((prev) =>
      prev.hoveredStructureId === id && prev.hoveredMeshName === meshName
        ? prev
        : { ...prev, hoveredStructureId: id, hoveredMeshName: meshName }
    );
  }, []);

  const isolateStructure = useCallback((id: string | null, meshName: string | null = null) => {
    setState((prev) => ({
      ...prev,
      isolatedStructureId: id,
      isolatedMeshName: meshName,
      selectedStructureId: id ?? prev.selectedStructureId,
      selectedMeshName: meshName ?? (id ? prev.selectedMeshName : null),
      dissectionMode: id || meshName ? "isolation" : "normal",
    }));
  }, []);

  const setDissectionMode = useCallback((mode: DissectionMode) => {
    setState((prev) => {
      const next: AtlasState = { ...prev, dissectionMode: mode };
      if (mode === "normal") {
        next.explodeFactor = 0;
        next.isolatedStructureId = null;
        next.isolatedMeshName = null;
        next.layerTransitionValue = 1;
      } else if (mode === "exploded" && prev.explodeFactor < 0.05) {
        next.explodeFactor = 0.65;
      } else if (mode === "transparency") {
        const layers = { ...prev.layers };
        ([1, 2, 3, 4, 8] as LayerNumber[]).forEach((num) => {
          layers[num] = {
            ...layers[num],
            opacity: num === 8 ? Math.min(layers[num].opacity, 0.35) : Math.min(layers[num].opacity, 0.2),
          };
        });
        next.layers = layers;
      }
      return next;
    });
  }, []);

  const setExplodeFactor = useCallback((value: number) => {
    setState((prev) => ({ ...prev, explodeFactor: Math.max(0, Math.min(1, value)) }));
  }, []);

  const setClippingAxis = useCallback((axis: ClippingAxis) => {
    setState((prev) => ({ ...prev, clippingAxis: axis, clippingOffset: 0 }));
  }, []);

  const setClippingOffset = useCallback((offset: number) => {
    setState((prev) => ({ ...prev, clippingOffset: Math.max(-1, Math.min(1, offset)) }));
  }, []);

  const toggleClippingInverted = useCallback(() => {
    setState((prev) => ({ ...prev, clippingInverted: !prev.clippingInverted }));
  }, []);

  const setLayerTransitionValue = useCallback((value: number) => {
    setState((prev) => ({ ...prev, layerTransitionValue: Math.max(0, Math.min(1, value)) }));
  }, []);

  const toggleLabels = useCallback(() => {
    setState((prev) => ({ ...prev, showLabels: !prev.showLabels }));
  }, []);

  const setFullscreen = useCallback((value: boolean) => {
    setState((prev) => ({ ...prev, isFullscreen: value }));
  }, []);

  const setCameraPreset = useCallback((preset: CameraPresetId) => {
    const cfg = CAMERA_PRESETS[preset];
    setState((prev) => ({
      ...prev,
      camera: {
        position: [...cfg.position],
        target: [...cfg.target],
        preset,
        revision: prev.camera.revision + 1,
      },
    }));
  }, []);

  const focusPoint = useCallback((target: [number, number, number], distance = 0.85) => {
    setState((prev) => ({
      ...prev,
      camera: {
        position: [target[0] + distance * 0.25, target[1] + distance * 0.15, target[2] + distance],
        target: [...target],
        preset: null,
        revision: prev.camera.revision + 1,
      },
    }));
  }, []);

  const resetCamera = useCallback(() => {
    setState((prev) => ({
      ...prev,
      camera: {
        position: [...CAMERA_PRESETS.anterior.position],
        target: [...MODEL_CENTER],
        preset: "anterior",
        revision: prev.camera.revision + 1,
      },
    }));
  }, []);

  const value = useMemo<AtlasStoreValue>(
    () => ({
      state,
      toggleLayerVisibility,
      setLayerOpacity,
      isolateLayer,
      toggleLayerHighlight,
      applyLayerPreset,
      resetVisibility,
      selectStructure,
      hoverStructure,
      isolateStructure,
      setDissectionMode,
      setExplodeFactor,
      setClippingAxis,
      setClippingOffset,
      toggleClippingInverted,
      setLayerTransitionValue,
      toggleLabels,
      setFullscreen,
      setCameraPreset,
      focusPoint,
      resetCamera,
    }),
    [
      state,
      toggleLayerVisibility,
      setLayerOpacity,
      isolateLayer,
      toggleLayerHighlight,
      applyLayerPreset,
      resetVisibility,
      selectStructure,
      hoverStructure,
      isolateStructure,
      setDissectionMode,
      setExplodeFactor,
      setClippingAxis,
      setClippingOffset,
      toggleClippingInverted,
      setLayerTransitionValue,
      toggleLabels,
      setFullscreen,
      setCameraPreset,
      focusPoint,
      resetCamera,
    ]
  );

  return React.createElement(AtlasContext.Provider, { value }, children);
}

export function useAtlas(): AtlasStoreValue {
  const ctx = useContext(AtlasContext);
  if (!ctx) {
    throw new Error("useAtlas must be used within an AtlasProvider");
  }
  return ctx;
}
