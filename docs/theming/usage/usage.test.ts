import { describe, expect, it } from "vitest";
import { colorHex, theme } from "../../../packages/theme/src";
import data from "./usage.data.json";
import { countOf, usage } from "./usage";
import { usageSchema } from "./usage.schema";

describe("usage", () => {
  it.each(["colors", "fontSizes", "fontWeights", "radii", "spacing", "shadows"] as const)("counts exactly the %s in the theme", (key) => {
    expect(Object.keys(usage[key]).sort()).toEqual(theme[key].map(({ name }) => name).sort());
  });

  it("only pairs colors that are in the theme", () => {
    for (const { text, background } of usage.textPairs) {
      expect(() => [colorHex(text), colorHex(background)]).not.toThrow();
    }
  });

  it("shows a dash for a value added since the count", () => {
    expect(countOf("fontSizes", "sm", "web")).toBe(usage.fontSizes.sm.web);
    expect(countOf("fontSizes", "huge", "web")).toBe("—");
  });

  it("rejects a misspelled field", () => {
    const [button] = data.mainButtons;
    expect(usageSchema.safeParse({ ...data, mainButtons: [{ ...button, labelClasName: "text-sm" }] }).success).toBe(false);
  });
});
