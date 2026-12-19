import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { QuizRunner } from "@/components/learn/QuizRunner";
import { QUIZ_QUESTIONS } from "@/data/learning/quizzes";

describe("QuizRunner UI flow", () => {
  it("shows feedback explanation on answer selection and advances to summary", () => {
    render(<QuizRunner quizId="test-quiz" />);
    expect(screen.getByText(/Question 1 of/)).toBeInTheDocument();

    // Answer Q1 correctly
    const correctOption = QUIZ_QUESTIONS[0].options[QUIZ_QUESTIONS[0].correctIndex];
    fireEvent.click(screen.getByRole("button", { name: correctOption }));
    expect(screen.getByText("Correct!")).toBeInTheDocument();

    // Advance through remaining questions
    for (let i = 1; i < QUIZ_QUESTIONS.length; i++) {
      fireEvent.click(screen.getByRole("button", { name: /Next Question/i }));
      const opt = QUIZ_QUESTIONS[i].options[QUIZ_QUESTIONS[i].correctIndex];
      fireEvent.click(screen.getByRole("button", { name: opt }));
    }

    fireEvent.click(screen.getByRole("button", { name: /View Summary/i }));
    expect(screen.getByText(/Assessment Complete/i)).toBeInTheDocument();
    expect(screen.getByText(/10 \/ 10 \(100%\)/)).toBeInTheDocument();

    // Retry resets quiz
    fireEvent.click(screen.getByRole("button", { name: /Retry Quiz/i }));
    expect(screen.getByText(/Question 1 of/)).toBeInTheDocument();
  });
});
