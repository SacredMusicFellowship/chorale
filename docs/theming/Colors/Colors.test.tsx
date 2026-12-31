import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { colorHex, theme } from "../../../packages/theme/src";
import { usage } from "../usage/usage";
import { ColorRoles, OtherColors, Palette, Readability } from "./Colors";

const row = (name: string) => within(screen.getByText(name, { selector: "td, td *" }).closest("tr") as HTMLElement);

describe("Colors", () => {
  it("shows each role with its own color", () => {
    render(<ColorRoles />);
    for (const { name, color } of theme.roles) {
      expect(row(name).getByText(color)).toBeTruthy();
      expect(row(name).getByText(colorHex(color))).toBeTruthy();
    }
  });

  it("marks text below the contrast guideline", () => {
    render(<Readability />);
    expect(row("Main button").getByText("Below it")).toBeTruthy();
    expect(row("Prompt button").getByText("4.47 to 1")).toBeTruthy();
    expect(row("Main text").getByText("Meets it")).toBeTruthy();
  });

  it("shows every color with its value and counts", () => {
    render(<Palette />);
    expect(screen.getAllByRole("listitem")).toHaveLength(theme.colors.length);
    const amber = screen.getByText("amber-600").closest("li")?.textContent;
    expect(amber).toContain("#d97706");
    expect(amber).toContain(`Native ${usage.colors["amber-600"].native}`);
    expect(screen.getByText("sky-300").closest("li")?.textContent).toContain("Shared 1");
  });

  it("lists the colors outside the palette", () => {
    render(<OtherColors />);
    for (const { hex, usedFor } of usage.otherColors) expect(row(hex).getByText(usedFor)).toBeTruthy();
  });
});
