import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { FlashcardsRunner } from "@/components/learn/FlashcardsRunner";

describe("FlashcardsRunner", () => {
  it("flips card to reveal definition and advances to next card", () => {
    render(<FlashcardsRunner />);
    expect(screen.getByText(/Card 1 \//)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Reveal definition/i }));
    expect(screen.getByText("Definition")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Next/i }));
    expect(screen.getByText(/Card 2 \//)).toBeInTheDocument();
  });
});
