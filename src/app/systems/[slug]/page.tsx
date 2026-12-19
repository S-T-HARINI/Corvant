import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BookOpen } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { ANATOMICAL_SYSTEMS, getSystemBySlug } from "@/data/systems";
import { getSpecimensBySystem } from "@/lib/anatomy-registry";
import { getReferencesByIds } from "@/data/references";
import { ProvenanceBadge } from "@/components/ui/ProvenanceBadge";
import { AssistantTriggerButton } from "@/components/assistant/AssistantTriggerButton";

export function generateStaticParams() {
  return ANATOMICAL_SYSTEMS.map((s) => ({ slug: s.slug }));
}

export default async function SystemDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sys = getSystemBySlug(slug);
  if (!sys) notFound();

  const specimens = getSpecimensBySystem(sys.id);
  const refs = getReferencesByIds(sys.referenceIds);

  return (
    <PageShell className="space-y-8">
      <div className="border-b border-corvant-border pb-6">
        <Link
          href="/systems"
          className="inline-flex items-center gap-1.5 text-xs text-corvant-muted hover:text-corvant-cyan"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All Systems
        </Link>

        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span
                className="h-3.5 w-3.5 rounded-full"
                style={{ backgroundColor: sys.colorHex }}
              />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-corvant-cyan">
                Organ System
              </span>
            </div>
            <h1 className="mt-2 text-3xl font-bold text-corvant-text sm:text-4xl">
              {sys.name}
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-corvant-muted">
              {sys.description}
            </p>
          </div>
          <AssistantTriggerButton
            context={{ activeSystem: sys.id, currentRoute: `/systems/${sys.slug}` }}
            prefillQuestion={`Summarize the main structures and functions of the ${sys.name}.`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-corvant-border bg-corvant-surface/85 p-5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-corvant-cyan">
            Primary Functions
          </h2>
          <ul className="mt-3 space-y-1.5 text-xs text-corvant-text/90">
            {sys.primaryFunctions.map((fn) => (
              <li key={fn} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-corvant-cyan" />
                <span>{fn}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-corvant-border bg-corvant-surface/85 p-5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-corvant-cyan">
            Educational Overview
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-corvant-text/90">
            {sys.overviewClinicalNote}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {sys.linkedLayerNumbers.map((num) => (
              <Link
                key={num}
                href="/atlas"
                className="rounded-full border border-corvant-border bg-corvant-bg px-2.5 py-1 font-mono text-[10px] text-corvant-teal hover:border-corvant-cyan/45"
              >
                Atlas Layer {String(num).padStart(2, "0")}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-corvant-text">
          Implemented Specimens ({specimens.length})
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {specimens.map((spec) => (
            <Link
              key={spec.id}
              href={`/specimens/${spec.id}`}
              className="group flex flex-col justify-between rounded-xl border border-corvant-border bg-corvant-surface/85 p-5 transition-colors hover:border-corvant-cyan/45"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-wider text-corvant-muted">
                    {spec.classification}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-corvant-muted group-hover:text-corvant-cyan" />
                </div>
                <h3 className="mt-2 text-base font-semibold text-corvant-text group-hover:text-corvant-cyan">
                  {spec.canonicalName}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs text-corvant-muted">
                  {spec.description}
                </p>
              </div>
              <div className="mt-4 border-t border-corvant-border/70 pt-3">
                <ProvenanceBadge kind={spec.provenance.kind} validated={spec.provenance.validated} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-corvant-border bg-corvant-surface/85 p-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-corvant-text">
          <BookOpen className="h-4 w-4 text-corvant-cyan" /> Standard References
        </div>
        <ul className="mt-2.5 space-y-1 text-xs text-corvant-muted">
          {refs.map((r) => (
            <li key={r.id}>
              • <strong className="text-corvant-text">{r.title}</strong> — {r.authorsOrOrganization} ({r.editionOrYear})
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
