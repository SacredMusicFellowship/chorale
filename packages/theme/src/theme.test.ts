import { describe, expect, it } from "vitest";
import { contrast } from "./contrast";
import data from "./theme.data.json";
import { colorHex } from "./theme";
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

  it("rejects a color that isn't a full hex value", () => {
    expect(themeSchema.safeParse({ ...data, colors: [{ name: "white", hex: "#fff" }] }).success).toBe(false);
  });

  it("finds a color by name, and throws when there isn't one", () => {
    expect(colorHex("amber-500")).toBe("#f59e0b");
    expect(() => colorHex("amber-550")).toThrow("amber-550");
  });
});

describe("contrast", () => {
  it("matches known values in either order", () => {
    expect(contrast("#000000", "#ffffff")).toBeCloseTo(21);
    expect(contrast("#ffffff", "#000000")).toBeCloseTo(21);
    expect(contrast("#ffffff", "#f59e0b")).toBeCloseTo(2.15, 2);
  });
});
