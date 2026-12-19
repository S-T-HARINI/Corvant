"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Compass, GraduationCap, BookOpen, Scissors } from "lucide-react";
import { GUIDED_TOURS } from "@/data/learning/tours";
import { DISSECTION_EXERCISES } from "@/data/learning/exercises";
import { GLOSSARY_TERMS } from "@/data/learning/glossary";
import { Tabs } from "@/components/ui/Tabs";
import { Button } from "@/components/ui/Button";
import {
  loadLearningProgress,
  markExerciseCompleted,
  markTourCompleted,
} from "@/lib/learning-storage";
import type { LearningProgress } from "@/types/learning";
import { QuizRunner } from "./QuizRunner";
import { FlashcardsRunner } from "./FlashcardsRunner";

export function LearningCenterClient() {
  const [tab, setTab] = useState("quizzes");
  const [progress, setProgress] = useState<LearningProgress>({
    completedTourIds: [],
    completedExerciseIds: [],
    quizBestScores: {},
    totalQuestionsAnswered: 0,
  });
  const [glossaryFilter, setGlossaryFilter] = useState("");

  useEffect(() => {
    setProgress(loadLearningProgress());
  }, []);

  const filteredTerms = GLOSSARY_TERMS.filter(
    (g) =>
      g.term.toLowerCase().includes(glossaryFilter.toLowerCase()) ||
      g.definition.toLowerCase().includes(glossaryFilter.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Local progress strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-corvant-border bg-corvant-surface/85 p-4">
          <div className="text-[10px] uppercase tracking-wider text-corvant-muted">Tours Done</div>
          <div className="mt-1 font-mono text-2xl font-bold text-corvant-cyan">
            {progress.completedTourIds.length} / {GUIDED_TOURS.length}
          </div>
        </div>
        <div className="rounded-xl border border-corvant-border bg-corvant-surface/85 p-4">
          <div className="text-[10px] uppercase tracking-wider text-corvant-muted">Exercises</div>
          <div className="mt-1 font-mono text-2xl font-bold text-corvant-teal">
            {progress.completedExerciseIds.length} / {DISSECTION_EXERCISES.length}
          </div>
        </div>
        <div className="rounded-xl border border-corvant-border bg-corvant-surface/85 p-4">
          <div className="text-[10px] uppercase tracking-wider text-corvant-muted">Best Quiz</div>
          <div className="mt-1 font-mono text-2xl font-bold text-corvant-text">
            {progress.quizBestScores["core-anatomy-quiz"]
              ? `${progress.quizBestScores["core-anatomy-quiz"].score}/${progress.quizBestScores["core-anatomy-quiz"].total}`
              : "—"}
          </div>
        </div>
        <div className="rounded-xl border border-corvant-border bg-corvant-surface/85 p-4">
          <div className="text-[10px] uppercase tracking-wider text-corvant-muted">Answered</div>
          <div className="mt-1 font-mono text-2xl font-bold text-corvant-text">
            {progress.totalQuestionsAnswered}
          </div>
        </div>
      </div>

      <Tabs
        activeId={tab}
        onChange={setTab}
        items={[
          { id: "quizzes", label: "Interactive Quiz", count: 10 },
          { id: "flashcards", label: "Flashcards", count: GLOSSARY_TERMS.length },
          { id: "tours", label: "Guided Tours", count: GUIDED_TOURS.length },
          { id: "exercises", label: "Dissection Exercises", count: DISSECTION_EXERCISES.length },
          { id: "glossary", label: "Terminology Glossary", count: GLOSSARY_TERMS.length },
        ]}
      />

      {tab === "quizzes" && (
        <QuizRunner
          onComplete={() => {
            setProgress(loadLearningProgress());
          }}
        />
      )}

      {tab === "flashcards" && <FlashcardsRunner />}

      {tab === "tours" && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {GUIDED_TOURS.map((tour) => {
            const done = progress.completedTourIds.includes(tour.id);
            return (
              <div
                key={tour.id}
                className="flex flex-col justify-between rounded-2xl border border-corvant-border bg-corvant-surface/85 p-5 space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <GraduationCap className="h-4 w-4 text-corvant-cyan" />
                    <span className="text-[10px] text-corvant-muted">
                      {tour.difficulty} · {tour.estimatedMinutes} min
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-semibold text-corvant-text">{tour.title}</h3>
                  <p className="mt-1 text-xs text-corvant-muted">{tour.subtitle}</p>
                  <ol className="mt-4 space-y-2 text-[11px]">
                    {tour.stops.map((st, idx) => (
                      <li key={st.id} className="rounded-lg border border-corvant-border bg-corvant-bg/60 p-2.5">
                        <div className="font-semibold text-corvant-text">
                          {idx + 1}. {st.title}
                        </div>
                        <p className="mt-0.5 text-corvant-muted">{st.keyTakeaway}</p>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <Link
                    href={tour.stops[0].specimenId ? `/specimens/${tour.stops[0].specimenId}` : "/atlas"}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-corvant-cyan px-3 py-2 text-xs font-semibold text-corvant-bg hover:bg-cyan-300"
                  >
                    <Compass className="h-3.5 w-3.5" /> Start
                  </Link>
                  <Button
                    size="sm"
                    variant={done ? "outline" : "secondary"}
                    onClick={() => setProgress(markTourCompleted(tour.id))}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {done ? "Done" : "Complete"}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === "exercises" && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {DISSECTION_EXERCISES.map((ex) => {
            const done = progress.completedExerciseIds.includes(ex.id);
            return (
              <div
                key={ex.id}
                className="flex flex-col justify-between rounded-2xl border border-corvant-border bg-corvant-surface/85 p-5 space-y-4"
              >
                <div>
                  <Scissors className="h-4 w-4 text-corvant-teal" />
                  <h3 className="mt-2.5 text-sm font-semibold text-corvant-text">{ex.title}</h3>
                  <p className="mt-1 text-xs text-corvant-muted">{ex.objective}</p>
                  <ol className="mt-3 list-decimal space-y-1 pl-4 text-[11px] text-corvant-text/90">
                    {ex.steps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ol>
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <Link
                    href={ex.id === "ex-femur-cutaway" ? "/specimens/femur" : "/atlas"}
                    className="inline-flex flex-1 items-center justify-center rounded-lg border border-corvant-border bg-corvant-bg px-3 py-1.5 text-xs text-corvant-cyan hover:border-corvant-cyan/45"
                  >
                    Open Workspace
                  </Link>
                  <Button
                    size="sm"
                    variant={done ? "outline" : "secondary"}
                    onClick={() => setProgress(markExerciseCompleted(ex.id))}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {done ? "Done" : "Mark"}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === "glossary" && (
        <div className="space-y-4">
          <input
            type="text"
            value={glossaryFilter}
            onChange={(e) => setGlossaryFilter(e.target.value)}
            placeholder="Filter anatomical terminology..."
            className="h-10 w-full max-w-md rounded-lg border border-corvant-border bg-corvant-surface px-3.5 text-xs text-corvant-text placeholder:text-corvant-muted focus:border-corvant-cyan focus:outline-none"
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTerms.map((item) => (
              <div key={item.id} className="rounded-xl border border-corvant-border bg-corvant-surface/85 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-corvant-text">
                    <BookOpen className="h-3.5 w-3.5 text-corvant-cyan" />
                    {item.term}
                  </span>
                  <span className="rounded border border-corvant-border px-1.5 py-0.5 text-[10px] text-corvant-muted">
                    {item.category}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-corvant-muted">{item.definition}</p>
                {item.example && (
                  <p className="mt-1 text-[11px] italic text-corvant-teal">e.g. {item.example}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
