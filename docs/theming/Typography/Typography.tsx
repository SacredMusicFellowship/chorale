import { theme } from "../../../packages/theme/src";
import { RuleTable } from "../RuleTable/RuleTable";
import { usage } from "../usage/usage";

export function Fonts() {
  return (
    <RuleTable
      headings={["App", "Font", "Used for"]}
      rows={theme.fonts.map(({ app, family, usedFor }) => ({
        key: app,
        cells: [app === "web" ? "Web" : "Native", family, usedFor],
      }))}
    />
  );
}

export function FontSizes() {
  return (
    <RuleTable
      headings={["Sample", "Name", "Size", "Web uses", "Native uses"]}
      rows={theme.fontSizes.map(({ name, px }) => ({
        key: name,
        cells: [
          <span className="whitespace-nowrap leading-tight" style={{ fontSize: px }}>
            Sing together
          </span>,
          name,
          `${px}px`,
          usage.fontSizes[name].web,
          usage.fontSizes[name].native,
        ],
      }))}
    />
  );
}

export function FontWeights() {
  return (
    <RuleTable
      headings={["Sample", "Name", "Weight", "Web uses", "Native uses"]}
      rows={theme.fontWeights.map(({ name, value }) => ({
        key: name,
        cells: [
          <span className="text-base" style={{ fontWeight: value }}>
            Sing together
          </span>,
          name,
          value,
          usage.fontWeights[name].web,
          usage.fontWeights[name].native,
        ],
      }))}
    />
  );
}
