import React from "react";
import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { ImagingStudioClient } from "@/components/imaging/ImagingStudioClient";

export const metadata: Metadata = {
  title: "Medical Imaging Studio",
  description: "Illustrative schematic cross-sectional anatomical plates across axial, coronal, and sagittal views.",
};

export default function ImagingStudioPage() {
  return (
    <PageShell className="space-y-6">
      <div className="border-b border-corvant-border pb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-corvant-cyan">
          Cross-Sectional Orientation
        </p>
        <h1 className="mt-1.5 text-3xl font-bold text-corvant-text sm:text-4xl">
          Medical Imaging Studio
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-corvant-muted">
          Study axial, coronal, and sagittal anatomical relationships with interactive
          schematic overlays, windowing controls, and an optional local-only dataset previewer.
        </p>
      </div>
      <ImagingStudioClient />
    </PageShell>
  );
}
