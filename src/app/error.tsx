"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-rose-500/35 bg-rose-500/15 text-rose-400">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <h1 className="mt-4 text-xl font-bold text-corvant-text">Something went wrong</h1>
      <p className="mt-2 text-xs text-corvant-muted">
        {error?.message || "An unexpected rendering error occurred while loading this section."}
      </p>
      <div className="mt-6 flex gap-3">
        <Button variant="primary" onClick={reset}>
          <RotateCcw className="h-4 w-4" /> Try Again
        </Button>
        <Link
          href="/"
          className="inline-flex h-9 items-center rounded-lg border border-corvant-border bg-corvant-panel px-4 text-sm text-corvant-text hover:border-corvant-cyan/45"
        >
          Return Home
        </Link>
      </div>
    </main>
  );
}
