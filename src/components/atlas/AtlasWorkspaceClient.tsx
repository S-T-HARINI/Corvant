"use client";

import React, { Suspense, useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AtlasProvider, useAtlas } from "@/store/atlas-store";
import { useAssistant } from "@/store/assistant-store";
import { getSpecimenById } from "@/lib/anatomy-registry";
import { parseZAnatomyName } from "@/lib/assets/zanatomy-mapper";
import { LayerExplorerPanel } from "./LayerExplorerPanel";
import { StructureInfoPanel } from "./StructureInfoPanel";
import { ViewerControlsBar } from "./ViewerControlsBar";
import { DissectionModeBar } from "./DissectionModeBar";
import { MobileBottomSheet } from "./MobileBottomSheet";
import { ProvenanceBadge } from "@/components/ui/ProvenanceBadge";
import { ViewerSkeleton } from "@/components/ui/Skeleton";
import { AtlasFallback2D } from "@/components/three/AtlasFallback2D";

const WebGLCanvasWrapper = dynamic(
  () => import("@/components/three/WebGLCanvasWrapper").then((m) => m.WebGLCanvasWrapper),
  { ssr: false, loading: () => <ViewerSkeleton label="Loading realistic 3D Human Atlas..." /> }
);

const HumanAtlasScene = dynamic(
  () => import("@/components/three/HumanAtlasScene").then((m) => m.HumanAtlasScene),
  { ssr: false }
);

const TOTAL_Z_SYSTEMS = 7;

function AtlasWorkspaceInner({ initialStructure }: { initialStructure?: string }) {
  const { state, selectStructure, setFullscreen } = useAtlas();
  const { updateContext } = useAssistant();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mobileTab, setMobileTab] = useState<"none" | "layers" | "info">("none");
  const [loadedMap, setLoadedMap] = useState<Record<string, boolean>>({});

  const handleSystemLoadState = useCallback((key: string, loaded: boolean) => {
    setLoadedMap((prev) => (prev[key] === loaded ? prev : { ...prev, [key]: loaded }));
  }, []);

  const loadedCount = Object.values(loadedMap).filter(Boolean).length;
  const stillLoading = loadedCount < TOTAL_Z_SYSTEMS;

  useEffect(() => {
    if (initialStructure && getSpecimenById(initialStructure)) {
      selectStructure(initialStructure, null);
    }
  }, [initialStructure, selectStructure]);

  useEffect(() => {
    const spec = state.selectedStructureId
      ? getSpecimenById(state.selectedStructureId)
      : undefined;
    const meshLabel = state.selectedMeshName
      ? parseZAnatomyName(state.selectedMeshName).label
      : null;
    updateContext({
      selectedSpecimenId: spec?.id ?? null,
      selectedSpecimenName: meshLabel ?? spec?.canonicalName ?? null,
      activeSystem: spec?.system ?? null,
      currentRoute: "/atlas",
    });
  }, [state.selectedStructureId, state.selectedMeshName, updateContext]);

  useEffect(() => {
    const onFsChange = () => {
      setFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, [setFullscreen]);

  const handleToggleFullscreen = useCallback(async () => {
    if (!containerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await containerRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be blocked by browser policy
    }
  }, []);

  const selectedLabel = state.selectedMeshName
    ? parseZAnatomyName(state.selectedMeshName).label
    : state.selectedStructureId
    ? getSpecimenById(state.selectedStructureId)?.canonicalName
    : undefined;

  const hoverLabel = state.hoveredMeshName
    ? (() => {
        const p = parseZAnatomyName(state.hoveredMeshName);
        return p.side === "Midline" ? p.label : `${p.label} (${p.side})`;
      })()
    : state.hoveredStructureId
    ? getSpecimenById(state.hoveredStructureId)?.canonicalName ?? state.hoveredStructureId
    : null;

  return (
    <div
      ref={containerRef}
      className="relative flex h-[calc(100vh-4rem)] w-full overflow-hidden bg-corvant-bg"
    >
      {/* Desktop Left Panel: 10-Layer Explorer */}
      <aside className="hidden w-72 shrink-0 border-r border-corvant-border bg-corvant-surface/90 lg:block xl:w-80">
        <LayerExplorerPanel />
      </aside>

      {/* Center: Interactive 3D Viewport */}
      <div className="relative flex-1 overflow-hidden">
        <Suspense fallback={<ViewerSkeleton label="Loading Z-Anatomy 3D Human Atlas..." />}>
          <WebGLCanvasWrapper
            cameraPosition={[0, 0.92, 2.75]}
            fov={38}
            localClippingEnabled
            onPointerMissed={() => selectStructure(null, null)}
            fallback={
              <AtlasFallback2D
                selectedId={state.selectedStructureId}
                onSelect={(id) => selectStructure(id, null)}
              />
            }
            ariaLabel="Interactive realistic 3D Human Atlas powered by Z-Anatomy / BodyParts3D"
          >
            <HumanAtlasScene onSystemLoadState={handleSystemLoadState} />
          </WebGLCanvasWrapper>
        </Suspense>

        {/* Top-left provenance badge + live loading / hover status */}
        <div className="pointer-events-none absolute left-3 top-3 z-10 flex flex-wrap items-center gap-2">
          <div className="pointer-events-auto">
            <ProvenanceBadge kind="licensed_dataset" validated />
          </div>
          <span className="rounded-full border border-corvant-border bg-corvant-bg/85 px-2.5 py-0.5 text-[10px] text-corvant-muted backdrop-blur">
            Z-Anatomy / BodyParts3D · 2,827 Structures (CC BY-SA 4.0)
          </span>
          {stillLoading && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-corvant-cyan/40 bg-corvant-bg/90 px-2.5 py-0.5 text-[10px] text-corvant-cyan backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-corvant-cyan" />
              Loading anatomical meshes ({loadedCount}/{TOTAL_Z_SYSTEMS})
            </span>
          )}
          {hoverLabel && (
            <div className="rounded-full border border-corvant-cyan/50 bg-corvant-bg/92 px-3 py-0.5 text-[11px] font-medium text-corvant-cyan shadow-lg backdrop-blur-md">
              {hoverLabel}
            </div>
          )}
        </div>

        {/* Bottom Contextual Controls */}
        <div className="pointer-events-none absolute inset-x-3 bottom-14 z-10 flex flex-col items-center gap-2 lg:bottom-3">
          <div className="pointer-events-auto max-w-full">
            <DissectionModeBar />
          </div>
          <div className="pointer-events-auto">
            <ViewerControlsBar onToggleFullscreen={handleToggleFullscreen} />
          </div>
        </div>
      </div>

      {/* Desktop Right Panel: Structure Information */}
      <aside className="hidden w-80 shrink-0 border-l border-corvant-border bg-corvant-surface/90 lg:block xl:w-96">
        <StructureInfoPanel />
      </aside>

      {/* Mobile Bottom Sheet */}
      <MobileBottomSheet
        activeTab={mobileTab}
        onChangeTab={setMobileTab}
        selectedLabel={selectedLabel}
        layersContent={<LayerExplorerPanel />}
        infoContent={<StructureInfoPanel />}
      />
    </div>
  );
}

export function AtlasWorkspaceClient({ initialStructure }: { initialStructure?: string }) {
  return (
    <AtlasProvider>
      <AtlasWorkspaceInner initialStructure={initialStructure} />
    </AtlasProvider>
  );
}
