import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { ANATOMICAL_SYSTEMS } from "@/data/systems";
import { getSpecimenCountBySystem } from "@/lib/anatomy-registry";

export const metadata: Metadata = {
  title: "Anatomical Systems",
  description: "Complete directory covering all 11 major human organ systems.",
};

export default function SystemsPage() {
  const counts = getSpecimenCountBySystem();

  return (
    <PageShell className="space-y-8">
      <div className="border-b border-corvant-border pb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-corvant-cyan">
          Systemic Organization
        </p>
        <h1 className="mt-1.5 text-3xl font-bold text-corvant-text sm:text-4xl">
          Anatomical Systems
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-corvant-muted">
          Explore human anatomy organized across all 11 classical organ systems, each
          linked to verified specimen pages, atlas layers, and relationships.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {ANATOMICAL_SYSTEMS.map((sys) => (
          <Link
            key={sys.id}
            href={`/systems/${sys.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-corvant-border bg-corvant-surface/85 p-5 transition-all hover:border-corvant-cyan/50 hover:shadow-cyan-glow"
          >
            <div>
              <div className="flex items-center justify-between">
                <span
                  className="h-3.5 w-3.5 rounded-full"
                  style={{ backgroundColor: sys.colorHex }}
                />
                <span className="font-mono text-[11px] text-corvant-muted">
                  {counts[sys.id]} specimens
                </span>
              </div>
              <h2 className="mt-3 text-lg font-semibold text-corvant-text group-hover:text-corvant-cyan">
                {sys.name}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-corvant-muted">
                {sys.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {sys.linkedLayerNumbers.map((num) => (
                  <span
                    key={num}
                    className="rounded border border-corvant-border bg-corvant-bg px-2 py-0.5 font-mono text-[10px] text-corvant-teal"
                  >
                    Layer {String(num).padStart(2, "0")}
                  </span>
                ))}
              </div>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-corvant-cyan">
              Explore System <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
