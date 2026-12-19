import React from "react";
import Link from "next/link";
import { ShieldCheck, BookOpen, Cpu } from "lucide-react";

export function ScientificStandardsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-corvant-border bg-corvant-surface/75 p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div>
            <ShieldCheck className="h-5 w-5 text-corvant-cyan" />
            <h3 className="mt-3 text-sm font-semibold text-corvant-text">
              Honest Asset Provenance
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-corvant-muted">
              Every built-in procedural 3D model and schematic imaging plate is explicitly
              badged as illustrative. External licensed GLB/glTF datasets drop cleanly into
              the same shared coordinate frame.
            </p>
          </div>
          <div>
            <BookOpen className="h-5 w-5 text-corvant-teal" />
            <h3 className="mt-3 text-sm font-semibold text-corvant-text">
              Standard References Only
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-corvant-muted">
              Terminology and structural descriptions cite established references including
              Terminologia Anatomica (TA2), OpenStax Anatomy & Physiology 2e, Gray's Anatomy,
              and Ross Histology.
            </p>
          </div>
          <div>
            <Cpu className="h-5 w-5 text-corvant-cyan" />
            <h3 className="mt-3 text-sm font-semibold text-corvant-text">
              Accessible & Resilient
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-corvant-muted">
              Full keyboard support, reduced-motion awareness, non-WebGL 2D fallback,
              and grounded deterministic Q&A mean core education works everywhere without
              sign-up.
            </p>
          </div>
        </div>
        <div className="mt-6 border-t border-corvant-border pt-4 text-right">
          <Link href="/about" className="text-xs font-medium text-corvant-cyan hover:underline">
            Read About CORVANT & Methodology →
          </Link>
        </div>
      </div>
    </section>
  );
}
