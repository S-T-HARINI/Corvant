"use client";

import React from "react";
import { ChevronDown, ChevronUp, Layers, Info } from "lucide-react";
import { cn } from "@/lib/cn";

export interface MobileBottomSheetProps {
  activeTab: "none" | "layers" | "info";
  onChangeTab: (tab: "none" | "layers" | "info") => void;
  layersContent: React.ReactNode;
  infoContent: React.ReactNode;
  selectedLabel?: string;
}

export function MobileBottomSheet({
  activeTab,
  onChangeTab,
  layersContent,
  infoContent,
  selectedLabel,
}: MobileBottomSheetProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 lg:hidden">
      <div className="corvant-panel-elevated rounded-t-2xl border-t shadow-2xl">
        <div className="flex items-center justify-between gap-2 px-3 py-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onChangeTab(activeTab === "layers" ? "none" : "layers")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium",
                activeTab === "layers"
                  ? "border-corvant-cyan/50 bg-corvant-cyan/15 text-corvant-cyan"
                  : "border-corvant-border bg-corvant-bg text-corvant-text"
              )}
            >
              <Layers className="h-3.5 w-3.5" />
              Layers
            </button>
            <button
              type="button"
              onClick={() => onChangeTab(activeTab === "info" ? "none" : "info")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium",
                activeTab === "info"
                  ? "border-corvant-cyan/50 bg-corvant-cyan/15 text-corvant-cyan"
                  : "border-corvant-border bg-corvant-bg text-corvant-text"
              )}
            >
              <Info className="h-3.5 w-3.5" />
              {selectedLabel || "Structure"}
            </button>
          </div>
          {activeTab !== "none" && (
            <button
              type="button"
              onClick={() => onChangeTab("none")}
              aria-label="Collapse panel"
              className="rounded-lg p-1.5 text-corvant-muted hover:text-corvant-text"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          )}
          {activeTab === "none" && (
            <ChevronUp className="h-4 w-4 text-corvant-muted" aria-hidden="true" />
          )}
        </div>

        {activeTab !== "none" && (
          <div className="h-[52vh] border-t border-corvant-border">
            {activeTab === "layers" ? layersContent : infoContent}
          </div>
        )}
      </div>
    </div>
  );
}
