import React from "react";

export function SkipToContentLink({ targetId = "main-content" }: { targetId?: string }) {
  return (
    <a
      href={`#${targetId}`}
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-corvant-cyan focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-corvant-bg focus:shadow-lg"
    >
      Skip to main content
    </a>
  );
}
