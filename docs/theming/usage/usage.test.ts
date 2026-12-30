import { describe, expect, it } from "vitest";
import { colorHex, theme } from "../../../packages/theme/src";
import { usage } from "./usage";

describe("usage", () => {
  it.each(["fontSizes", "fontWeights", "radii", "spacing", "shadows"] as const)("counts exactly the %s in the theme", (key) => {
    expect(Object.keys(usage[key]).sort()).toEqual(theme[key].map(({ name }) => name).sort());
  });

  it("counts every color in the theme except white", () => {
    const names = theme.colors.map(({ name }) => name).filter((name) => name !== "white");
    expect(Object.keys(usage.colors).sort()).toEqual(names.sort());
  });

  it("only pairs colors that are in the theme", () => {
    for (const { text, background } of usage.textPairs) {
      expect(() => [colorHex(text), colorHex(background)]).not.toThrow();
    }
  });
});
