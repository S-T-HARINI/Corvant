"use client";

import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, Compass, Bone } from "lucide-react";
import { ViewerSkeleton } from "@/components/ui/Skeleton";
import { ALL_SPECIMENS } from "@/data/specimens";

const Hero3DPreview = dynamic(
  () => import("./Hero3DPreview").then((m) => m.Hero3DPreview),
  { ssr: false, loading: () => <ViewerSkeleton label="Initializing CORVANT preview..." /> }
);

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-corvant-border corvant-grid-bg">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20 lg:px-8">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-corvant-cyan/35 bg-corvant-cyan/10 px-3.5 py-1 text-[11px] font-medium tracking-[0.14em] text-corvant-cyan uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-corvant-cyan" />
            Interactive Scientific Human Atlas
          </div>

          <div>
            <h1 className="text-4xl font-bold tracking-[0.12em] text-corvant-text sm:text-5xl lg:text-6xl">
              CORVANT
            </h1>
            <p className="mt-2 text-sm font-semibold tracking-[0.28em] text-corvant-cyan uppercase sm:text-base">
              THE HUMAN ATLAS
            </p>
            <p className="mt-4 text-lg font-light text-corvant-text/90 sm:text-xl">
              Every Layer. Every Structure. Every Detail.
            </p>
          </div>

          <p className="max-w-xl text-sm leading-relaxed text-corvant-muted">
            Investigate the human body across ten aligned anatomical layers — from
            external contours down to individual organs, cross-sections, Haversian
            osteons, bone cells, and nanoscale mineral-collagen matrices.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/atlas"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-corvant-cyan px-6 text-sm font-semibold text-corvant-bg shadow-cyan-glow transition-colors hover:bg-cyan-300"
            >
              <Compass className="h-4 w-4" />
              Enter 3D Human Atlas
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/specimens/femur"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-corvant-border bg-corvant-panel/90 px-5 text-sm font-medium text-corvant-text transition-colors hover:border-corvant-cyan/50 hover:text-corvant-cyan"
            >
              <Bone className="h-4 w-4" />
              Explore Femur Reference
            </Link>
          </div>

          <dl className="grid grid-cols-3 gap-4 border-t border-corvant-border/80 pt-6">
            <div>
              <dt className="text-[10px] uppercase tracking-wider text-corvant-muted">Layers</dt>
              <dd className="mt-1 font-mono text-xl font-semibold text-corvant-text">10</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-wider text-corvant-muted">Systems</dt>
              <dd className="mt-1 font-mono text-xl font-semibold text-corvant-text">11</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-wider text-corvant-muted">Specimens</dt>
              <dd className="mt-1 font-mono text-xl font-semibold text-corvant-cyan">{ALL_SPECIMENS.length}</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-6">
          <Hero3DPreview />
        </div>
      </div>
    </section>
  );
}
