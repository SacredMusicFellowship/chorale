import type { z } from "zod";
import type { appSchema, themeSchema } from "./theme.schema";

export type App = z.infer<typeof appSchema>;
export type Theme = z.infer<typeof themeSchema>;
