import data from "./theme.data.json";
import { themeSchema } from "./theme.schema";

export const theme = themeSchema.parse(data);

export function colorHex(name: string): string {
  const color = theme.colors.find((entry) => entry.name === name);
  if (!color) throw new Error(`Unknown color "${name}"`);
  return color.hex;
}
