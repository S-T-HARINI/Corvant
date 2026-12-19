import React from "react";
import Link from "next/link";
import { ArrowRight, Microscope } from "lucide-react";
import { MICROSCOPIC_CHAINS } from "@/data/microscopic-chains";

export function MicroscopicPreview() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-corvant-cyan">
            Multi-Scale Explorer
          </p>
          <h2 className="mt-1.5 text-2xl font-bold text-corvant-text sm:text-3xl">
            From Organ to Cellular Matrix
          </h2>
          <p className="mt-1.5 max-w-2xl text-xs text-corvant-muted">
            Explicit scale transitions between independently modeled anatomical levels — never
            faked continuous zoom.
          </p>
        </div>
        <Link
          href="/microscopic"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-corvant-cyan hover:underline"
        >
          Open Microscopic Explorer <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {MICROSCOPIC_CHAINS.map((chain) => (
          <Link
            key={chain.id}
            href={`/microscopic?chain=${chain.id}`}
            className="rounded-xl border border-corvant-border bg-corvant-surface/85 p-5 transition-colors hover:border-corvant-cyan/45"
          >
            <div className="flex items-center justify-between">
              <Microscope className="h-4 w-4 text-corvant-cyan" />
              <span className="font-mono text-[10px] text-corvant-muted">
                {chain.levels.length} scales
              </span>
            </div>
            <h3 className="mt-3 text-sm font-semibold text-corvant-text">{chain.name}</h3>
            <p className="mt-1.5 text-xs text-corvant-muted">{chain.summary}</p>
            <div className="mt-3 flex flex-wrap gap-1">
              {chain.levels.map((lvl) => (
                <span
                  key={lvl.id}
                  className="rounded border border-corvant-border bg-corvant-bg px-2 py-0.5 font-mono text-[10px] text-corvant-teal"
                >
                  {lvl.approximateSize}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
