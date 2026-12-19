import React from "react";
import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { CatalogueClient } from "@/components/catalogue/CatalogueClient";

export const metadata: Metadata = {
  title: "Anatomical Catalogue & Knowledge Graph",
  description: "Filterable directory of all verified CORVANT anatomical records with interactive node-link relationship explorer.",
};

export default async function CataloguePage({
  searchParams,
}: {
  searchParams: Promise<{ node?: string }>;
}) {
  const params = await searchParams;
  return (
    <PageShell className="space-y-6">
      <div className="border-b border-corvant-border pb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-corvant-cyan">
          Structured Directory & Graph
        </p>
        <h1 className="mt-1.5 text-3xl font-bold text-corvant-text sm:text-4xl">
          Anatomical Catalogue
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-corvant-muted">
          Explore typed anatomical relationships (articulates with, attaches to, supplied
          by, innervated by, contains) alongside the complete searchable specimen catalogue.
        </p>
      </div>
      <CatalogueClient initialNode={params.node} />
    </PageShell>
  );
}
