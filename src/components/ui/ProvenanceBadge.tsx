import React from "react";
import { Info, ShieldCheck, Sparkles } from "lucide-react";
import type { AssetProvenanceKind } from "@/types/anatomy";
import { cn } from "@/lib/cn";

export interface ProvenanceBadgeProps {
  kind: AssetProvenanceKind;
  validated?: boolean;
  className?: string;
}

export function ProvenanceBadge({
  kind,
  validated = false,
  className,
}: ProvenanceBadgeProps) {
  if (kind === "licensed_dataset" || kind === "segmented_medical_imaging") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border border-teal-500/35 bg-teal-500/15 px-2.5 py-0.5 text-[11px] font-medium text-teal-300",
          className
        )}
        title="Licensed anatomical or medical imaging dataset"
      >
        <ShieldCheck className="h-3 w-3" />
        {validated ? "Validated Dataset" : "Licensed Dataset"}
      </span>
    );
  }

  if (kind === "authored_mesh") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border border-cyan-500/35 bg-cyan-500/15 px-2.5 py-0.5 text-[11px] font-medium text-cyan-300",
          className
        )}
      >
        <Sparkles className="h-3 w-3" />
        Authored Mesh (Educational)
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-300",
        className
      )}
      title="Procedurally generated illustrative 3D model — not clinically validated CT/MRI geometry"
    >
      <Info className="h-3 w-3" />
      Illustrative Procedural Model
    </span>
  );
}
