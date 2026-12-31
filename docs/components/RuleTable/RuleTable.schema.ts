import type { ReactNode } from "react";
import { z } from "zod";

const cell = z.custom<ReactNode>((value) => typeof value !== "function" && typeof value !== "symbol");

export const ruleTableSchema = z.strictObject({
  label: z.string().min(1),
  headings: z.array(z.string()).min(1),
  rows: z.array(z.strictObject({ key: z.string(), cells: z.array(cell) })),
});
