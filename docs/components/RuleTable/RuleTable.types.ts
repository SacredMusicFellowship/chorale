import type { z } from "zod";
import type { ruleTableSchema } from "./RuleTable.schema";

export type RuleTableProps = z.infer<typeof ruleTableSchema>;
