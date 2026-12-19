import React from "react";
import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[65vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-corvant-cyan/35 bg-corvant-cyan/10 text-corvant-cyan">
        <Compass className="h-7 w-7" />
      </div>
      <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-corvant-cyan">
        404 · Route Not Found
      </p>
      <h1 className="mt-2 text-2xl font-bold text-corvant-text">
        Structure or Page Not Found
      </h1>
      <p className="mt-2 text-xs leading-relaxed text-corvant-muted">
        The requested anatomical specimen or section could not be located in the
        CORVANT atlas.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/atlas"
          className="inline-flex h-9 items-center rounded-lg bg-corvant-cyan px-4 text-xs font-semibold text-corvant-bg hover:bg-cyan-300"
        >
          Open 3D Human Atlas
        </Link>
        <Link
          href="/specimens"
          className="inline-flex h-9 items-center rounded-lg border border-corvant-border bg-corvant-panel px-4 text-xs font-medium text-corvant-text hover:border-corvant-cyan/45"
        >
          Browse Specimens
        </Link>
      </div>
    </main>
  );
}
