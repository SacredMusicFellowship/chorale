import { z } from "zod";
import { appSchema } from "../../../packages/theme/src/theme.schema";

const counts = z.record(z.string(), z.object({ web: z.number().int(), native: z.number().int() }));

const sample = z.object({
  name: z.string(),
  app: appSchema,
  uses: z.number().int().positive(),
  className: z.string(),
  labelClassName: z.string().optional(),
});

export const usageSchema = z.object({
  recordedOn: z.iso.date(),
  source: z.string(),
  colors: counts,
  fontSizes: counts,
  fontWeights: counts,
  radii: counts,
  spacing: counts,
  shadows: counts,
  mainButtonSizes: z.array(sample),
  buttons: z.array(sample),
  fields: z.array(sample),
  cards: z.array(sample),
  textPairs: z.array(z.object({ name: z.string(), text: z.string(), background: z.string(), usedFor: z.string() })),
  differences: z.array(z.object({ topic: z.string(), today: z.string(), question: z.string() })),
});
