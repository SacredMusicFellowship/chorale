import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { theme } from "../../../packages/theme/src";
import { Corners, Shadows, Spacing } from "./ShapeAndSpacing";

const samples = () => screen.getAllByRole("row").slice(1).map((row) => row.querySelector("[style]") as HTMLElement);

describe("Shape and spacing", () => {
  it("draws each corner", () => {
    render(<Corners />);
    expect(samples().map(({ style }) => style.borderRadius)).toEqual(theme.radii.map(({ px }) => `${px}px`));
  });

  it("draws each shadow", () => {
    render(<Shadows />);
    expect(samples().every(({ style }) => style.boxShadow)).toBe(true);
    expect(samples()).toHaveLength(theme.shadows.length);
  });

  it("draws each gap", () => {
    render(<Spacing />);
    expect(samples().map(({ style }) => style.width)).toEqual(theme.spacing.map(({ px }) => `${px}px`));
  });
});
