import type { z } from "zod";
import type { usageSchema } from "./usage.schema";

export type Usage = z.infer<typeof usageSchema>;
export type Sample = Usage["buttons"][number];
export type Counts = Usage["colors"];
