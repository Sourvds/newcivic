import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatCard } from "./StatCard";

describe("StatCard", () => {
  it("renders summary values", () => {
    render(<StatCard label="Open complaints" value={12} helper="Live issue count" />);

    expect(screen.getByText("Open complaints")).toBeInTheDocument();
    expect(screen.getByText("12")).toBeInTheDocument();
    expect(screen.getByText("Live issue count")).toBeInTheDocument();
  });
});

