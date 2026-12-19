import React from "react";
import { cn } from "@/lib/cn";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-lg bg-corvant-panel/70 border border-corvant-border/40",
        className
      )}
      aria-hidden="true"
    />
  );
}

export function ViewerSkeleton({ label = "Loading 3D anatomical viewport..." }: { label?: string }) {
  return (
    <div
      className="flex h-full min-h-[360px] w-full flex-col items-center justify-center gap-3 rounded-xl border border-corvant-border bg-corvant-bg/80 p-6 text-center"
      role="status"
      aria-live="polite"
    >
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 rounded-full border-2 border-corvant-border" />
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-corvant-cyan" />
      </div>
      <p className="text-xs font-medium tracking-wide text-corvant-muted">{label}</p>
    </div>
  );
}
