import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { usage } from "../usage/usage";
import { Differences } from "./Overview";

it("lists every difference with its question", () => {
  render(<Differences />);
  for (const { topic, question } of usage.differences) {
    expect(screen.getByText(topic).closest("tr")?.textContent).toContain(question);
  }
});
