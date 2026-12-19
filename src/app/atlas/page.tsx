import React from "react";
import type { Metadata } from "next";
import { AtlasWorkspaceClient } from "@/components/atlas/AtlasWorkspaceClient";

export const metadata: Metadata = {
  title: "3D Human Atlas",
  description:
    "Explore 10 spatially aligned anatomical layers with isolation, transparency, exploded anatomy, sectional planes, and interactive selection.",
};

export default async function AtlasPage({
  searchParams,
}: {
  searchParams: Promise<{ structure?: string }>;
}) {
  const params = await searchParams;
  return <AtlasWorkspaceClient initialStructure={params.structure} />;
}
