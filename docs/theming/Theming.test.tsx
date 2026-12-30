// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { theme } from "../../packages/theme/src";
import { Cards, Fields, MainButtonSizes, OtherButtons } from "./ButtonsAndFields/ButtonsAndFields";
import { ColorRoles, Palette, Readability } from "./Colors/Colors";
import { Differences } from "./Differences/Differences";
import { Corners, Shadows, Spacing } from "./ShapeAndSpacing/ShapeAndSpacing";
import { Fonts, FontSizes, FontWeights } from "./Typography/Typography";
import { usage } from "./usage/usage";

afterEach(cleanup);

const dataRows = () => screen.getAllByRole("row").length - screen.getAllByRole("table").length;

describe("theming pages", () => {
  it.each([
    ["color roles", ColorRoles, theme.roles.length],
    ["readability", Readability, usage.textPairs.length],
    ["fonts", Fonts, theme.fonts.length],
    ["font sizes", FontSizes, theme.fontSizes.length],
    ["font weights", FontWeights, theme.fontWeights.length],
    ["corners", Corners, theme.radii.length],
    ["shadows", Shadows, theme.shadows.length],
    ["spacing", Spacing, theme.spacing.length],
    ["main button sizes", MainButtonSizes, usage.mainButtonSizes.length],
    ["other buttons", OtherButtons, usage.buttons.length],
    ["fields", Fields, usage.fields.length],
    ["cards", Cards, usage.cards.length],
    ["differences", Differences, usage.differences.length],
  ])("lists every rule for %s", (_, Page, count) => {
    render(<Page />);
    expect(dataRows()).toBe(count);
  });

  it("shows every color but white in the palette", () => {
    render(<Palette />);
    expect(screen.getAllByRole("listitem")).toHaveLength(theme.colors.length - 1);
  });

  it("marks text below the contrast guideline", () => {
    render(<Readability />);
    const row = (name: string) => within(screen.getByText(name).closest("tr") as HTMLElement);
    expect(row("Main button").getByText("Below it")).toBeTruthy();
    expect(row("Prompt button").getByText("4.47 to 1")).toBeTruthy();
    expect(row("Main text").getByText("Meets it")).toBeTruthy();
  });
});
