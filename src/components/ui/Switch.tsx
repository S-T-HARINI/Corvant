"use client";

import React from "react";
import { cn } from "@/lib/cn";

export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  ariaLabel: string;
  disabled?: boolean;
  className?: string;
}

export function Switch({
  checked,
  onChange,
  ariaLabel,
  disabled = false,
  className,
}: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-corvant-cyan disabled:opacity-40",
        checked
          ? "bg-corvant-cyan/25 border-corvant-cyan"
          : "bg-corvant-bg border-corvant-border",
        className
      )}
    >
      <span
        className={cn(
          "inline-block h-3.5 w-3.5 transform rounded-full transition-transform",
          checked ? "translate-x-4 bg-corvant-cyan" : "translate-x-0.5 bg-corvant-muted"
        )}
      />
    </button>
  );
}
