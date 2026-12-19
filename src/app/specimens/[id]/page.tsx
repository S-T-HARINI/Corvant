import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { SpecimenDetailView } from "@/components/specimens/SpecimenDetailView";
import { ALL_SPECIMENS } from "@/data/specimens";
import { getSpecimenById } from "@/lib/anatomy-registry";

export function generateStaticParams() {
  return ALL_SPECIMENS.map((s) => ({ id: s.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const spec = getSpecimenById(id);
  if (!spec) return { title: "Specimen Not Found" };
  return {
    title: spec.canonicalName,
    description: spec.description,
  };
}

export default async function SpecimenPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const specimen = getSpecimenById(id);
  if (!specimen) notFound();

  return (
    <PageShell>
      <SpecimenDetailView specimen={specimen} />
    </PageShell>
  );
}
