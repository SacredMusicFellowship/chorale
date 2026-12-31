import { describe, expect, it } from "vitest";
import tailwindColors from "tailwindcss/colors";
import defaultTheme from "tailwindcss/defaultTheme";
import { contrast, formatContrast } from "./contrast";
import data from "./theme.data.json";
import { colorHex, theme } from "./theme";
import { themeSchema } from "./theme.schema";

describe("theme", () => {
  it("accepts the current theme", () => {
    expect(themeSchema.safeParse(data).success).toBe(true);
  });

  it("rejects a role that uses a color that isn't listed", () => {
    const [role] = data.roles;
    const result = themeSchema.safeParse({ ...data, roles: [{ ...role, color: "amber-550" }] });
    expect(result.error?.issues[0].message).toContain("amber-550");
  });

  it("rejects a name that is listed twice", () => {
    const result = themeSchema.safeParse({ ...data, radii: [...data.radii, data.radii[0]] });
    expect(result.error?.issues[0].message).toContain("listed twice");
  });

  it("rejects the same font twice in one app, but allows several fonts", () => {
    const [font] = data.fonts;
    const result = themeSchema.safeParse({ ...data, fonts: [...data.fonts, font] });
    expect(result.error?.issues[0].path).toEqual(["fonts"]);
  });

  it("rejects a color that isn't a full hex value", () => {
    const [first, ...rest] = data.colors;
    const result = themeSchema.safeParse({ ...data, colors: [{ ...first, hex: "#fff" }, ...rest] });
    expect(result.error?.issues.map(({ path }) => path)).toEqual([["colors", 0, "hex"]]);
  });

  it("rejects an empty list and an unknown field", () => {
    expect(themeSchema.safeParse({ ...data, fonts: [] }).success).toBe(false);
    expect(themeSchema.safeParse({ ...data, colours: [] }).success).toBe(false);
  });

  it("finds a color by name, and throws when there isn't one", () => {
    expect(colorHex("amber-500")).toBe("#f59e0b");
    expect(() => colorHex("amber-550")).toThrow("amber-550");
  });
});

// The theme records what SingJam uses today, which is Tailwind's defaults. When the team agrees to
// change a value, add its name here, so any other change is still caught.
const AGREED_CHANGES: string[] = [];

describe("today's values", () => {
  const unchanged = <T extends { name: string }>(values: T[]) => values.filter(({ name }) => !AGREED_CHANGES.includes(name));
  const px = (value: string) => (value.endsWith("rem") ? parseFloat(value) * 16 : parseFloat(value));
  const key = (name: string) => (name === "default" ? "DEFAULT" : name);

  it("matches Tailwind's colors", () => {
    for (const { name, hex } of unchanged(theme.colors)) {
      const [family, shade] = name.split("-");
      const expected = { white: "#ffffff", black: "#000000" }[name] ?? (tailwindColors as never)[family][shade];
      expect(hex, name).toBe(expected);
    }
  });

  it("matches Tailwind's sizes, weights, corners, spacing and shadows", () => {
    const { fontSize, fontWeight, borderRadius, spacing, boxShadow } = defaultTheme as unknown as {
      fontSize: Record<string, [string]>;
    } & Record<string, Record<string, string>>;
    for (const { name, px: size } of unchanged(theme.fontSizes)) {
      expect(size, name).toBeCloseTo(name.endsWith("em") || name.endsWith("px") ? px(name) : px(fontSize[name][0]));
    }
    for (const { name, value } of unchanged(theme.fontWeights)) expect(String(value), name).toBe(fontWeight[name]);
    for (const { name, px: size } of unchanged(theme.radii)) expect(size, name).toBe(px(borderRadius[key(name)]));
    for (const { name, px: size } of unchanged(theme.spacing)) expect(size, name).toBe(px(spacing[name]));
    for (const { name, value } of unchanged(theme.shadows)) expect(value, name).toBe(boxShadow[key(name)]);
  });
});

describe("contrast", () => {
  it("matches known values in either order", () => {
    expect(contrast("#000000", "#ffffff")).toBeCloseTo(21);
    expect(contrast("#ffffff", "#000000")).toBeCloseTo(21);
    expect(contrast("#ffffff", "#f59e0b")).toBeCloseTo(2.15, 2);
  });

  it("never rounds a value up to the guideline", () => {
    expect(formatContrast(2.149)).toBe("2.15");
    expect(formatContrast(4.497)).toBe("4.49");
    expect(formatContrast(4.5)).toBe("4.50");
  });
});
