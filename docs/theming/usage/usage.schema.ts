import { z } from "zod";
import { appSchema, hexSchema as hex } from "../../../packages/theme/src/theme.schema";

const count = z.number().int().nonnegative();
const counts = z.record(z.string(), z.strictObject({ web: count, native: count }));

const sample = z.strictObject({
  name: z.string(),
  app: appSchema,
  uses: z.number().int().positive(),
  className: z.string(),
  labelClassName: z.string().optional(),
});

export const usageSchema = z.strictObject({
  recordedOn: z.iso.date(),
  source: z.string(),
  colors: z.record(z.string(), z.strictObject({ web: count, native: count, shared: count })),
  otherColors: z.array(z.strictObject({ hex, usedFor: z.string(), web: count, native: count })).min(1),
  fontSizes: counts,
  fontWeights: counts,
  radii: counts,
  spacing: counts,
  shadows: counts,
  mainButtons: z.array(sample).min(1),
  buttons: z.array(sample).min(1),
  fields: z.array(sample).min(1),
  cards: z.array(sample).min(1),
  textPairs: z.array(z.strictObject({ name: z.string(), text: z.string(), background: z.string(), usedFor: z.string() })).min(1),
  differences: z.array(z.strictObject({ topic: z.string(), today: z.string(), question: z.string() })).min(1),
});
