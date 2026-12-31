import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { usage } from "../usage/usage";
import { Cards, Fields, MainButtons, OtherButtons } from "./ButtonsAndFields";

describe("Buttons and fields", () => {
  it.each([
    ["main buttons", MainButtons, usage.mainButtons],
    ["other buttons", OtherButtons, usage.buttons],
    ["fields", Fields, usage.fields],
    ["cards", Cards, usage.cards],
  ])("draws all %s with their own classes", (_, Table, samples) => {
    render(<Table />);
    const drawn = screen.getAllByRole("row").slice(1).map((row) => row.querySelector("[data-a11y-sample]")?.firstElementChild?.className);
    expect(drawn).toHaveLength(samples.length);
    samples.forEach(({ className }, index) => expect(drawn[index]).toContain(className));
  });
});
