import type { ReactNode } from "react";
import { RuleTable } from "../RuleTable/RuleTable";
import type { Sample } from "../usage/usage.types";
import { usage } from "../usage/usage";

function SampleTable({ samples, render }: { samples: Sample[]; render: (sample: Sample) => ReactNode }) {
  return (
    <RuleTable
      headings={["Sample", "Version", "App", "Uses", "Tailwind classes"]}
      rows={samples.map((sample) => ({
        key: `${sample.app} ${sample.name}`,
        cells: [
          render(sample),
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

const button = ({ className, labelClassName }: Sample) => (
  <button type="button" className={`whitespace-nowrap ${className}`}>
    {labelClassName ? <span className={labelClassName}>Save</span> : "Save"}
  </button>
);

export const MainButtonSizes = () => <SampleTable samples={usage.mainButtonSizes} render={button} />;

export const OtherButtons = () => <SampleTable samples={usage.buttons} render={button} />;

export const Fields = () => (
  <SampleTable
    samples={usage.fields}
    render={({ app, name, className }) => (
      <input aria-label={`${app} field: ${name}`} placeholder="Song title" className={`w-44 ${className}`} />
    )}
  />
);

export const Cards = () => (
  <SampleTable
    samples={usage.cards}
    render={({ className }) => <div className={`my-1 w-44 text-sm ${className}`}>Song title</div>}
  />
);
