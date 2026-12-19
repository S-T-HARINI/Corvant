import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { BookOpen, Compass, ShieldCheck, Layers } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { SCIENTIFIC_REFERENCES } from "@/data/references";
import { ALL_SPECIMENS } from "@/data/specimens";
import { ANATOMICAL_RELATIONSHIPS } from "@/data/relationships";
import { DisclaimerBanner } from "@/components/ui/DisclaimerBanner";

export const metadata: Metadata = {
  title: "About CORVANT",
  description: "Mission, architecture, scientific standards, asset provenance policy, and standard references behind CORVANT — THE HUMAN ATLAS.",
};

export default function AboutPage() {
  return (
    <PageShell className="space-y-10">
      <div className="border-b border-corvant-border pb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-corvant-cyan">
          About the Platform
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-corvant-text sm:text-4xl">
          CORVANT — THE HUMAN ATLAS
        </h1>
        <p className="mt-2 text-base text-corvant-teal">
          Every Layer. Every Structure. Every Detail.
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-corvant-muted">
          CORVANT is an interactive web-based human anatomy exploration platform built to
          bridge macroscopic full-body visualization, regional organ systems, individual
          specimen inspection, multi-scale histology, and qualitative physiological and
          biomechanical demonstrations.
        </p>
      </div>

      <DisclaimerBanner title="Scientific Provenance & CC BY-SA 4.0 Attribution">
        CORVANT&apos;s interactive 3D Human Atlas renders <strong>2,827+ real anatomical meshes</strong>{" "}
        derived from <strong>Z-Anatomy (CC BY-SA 4.0)</strong> and{" "}
        <strong>BodyParts3D / DBCLS (CC BY-SA 2.1 Japan)</strong> (including Brain,
        Spinal Cord, Cranial &amp; Peripheral Nerves, Skeleton, Muscles, Joints,
        Cardiovascular, Visceral, and Lymphatic systems; see{" "}
        <code>public/models/LICENSE-Z-ANATOMY.txt</code> for full credits including
        University of Dundee CAHID and University of Washington). Microscopic cellular
        scenes, cross-section cutaways, physiology/biomechanics simulations, and
        schematic imaging plates remain clearly labeled illustrative educational models.
        CORVANT is strictly educational and NOT a medical diagnostic service.
      </DisclaimerBanner>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-corvant-border bg-corvant-surface/85 p-5">
          <Layers className="h-5 w-5 text-corvant-cyan" />
          <h2 className="mt-3 text-sm font-semibold text-corvant-text">Shared Metric Frame</h2>
          <p className="mt-1.5 text-xs leading-relaxed text-corvant-muted">
            All 10 atlas layers and external GLB/glTF integration slots align to a single
            1.72 m Y-up metric coordinate system (+Y superior, +Z anterior).
          </p>
        </div>
        <div className="rounded-xl border border-corvant-border bg-corvant-surface/85 p-5">
          <ShieldCheck className="h-5 w-5 text-corvant-teal" />
          <h2 className="mt-3 text-sm font-semibold text-corvant-text">Provenance Tracking</h2>
          <p className="mt-1.5 text-xs leading-relaxed text-corvant-muted">
            Every anatomical record tracks provenance (`illustrative_procedural`, `authored_mesh`,
            `licensed_dataset`, or `segmented_medical_imaging`) and validation status.
          </p>
        </div>
        <div className="rounded-xl border border-corvant-border bg-corvant-surface/85 p-5">
          <Compass className="h-5 w-5 text-corvant-cyan" />
          <h2 className="mt-3 text-sm font-semibold text-corvant-text">Catalogue Coverage</h2>
          <p className="mt-1.5 text-xs leading-relaxed text-corvant-muted">
            Currently includes {ALL_SPECIMENS.length} structured specimens across all 11
            systems linked by {ANATOMICAL_RELATIONSHIPS.length} typed relationship edges.
          </p>
        </div>
      </div>

      <section className="rounded-2xl border border-corvant-border bg-corvant-surface/85 p-6">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-corvant-cyan" />
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-corvant-text">
            Standard Anatomical References
          </h2>
        </div>
        <ul className="mt-4 space-y-2.5 text-xs text-corvant-muted">
          {Object.values(SCIENTIFIC_REFERENCES).map((ref) => (
            <li key={ref.id} className="leading-relaxed">
              <strong className="text-corvant-text">{ref.title}</strong> — {ref.authorsOrOrganization} ({ref.editionOrYear})
              {ref.publisher ? `, ${ref.publisher}` : ""}. {ref.sectionHint}
            </li>
          ))}
        </ul>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/atlas"
          className="inline-flex h-10 items-center gap-2 rounded-xl bg-corvant-cyan px-5 text-xs font-semibold text-corvant-bg hover:bg-cyan-300"
        >
          Launch 3D Human Atlas
        </Link>
        <Link
          href="/specimens/femur"
          className="inline-flex h-10 items-center gap-2 rounded-xl border border-corvant-border bg-corvant-panel px-5 text-xs font-medium text-corvant-text hover:border-corvant-cyan/45"
        >
          Inspect Femur Reference
        </Link>
      </div>
    </PageShell>
  );
}
