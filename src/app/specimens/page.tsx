import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Bone } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { ALL_SPECIMENS } from "@/data/specimens";
import { SYSTEM_MAP } from "@/data/systems";
import { ProvenanceBadge } from "@/components/ui/ProvenanceBadge";

export const metadata: Metadata = {
  title: "Specimen Explorer",
  description: "Dedicated interactive 3D exploration pages for anatomical bones, organs, tissues, and microscopic units.",
};

export default function SpecimensIndexPage() {
  return (
    <PageShell className="space-y-8">
      <div className="flex flex-col gap-4 border-b border-corvant-border pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-corvant-cyan">
            Individual Specimen Explorer
          </p>
          <h1 className="mt-1.5 text-3xl font-bold text-corvant-text sm:text-4xl">
            Anatomical Specimens
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-corvant-muted">
            Select any implemented specimen to open its interactive 3D stage, subdivisions,
            blood and nerve supply, relationships, and references.
          </p>
        </div>

        <Link
          href="/specimens/femur"
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl bg-corvant-cyan px-4 text-xs font-semibold text-corvant-bg hover:bg-cyan-300"
        >
          <Bone className="h-4 w-4" />
          Open Femur 8-Level Reference
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ALL_SPECIMENS.map((spec) => {
          const sys = SYSTEM_MAP[spec.system];
          return (
            <Link
              key={spec.id}
              href={`/specimens/${spec.id}`}
              className="group flex flex-col justify-between rounded-xl border border-corvant-border bg-corvant-surface/85 p-5 transition-all hover:border-corvant-cyan/45 hover:bg-corvant-panel"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-corvant-muted">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: sys?.colorHex }} />
                    {sys?.shortName}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-corvant-muted group-hover:text-corvant-cyan" />
                </div>
                <h2 className="mt-2 text-base font-semibold text-corvant-text group-hover:text-corvant-cyan">
                  {spec.canonicalName}
                </h2>
                {spec.latinName && (
                  <p className="text-[11px] italic text-corvant-muted">{spec.latinName}</p>
                )}
                <p className="mt-2 line-clamp-2 text-xs text-corvant-muted">{spec.description}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-corvant-border/70 pt-3">
                <ProvenanceBadge kind={spec.provenance.kind} validated={spec.provenance.validated} />
                {spec.id === "femur" && (
                  <span className="text-[10px] font-semibold text-corvant-cyan">Reference</span>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </PageShell>
  );
}
