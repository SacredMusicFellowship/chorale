import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { theme } from "../../../packages/theme/src";
import { Fonts, FontSizes, FontWeights } from "./Typography";

const rows = () => screen.getAllByRole("row").slice(1);

describe("Typography", () => {
  it("lists every font", () => {
    render(<Fonts />);
    expect(rows().map((row) => row.textContent)).toEqual(
      theme.fonts.map(({ app, family, usedFor }) => `${app === "web" ? "Web" : "Native"}${family}${usedFor}`),
    );
  });

  it("draws each size", () => {
    render(<FontSizes />);
    expect(rows().map((row) => row.querySelector("span")?.style.fontSize)).toEqual(theme.fontSizes.map(({ px }) => `${px}px`));
  });

  it("draws each weight", () => {
    render(<FontWeights />);
    expect(rows().map((row) => row.querySelector("span")?.style.fontWeight)).toEqual(
      theme.fontWeights.map(({ value }) => String(value)),
    );
  });
});
