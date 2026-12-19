import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ANATOMICAL_SYSTEMS } from "@/data/systems";
import { getSpecimenCountBySystem } from "@/lib/anatomy-registry";

export function SystemsShowcase() {
  const counts = getSpecimenCountBySystem();

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-corvant-cyan">
            Systemic Architecture
          </p>
          <h2 className="mt-1.5 text-2xl font-bold text-corvant-text sm:text-3xl">
            All 11 Anatomical Systems
          </h2>
        </div>
        <Link
          href="/systems"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-corvant-cyan hover:underline"
        >
          View all systems <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {ANATOMICAL_SYSTEMS.map((sys) => (
          <Link
            key={sys.id}
            href={`/systems/${sys.slug}`}
            className="group rounded-xl border border-corvant-border bg-corvant-surface/85 p-4 transition-all hover:border-corvant-cyan/45 hover:bg-corvant-panel/90"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: sys.colorHex }}
              />
              <span className="font-mono text-[10px] text-corvant-muted">
                {counts[sys.id]} specimens
              </span>
            </div>
            <h3 className="mt-3 text-sm font-semibold text-corvant-text group-hover:text-corvant-cyan">
              {sys.name}
            </h3>
            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-corvant-muted">
              {sys.description}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
