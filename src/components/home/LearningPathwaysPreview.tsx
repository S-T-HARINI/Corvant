import React from "react";
import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { LEARNING_PATHWAYS } from "@/data/learning/pathways";

export function LearningPathwaysPreview() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-corvant-cyan">
            Anatomy Learning Center
          </p>
          <h2 className="mt-1.5 text-2xl font-bold text-corvant-text sm:text-3xl">
            Guided Learning Pathways
          </h2>
        </div>
        <Link
          href="/learn"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-corvant-cyan hover:underline"
        >
          Open Learning Center <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {LEARNING_PATHWAYS.map((pw) => (
          <Link
            key={pw.id}
            href={pw.linkedHref}
            className="rounded-xl border border-corvant-border bg-corvant-surface/85 p-5 transition-colors hover:border-corvant-cyan/45"
          >
            <div className="flex items-center justify-between">
              <GraduationCap className="h-4 w-4 text-corvant-cyan" />
              <span className="rounded-full border border-corvant-border px-2 py-0.5 text-[10px] text-corvant-muted">
                {pw.level}
              </span>
            </div>
            <h3 className="mt-3 text-sm font-semibold text-corvant-text">{pw.title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-corvant-muted">{pw.description}</p>
            <div className="mt-3 text-[10px] font-mono text-corvant-teal">
              {pw.modulesCount} modules · ~{pw.estimatedMinutes} min
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
