import { theme } from "../../../packages/theme/src";
import { RuleTable } from "../RuleTable/RuleTable";
import { usage } from "../usage/usage";

export function Corners() {
  return (
    <RuleTable
      headings={["Sample", "Name", "Size", "Web uses", "Native uses"]}
      rows={theme.radii.map(({ name, px }) => ({
        key: name,
        cells: [
          <span
            className="block h-12 w-20 border border-amber-500 bg-amber-50"
            style={{ borderRadius: px }}
            aria-hidden="true"
          />,
          name,
          name === "full" ? "Pill" : `${px}px`,
          usage.radii[name].web,
          usage.radii[name].native,
        ],
      }))}
    />
  );
}

export function Shadows() {
  return (
    <RuleTable
      headings={["Sample", "Name", "Web uses", "Native uses"]}
      rows={theme.shadows.map(({ name, value }) => ({
        key: name,
        cells: [
          <span className="my-3 ml-2 block h-12 w-20 rounded-xl bg-white" style={{ boxShadow: value }} aria-hidden="true" />,
          name,
          usage.shadows[name].web,
          usage.shadows[name].native,
        ],
      }))}
    />
  );
}

export function Spacing() {
  return (
    <RuleTable
      headings={["Sample", "Name", "Size", "Web uses", "Native uses"]}
      rows={theme.spacing.map(({ name, px }) => ({
        key: name,
        cells: [
          <span className="block h-3 bg-amber-500" style={{ width: px }} aria-hidden="true" />,
          name,
          `${px}px`,
          usage.spacing[name].web,
          usage.spacing[name].native,
        ],
      }))}
    />
  );
}
