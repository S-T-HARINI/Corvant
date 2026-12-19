import React from "react";
import { AlertTriangle } from "lucide-react";
import { cn } from "@/lib/cn";

export interface DisclaimerBannerProps {
  title?: string;
  children: React.ReactNode;
  variant?: "amber" | "cyan";
  className?: string;
}

export function DisclaimerBanner({
  title = "Educational Notice",
  children,
  variant = "amber",
  className,
}: DisclaimerBannerProps) {
  const styles =
    variant === "amber"
      ? "border-amber-500/30 bg-amber-500/10 text-amber-200"
      : "border-cyan-500/30 bg-cyan-500/10 text-cyan-200";

  return (
    <div
      role="note"
      className={cn("flex items-start gap-3 rounded-xl border px-4 py-3 text-xs leading-relaxed", styles, className)}
    >
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
      <div>
        <span className="font-semibold">{title}: </span>
        <span className="opacity-90">{children}</span>
      </div>
    </div>
  );
}
