import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { RuleTable } from "./RuleTable";
import { ruleTableSchema } from "./RuleTable.schema";

const props = {
  label: "Corners",
  headings: ["Name", "Size"],
  rows: [
    { key: "lg", cells: ["lg", "8px"] },
    { key: "xl", cells: ["xl", 12] },
  ],
};

describe("RuleTable", () => {
  it("shows a row for each rule, under its headings", () => {
    render(<RuleTable {...props} />);
    expect(screen.getAllByRole("columnheader").map((cell) => cell.textContent)).toEqual(["Name", "Size"]);
    expect(screen.getAllByRole("row")).toHaveLength(3);
    expect(within(screen.getByText("lg").closest("tr") as HTMLElement).getByText("8px")).toBeTruthy();
  });

  it("can be scrolled with the keyboard", () => {
    render(<RuleTable {...props} />);
    expect(screen.getByRole("region", { name: "Corners" }).tabIndex).toBe(0);
  });

  it("describes its props", () => {
    expect(ruleTableSchema.safeParse(props).success).toBe(true);
    expect(ruleTableSchema.safeParse({ ...props, label: "" }).success).toBe(false);
  });
});
