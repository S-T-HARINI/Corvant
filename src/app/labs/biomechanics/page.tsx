import React from "react";
import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { BiomechanicsLabClient } from "@/components/labs/BiomechanicsLabClient";

export const metadata: Metadata = {
  title: "Biomechanics Laboratory",
  description: "Interactive joint angle and anatomical movement plane explorer with physiological ROM constraints.",
};

export default function BiomechanicsLabPage() {
  return (
    <PageShell className="space-y-6">
      <div className="border-b border-corvant-border pb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-corvant-cyan">
          Human Movement Kinematics
        </p>
        <h1 className="mt-1.5 text-3xl font-bold text-corvant-text sm:text-4xl">
          Biomechanics Laboratory
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-corvant-muted">
          Explore flexion, extension, abduction, agonist-antagonist muscle pairings, and
          sagittal/coronal/transverse planes with anatomically clamped ranges of motion.
        </p>
      </div>
      <BiomechanicsLabClient />
    </PageShell>
  );
}
