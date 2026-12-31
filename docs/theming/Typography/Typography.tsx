import { theme } from "../../../packages/theme/src";
import { RuleTable } from "../../components/RuleTable/RuleTable";
import { countOf } from "../usage/usage";

export function Fonts() {
  return (
    <RuleTable
      label="Fonts"
      headings={["App", "Font", "Used for"]}
      rows={theme.fonts.map(({ app, family, usedFor }) => ({
        key: `${app} ${family}`,
        cells: [app === "web" ? "Web" : "Native", family, usedFor],
      }))}
    />
  );
}

export function FontSizes() {
  return (
    <RuleTable
      label="Text sizes"
      headings={["Sample", "Name", "Size", "Web uses", "Native uses"]}
      rows={theme.fontSizes.map(({ name, px }) => ({
        key: name,
        cells: [
          <span className="whitespace-nowrap leading-tight" style={{ fontSize: px }}>
            Sing together
          </span>,
          name,
          `${px}px`,
          countOf("fontSizes", name, "web"),
          countOf("fontSizes", name, "native"),
        ],
      }))}
    />
  );
}

export function FontWeights() {
  return (
    <RuleTable
      label="Text weights"
      headings={["Sample", "Name", "Weight", "Web uses", "Native uses"]}
      rows={theme.fontWeights.map(({ name, value }) => ({
        key: name,
        cells: [
          <span className="text-base" style={{ fontWeight: value }}>
            Sing together
          </span>,
          name,
          value,
          countOf("fontWeights", name, "web"),
          countOf("fontWeights", name, "native"),
        ],
      }))}
    />
  );
}
