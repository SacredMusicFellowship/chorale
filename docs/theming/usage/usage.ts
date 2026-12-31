import data from "./usage.data.json";
import { usageSchema } from "./usage.schema";

export const usage = usageSchema.parse(data);

type Counted = "colors" | "fontSizes" | "fontWeights" | "radii" | "spacing" | "shadows";

/** How often an app uses a theme value, or a dash for one added since the count. */
export function countOf(kind: Counted, name: string, app: "web" | "native"): number | string {
  return usage[kind][name]?.[app] ?? "—";
}
