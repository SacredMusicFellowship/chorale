import { colorHex, contrast, formatContrast, MINIMUM_CONTRAST, theme } from "../../../packages/theme/src";
import { RuleTable } from "../../components/RuleTable/RuleTable";
import { countOf, usage } from "../usage/usage";

const APP_NAMES = { web: "Web", native: "Native" };

function Swatch({ hex }: { hex: string }) {
  return (
    <span
      className="inline-block h-9 w-14 rounded-lg border border-black/10 align-middle"
      style={{ backgroundColor: hex }}
      aria-hidden="true"
    />
  );
}

export function ColorRoles() {
  const groups = [...new Set(theme.roles.map(({ group }) => group))];
  return groups.map((group) => (
    <section key={group} className="mb-8">
      <h3 className="mb-1 text-base font-semibold text-zinc-900">{group}</h3>
      <RuleTable
        label={`${group} colors`}
        headings={["Color", "Role", "Tailwind name", "Value", "Used for", "Apps"]}
        rows={theme.roles
          .filter((role) => role.group === group)
          .map((role) => ({
            key: role.name,
            cells: [
              <Swatch hex={colorHex(role.color)} />,
              role.name,
              role.color,
              colorHex(role.color),
              role.usedFor,
              role.apps.map((app) => APP_NAMES[app]).join(", "),
            ],
          }))}
      />
    </section>
  ));
}

export function Readability() {
  return (
    <RuleTable
      label="How readable text is"
      headings={["Sample", "Contrast", "Guideline", "Colors", "Used for"]}
      rows={usage.textPairs.map((pair) => {
        const text = colorHex(pair.text);
        const background = colorHex(pair.background);
        const ratio = contrast(text, background);
        return {
          key: pair.name,
          cells: [
            <span
              data-a11y-sample
              className="inline-block whitespace-nowrap rounded-full border border-zinc-200 px-3 py-1.5 font-medium"
              style={{ color: text, backgroundColor: background }}
            >
              {pair.name}
            </span>,
            `${formatContrast(ratio)} to 1`,
            ratio >= MINIMUM_CONTRAST ? "Meets it" : <strong className="font-semibold text-red-700">Below it</strong>,
            `${pair.text} on ${pair.background}`,
            pair.usedFor,
          ],
        };
      })}
    />
  );
}

export function Palette() {
  const familyOf = (name: string) => (name.includes("-") ? name.split("-")[0] : "White and black");
  const families = [...new Set(theme.colors.map(({ name }) => familyOf(name)))];
  return families.map((family) => (
    <section key={family} className="mb-6">
      <h3 className="mb-2 text-base font-semibold text-zinc-900">{family[0].toUpperCase() + family.slice(1)}</h3>
      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(104px,1fr))] gap-3 p-0">
        {theme.colors
          .filter(({ name }) => familyOf(name) === family)
          .map(({ name, hex }) => (
            <li key={name} className="text-xs text-zinc-600">
              <span
                className="mb-1 block h-12 rounded-lg border border-black/10"
                style={{ backgroundColor: hex }}
                aria-hidden="true"
              />
              <strong className="block font-semibold text-zinc-900">{name}</strong>
              <span className="block">{hex}</span>
              <span className="block">Web {countOf("colors", name, "web")}</span>
              <span className="block">Native {countOf("colors", name, "native")}</span>
              {usage.colors[name]?.shared ? <span className="block">Shared {usage.colors[name].shared}</span> : null}
            </li>
          ))}
      </ul>
    </section>
  ));
}

export function OtherColors() {
  return (
    <RuleTable
      label="Colors outside the palette"
      headings={["Color", "Value", "Used for", "Web uses", "Native uses"]}
      rows={usage.otherColors.map(({ hex, usedFor, web, native }) => ({
        key: hex,
        cells: [<Swatch hex={hex} />, hex, usedFor, web, native],
      }))}
    />
  );
}
