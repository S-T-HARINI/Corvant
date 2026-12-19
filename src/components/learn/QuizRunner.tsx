"use client";

import React, { useState } from "react";
import { CheckCircle2, XCircle, RotateCcw, ArrowRight } from "lucide-react";
import { QUIZ_QUESTIONS } from "@/data/learning/quizzes";
import { Button } from "@/components/ui/Button";
import { recordQuizResult } from "@/lib/learning-storage";
import { cn } from "@/lib/cn";

export function QuizRunner({
  quizId = "core-anatomy-quiz",
  onComplete,
}: {
  quizId?: string;
  onComplete?: (score: number, total: number) => void;
}) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = QUIZ_QUESTIONS[index];
  const answered = selected !== null;
  const isCorrect = selected === q.correctIndex;

  const handleChoose = (optIdx: number) => {
    if (answered) return;
    setSelected(optIdx);
    if (optIdx === q.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 < QUIZ_QUESTIONS.length) {
      setIndex((i) => i + 1);
      setSelected(null);
    } else {
      const finalScore = score;
      recordQuizResult(quizId, finalScore, QUIZ_QUESTIONS.length);
      setFinished(true);
      onComplete?.(finalScore, QUIZ_QUESTIONS.length);
    }
  };

  const handleRetry = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const pct = Math.round((score / QUIZ_QUESTIONS.length) * 100);
    return (
      <div className="rounded-2xl border border-corvant-cyan/35 bg-corvant-surface/90 p-8 text-center space-y-4">
        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-corvant-cyan">
          Assessment Complete
        </div>
        <div className="font-mono text-4xl font-bold text-corvant-text">
          {score} / {QUIZ_QUESTIONS.length} ({pct}%)
        </div>
        <p className="mx-auto max-w-md text-xs text-corvant-muted">
          {pct >= 80
            ? "Strong command of core human anatomy across osteology, cardiopulmonary, neural, and microscopic scales."
            : "Review the highlighted specimens and explanations, then retry to strengthen retention."}
        </p>
        <div className="pt-2">
          <Button variant="primary" onClick={handleRetry}>
            <RotateCcw className="h-4 w-4" />
            Retry Quiz
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-corvant-border bg-corvant-surface/90 p-6 space-y-5">
      <div className="flex items-center justify-between text-xs text-corvant-muted">
        <span className="font-mono text-corvant-cyan">
          Question {index + 1} of {QUIZ_QUESTIONS.length}
        </span>
        <span>
          Score: <strong className="text-corvant-text">{score}</strong>
        </span>
      </div>

      <h3 className="text-base font-semibold leading-snug text-corvant-text">{q.prompt}</h3>

      <div className="space-y-2.5">
        {q.options.map((opt, idx) => {
          const isThis = selected === idx;
          const isRight = idx === q.correctIndex;
          return (
            <button
              key={opt}
              type="button"
              disabled={answered}
              onClick={() => handleChoose(idx)}
              className={cn(
                "flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-xs transition-colors",
                !answered && "border-corvant-border bg-corvant-bg hover:border-corvant-cyan/50 text-corvant-text",
                answered && isRight && "border-teal-500 bg-teal-500/15 text-teal-200",
                answered && isThis && !isRight && "border-rose-500 bg-rose-500/15 text-rose-200",
                answered && !isRight && !isThis && "border-corvant-border/40 bg-corvant-bg/40 text-corvant-muted"
              )}
            >
              <span>{opt}</span>
              {answered && isRight && <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-400" />}
              {answered && isThis && !isRight && <XCircle className="h-4 w-4 shrink-0 text-rose-400" />}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="rounded-xl border border-corvant-border bg-corvant-bg/80 p-4 text-xs leading-relaxed">
          <div className={cn("font-semibold", isCorrect ? "text-teal-300" : "text-rose-300")}>
            {isCorrect ? "Correct!" : "Not quite."}
          </div>
          <p className="mt-1 text-corvant-muted">{q.explanation}</p>
          <div className="mt-3 flex justify-end">
            <Button variant="primary" size="sm" onClick={handleNext}>
              {index + 1 < QUIZ_QUESTIONS.length ? "Next Question" : "View Summary"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
