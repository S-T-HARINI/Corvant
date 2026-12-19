import React from "react";
import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { LearningCenterClient } from "@/components/learn/LearningCenterClient";

export const metadata: Metadata = {
  title: "Anatomy Learning Center",
  description: "Guided anatomical tours, dissection exercises, terminology glossary, and interactive quizzes with local progress tracking.",
};

export default function LearnPage() {
  return (
    <PageShell className="space-y-6">
      <div className="border-b border-corvant-border pb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-corvant-cyan">
          Structured Education
        </p>
        <h1 className="mt-1.5 text-3xl font-bold text-corvant-text sm:text-4xl">
          Anatomy Learning Center
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-corvant-muted">
          No registration required. Complete guided tours, hands-on dissection exercises,
          terminology review, and scored quizzes with progress saved locally in your browser.
        </p>
      </div>
      <LearningCenterClient />
    </PageShell>
  );
}
