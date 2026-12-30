import { RuleTable } from "../RuleTable/RuleTable";
import { usage } from "../usage/usage";

export function Differences() {
  return (
    <RuleTable
      headings={["Topic", "Today", "Question"]}
      rows={usage.differences.map(({ topic, today, question }) => ({
        key: topic,
        cells: [<strong className="font-semibold">{topic}</strong>, today, question],
      }))}
    />
  );
}
