import React from "react";
import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PhysiologyLabClient } from "@/components/labs/PhysiologyLabClient";

export const metadata: Metadata = {
  title: "Physiology Laboratory",
  description: "Qualitative interactive demonstrations of cardiac cycle, breathing, muscle contraction, neural impulses, circulation, and kidney filtration.",
};

export default function PhysiologyLabPage() {
  return (
    <PageShell className="space-y-6">
      <div className="border-b border-corvant-border pb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-corvant-cyan">
          Scientific Visualization Lab
        </p>
        <h1 className="mt-1.5 text-3xl font-bold text-corvant-text sm:text-4xl">
          Physiology Laboratory
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-corvant-muted">
          Inspect living biological mechanisms with play, pause, restart, playback speed,
          cycle scrubbing, and synchronized qualitative phase waveforms.
        </p>
      </div>
      <PhysiologyLabClient />
    </PageShell>
  );
}
