"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useAssistant } from "@/store/assistant-store";
import type { AssistantContext } from "@/types/assistant";

export function AssistantTriggerButton({
  label = "Ask Assistant",
  context,
  prefillQuestion,
  variant = "outline",
  size = "sm",
}: {
  label?: string;
  context?: Partial<AssistantContext>;
  prefillQuestion?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md";
}) {
  const { openDrawer } = useAssistant();
  return (
    <Button
      variant={variant}
      size={size}
      onClick={() => openDrawer(context, prefillQuestion)}
    >
      <Sparkles className="h-3.5 w-3.5" />
      {label}
    </Button>
  );
}
