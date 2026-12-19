import React from "react";
import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { SearchPageClient } from "@/components/search/SearchPageClient";

export const metadata: Metadata = {
  title: "Search",
  description: "Intelligent synonym-aware search across all CORVANT anatomical specimens, systems, and microscopic hierarchies.",
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  return (
    <PageShell className="space-y-6">
      <div className="border-b border-corvant-border pb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-corvant-cyan">
          Global Discovery
        </p>
        <h1 className="mt-1.5 text-3xl font-bold text-corvant-text sm:text-4xl">
          Search CORVANT
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-corvant-muted">
          Query canonical scientific terminology, common synonyms (e.g. thigh bone,
          collarbone, shoulder blade, windpipe), body regions, and organ systems.
        </p>
      </div>
      <SearchPageClient initialQuery={params.q ?? ""} />
    </PageShell>
  );
}
