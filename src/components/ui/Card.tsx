import React from "react";
import { cn } from "@/lib/cn";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  elevated?: boolean;
}

export function Card({
  className,
  interactive = false,
  elevated = false,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border transition-all duration-200",
        elevated
          ? "bg-corvant-panel/90 border-corvant-cyan/25"
          : "bg-corvant-surface/85 border-corvant-border",
        interactive &&
          "hover:border-corvant-cyan/45 hover:bg-corvant-panel/90 hover:shadow-cyan-glow",
        className
      )}
      {...props}
    />
  );
}
