import React from "react";
import { SearchX } from "lucide-react";
import { cn } from "@/lib/cn";

export interface EmptyStateProps {
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border border-dashed border-corvant-border bg-corvant-surface/60 px-6 py-12 text-center",
        className
      )}
    >
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-corvant-border bg-corvant-panel text-corvant-muted">
        <SearchX className="h-5 w-5" />
      </div>
      <h3 className="text-sm font-semibold text-corvant-text">{title}</h3>
      <p className="mt-1 max-w-md text-xs text-corvant-muted">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
