import data from "./usage.data.json";
import { usageSchema } from "./usage.schema";

export const usage = usageSchema.parse(data);
