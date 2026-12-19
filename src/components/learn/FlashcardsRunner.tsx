"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, RotateCw } from "lucide-react";
import { GLOSSARY_TERMS } from "@/data/learning/glossary";
import { Button } from "@/components/ui/Button";

export function FlashcardsRunner() {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const card = GLOSSARY_TERMS[index];

  const move = (delta: number) => {
    setFlipped(false);
    setIndex((i) => (i + delta + GLOSSARY_TERMS.length) % GLOSSARY_TERMS.length);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs text-corvant-muted">
        <span className="font-mono text-corvant-cyan">
          Card {index + 1} / {GLOSSARY_TERMS.length}
        </span>
        <span className="rounded border border-corvant-border px-2 py-0.5 text-[10px]">
          {card.category}
        </span>
      </div>

      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-label={flipped ? "Show term front" : "Reveal definition"}
        className="flex min-h-[210px] w-full flex-col items-center justify-center rounded-2xl border border-corvant-cyan/35 bg-corvant-surface/90 p-8 text-center transition-all hover:border-corvant-cyan"
      >
        <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-corvant-cyan">
          {flipped ? "Definition" : "Anatomical Term (Click to Flip)"}
        </div>
        <div className="mt-3 text-xl font-bold text-corvant-text">
          {flipped ? card.definition : card.term}
        </div>
        {flipped && card.example && (
          <p className="mt-3 text-xs italic text-corvant-teal">e.g., {card.example}</p>
        )}
        <div className="mt-5 inline-flex items-center gap-1.5 text-[11px] text-corvant-muted">
          <RotateCw className="h-3.5 w-3.5" /> Flip card
        </div>
      </button>

      <div className="flex items-center justify-between">
        <Button size="sm" variant="secondary" onClick={() => move(-1)}>
          <ChevronLeft className="h-3.5 w-3.5" /> Previous
        </Button>
        <Button size="sm" variant="primary" onClick={() => move(1)}>
          Next <ChevronRight className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
}
