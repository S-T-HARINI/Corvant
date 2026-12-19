import React from "react";
import Link from "next/link";
import { Activity, Move3d, ScanLine, ArrowRight } from "lucide-react";

const LABS = [
  {
    href: "/labs/physiology",
    icon: Activity,
    title: "Physiology Laboratory",
    tag: "Qualitative 3D Simulations",
    description:
      "Play, pause, and control speed across the cardiac cycle, breathing mechanics, sarcomere contraction, saltatory nerve impulses, dual circulation, and kidney filtration.",
  },
  {
    href: "/labs/biomechanics",
    icon: Move3d,
    title: "Biomechanics Laboratory",
    tag: "ROM-Constrained Joint Rigs",
    description:
      "Explore anatomical movement planes, flexion/extension, abduction/adduction, and agonist-antagonist muscle pairs across Elbow, Knee, and Shoulder rigs.",
  },
  {
    href: "/imaging",
    icon: ScanLine,
    title: "Medical Imaging Studio",
    tag: "Illustrative Schematic Plates",
    description:
      "Inspect axial, coronal, and sagittal schematic cross-sectional plates with windowing controls and a local zero-PHI dataset loader interface.",
  },
];

export function LabsPreview() {
  return (
    <section className="border-y border-corvant-border bg-corvant-surface/40">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-corvant-cyan">
            Scientific Visualization Suites
          </p>
          <h2 className="mt-1.5 text-2xl font-bold text-corvant-text sm:text-3xl">
            Interactive Laboratories
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {LABS.map((lab) => {
            const Icon = lab.icon;
            return (
              <Link
                key={lab.href}
                href={lab.href}
                className="group flex flex-col justify-between rounded-2xl border border-corvant-border bg-corvant-bg/85 p-6 transition-all hover:border-corvant-cyan/50 hover:shadow-cyan-glow"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-corvant-cyan/35 bg-corvant-cyan/10 text-corvant-cyan">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-corvant-teal">
                    {lab.tag}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-corvant-text group-hover:text-corvant-cyan">
                    {lab.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-corvant-muted">
                    {lab.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-corvant-cyan">
                  Launch Studio <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
