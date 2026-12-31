import { RuleTable } from "../../components/RuleTable/RuleTable";
import { usage } from "../usage/usage";

export function Differences() {
  return (
    <RuleTable
      label="Differences to review"
      headings={["Topic", "Today", "Question"]}
      rows={usage.differences.map(({ topic, today, question }) => ({
        key: topic,
        cells: [<strong className="font-semibold">{topic}</strong>, today, question],
      }))}
    />
  );
}
