"use client";

import React from "react";
import { cn } from "@/lib/cn";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "outline";
  size?: "sm" | "md" | "lg" | "icon";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "secondary", size = "md", type = "button", ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-corvant-cyan disabled:opacity-50 disabled:pointer-events-none select-none";

    const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
      primary:
        "bg-corvant-cyan text-corvant-bg hover:bg-cyan-300 shadow-cyan-glow font-semibold",
      secondary:
        "bg-corvant-panel text-corvant-text border border-corvant-border hover:bg-corvant-elevated hover:border-cyan-500/40",
      outline:
        "bg-transparent text-corvant-cyan border border-corvant-cyan/40 hover:bg-corvant-cyan/10",
      ghost:
        "bg-transparent text-corvant-muted hover:text-corvant-text hover:bg-corvant-panel/70",
      danger:
        "bg-rose-500/15 text-rose-300 border border-rose-500/30 hover:bg-rose-500/25",
    };

    const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
      sm: "h-8 px-3 text-xs",
      md: "h-9 px-4 text-sm",
      lg: "h-11 px-6 text-sm",
      icon: "h-9 w-9 p-0",
    };

    return (
      <button
        ref={ref}
        type={type}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
