import { theme } from "../../../packages/theme/src";
import { RuleTable } from "../../components/RuleTable/RuleTable";
import { countOf } from "../usage/usage";

export function Corners() {
  return (
    <RuleTable
      label="Corners"
      headings={["Sample", "Name", "Size", "Web uses", "Native uses"]}
      rows={theme.radii.map(({ name, px }) => ({
        key: name,
        cells: [
          <span
            className="block h-20 w-28 border border-amber-500 bg-amber-50"
            style={{ borderRadius: px }}
            aria-hidden="true"
          />,
          name,
          name === "full" ? "Pill" : `${px}px`,
          countOf("radii", name, "web"),
          countOf("radii", name, "native"),
        ],
      }))}
    />
  );
}

export function Shadows() {
  return (
    <RuleTable
      label="Shadows"
      headings={["Sample", "Name", "Web uses", "Native uses"]}
      rows={theme.shadows.map(({ name, value }) => ({
        key: name,
        cells: [
          <span className="inline-block rounded-lg bg-zinc-100 p-5" aria-hidden="true">
            <span className="block h-12 w-20 rounded-xl bg-white" style={{ boxShadow: value }} />
          </span>,
          name,
          countOf("shadows", name, "web"),
          countOf("shadows", name, "native"),
        ],
      }))}
    />
  );
}

export function Spacing() {
  return (
    <RuleTable
      label="Spacing"
      headings={["Sample", "Name", "Size", "Web uses", "Native uses"]}
      rows={theme.spacing.map(({ name, px }) => ({
        key: name,
        cells: [
          <span className="block h-3 bg-amber-500" style={{ width: px }} aria-hidden="true" />,
          name,
          `${px}px`,
          countOf("spacing", name, "web"),
          countOf("spacing", name, "native"),
        ],
      }))}
    />
  );
}
