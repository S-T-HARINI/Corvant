import React from "react";
import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { MicroscopicExplorerClient } from "@/components/microscopic/MicroscopicExplorerClient";

export const metadata: Metadata = {
  title: "Microscopic Explorer",
  description: "Multi-scale anatomical exploration across bone, muscle, nervous tissue, skin, and respiratory hierarchies.",
};

export default async function MicroscopicPage({
  searchParams,
}: {
  searchParams: Promise<{ chain?: string }>;
}) {
  const params = await searchParams;
  return (
    <PageShell className="space-y-6">
      <div className="border-b border-corvant-border pb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-corvant-cyan">
          Multi-Scale Anatomy
        </p>
        <h1 className="mt-1.5 text-3xl font-bold text-corvant-text sm:text-4xl">
          Microscopic Explorer
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-corvant-muted">
          Navigate independent 3D scale scenes spanning centimeters down to nanometers across
          five core histological hierarchies.
        </p>
      </div>
      <MicroscopicExplorerClient initialChainId={params.chain} />
    </PageShell>
  );
}
