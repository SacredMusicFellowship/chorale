import type { ReactNode } from "react";
import { RuleTable } from "../../components/RuleTable/RuleTable";
import type { Sample } from "../usage/usage.types";
import { usage } from "../usage/usage";

function SampleTable({ label, samples, render }: { label: string; samples: Sample[]; render: (sample: Sample) => ReactNode }) {
  return (
    <RuleTable
      label={label}
      headings={["Sample", "Version", "App", "Uses", "Tailwind classes"]}
      rows={samples.map((sample) => ({
        key: `${sample.app} ${sample.name}`,
        cells: [
          <div data-a11y-sample>{render(sample)}</div>,
          sample.name,
          sample.app === "web" ? "Web" : "Native",
          sample.uses,
          <code className="block max-w-md text-xs leading-relaxed text-zinc-600">
            {[sample.className, sample.labelClassName].filter(Boolean).join(" · label: ")}
          </code>,
        ],
      }))}
    />
  );
}

// Buttons with no side padding fill their container in the app.
const button = ({ className, labelClassName }: Sample) => (
  <button type="button" className={`whitespace-nowrap ${className} ${/\bpx?-/.test(className) ? "" : "w-44"}`}>
    {labelClassName ? <span className={labelClassName}>Save</span> : "Save"}
  </button>
);

export const MainButtons = () => <SampleTable label="Main buttons" samples={usage.mainButtons} render={button} />;

export const OtherButtons = () => <SampleTable label="Other buttons" samples={usage.buttons} render={button} />;

export const Fields = () => (
  <SampleTable
    label="Form fields"
    samples={usage.fields}
    render={({ app, name, className }) => (
      <input aria-label={`${app} field: ${name}`} placeholder="Song title" className={`w-44 ${className}`} />
    )}
  />
);

export const Cards = () => (
  <SampleTable
    label="Cards"
    samples={usage.cards}
    render={({ className }) => <div className={`my-1 w-44 text-sm ${className}`}>Song title</div>}
  />
);
