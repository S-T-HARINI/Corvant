import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getFeaturedSpecimens } from "@/lib/anatomy-registry";
import { SYSTEM_MAP } from "@/data/systems";
import { ProvenanceBadge } from "@/components/ui/ProvenanceBadge";

export function FeaturedSpecimens() {
  const featured = getFeaturedSpecimens();

  return (
    <section className="border-y border-corvant-border bg-corvant-surface/40">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-corvant-cyan">
              Interactive 3D Specimens
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-corvant-text sm:text-3xl">
              Featured Reference Structures
            </h2>
          </div>
          <Link
            href="/specimens"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-corvant-cyan hover:underline"
          >
            Browse all specimens <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((spec) => {
            const sys = SYSTEM_MAP[spec.system];
            return (
              <Link
                key={spec.id}
                href={`/specimens/${spec.id}`}
                className="group flex flex-col justify-between rounded-2xl border border-corvant-border bg-corvant-bg/85 p-5 transition-all hover:border-corvant-cyan/50 hover:shadow-cyan-glow"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-[11px] font-medium text-corvant-muted">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: sys?.colorHex }}
                      />
                      {sys?.shortName}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-corvant-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-corvant-cyan" />
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-corvant-text group-hover:text-corvant-cyan">
                    {spec.canonicalName}
                  </h3>
                  {spec.latinName && (
                    <p className="text-[11px] italic text-corvant-muted">{spec.latinName}</p>
                  )}
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-corvant-muted">
                    {spec.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-corvant-border/70 pt-3">
                  <ProvenanceBadge kind={spec.provenance.kind} validated={spec.provenance.validated} />
                  {spec.id === "femur" && (
                    <span className="text-[10px] font-semibold text-corvant-cyan">
                      8-Scale Deep View
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
