import React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { AtlasFallback2D } from "@/components/three/AtlasFallback2D";
import { ProvenanceBadge } from "@/components/ui/ProvenanceBadge";

describe("fallback and provenance UI components", () => {
  it("renders accessible 2D anatomical fallback and fires onSelect", () => {
    const onSelect = vi.fn();
    render(<AtlasFallback2D selectedId="femur" onSelect={onSelect} />);
    const heartBtn = screen.getByRole("button", { name: "Select Heart" });
    fireEvent.click(heartBtn);
    expect(onSelect).toHaveBeenCalledWith("heart");
  });

  it("renders honest illustrative procedural provenance badge", () => {
    render(<ProvenanceBadge kind="illustrative_procedural" validated={false} />);
    expect(screen.getByText("Illustrative Procedural Model")).toBeInTheDocument();
  });
});
