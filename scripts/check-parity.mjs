// Keeps the web and native version of every component in step (see CLAUDE.md).
// On a PR, CI passes BASE, HEAD and PR_BODY so one-sided changes are caught too.
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { COMPONENTS, missingFiles, oneSidedChanges, parseExceptions, usesSharedProps } from "./parity.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const dir = `${root}/${COMPONENTS}`;
const failures = [];

const names = existsSync(dir)
  ? readdirSync(dir, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name)
  : [];

for (const name of names) {
  const files = readdirSync(`${dir}/${name}`);
  for (const file of missingFiles(name, files)) failures.push(`${name}: ${file} is missing`);
  for (const file of [`${name}.tsx`, `${name}.native.tsx`].filter((f) => files.includes(f))) {
    if (!usesSharedProps(name, readFileSync(`${dir}/${name}/${file}`, "utf8"))) {
      failures.push(`${name}: ${file} must import ${name}Props from "./${name}.types"`);
    }
  }
}

const { BASE, HEAD, PR_BODY = "" } = process.env;
if (BASE && HEAD) {
  const diff = execFileSync("git", ["diff", "--name-only", "--no-renames", "-z", `${BASE}...${HEAD}`], {
    cwd: root,
    encoding: "utf8",
  });
  const exceptions = parseExceptions(PR_BODY);
  for (const { name, changed, missing } of oneSidedChanges(diff.split("\0").filter(Boolean))) {
    const reason = exceptions.get(name);
    if (reason) console.log(`${name}: only ${changed} changed. Reason given: ${reason}`);
    else {
      failures.push(
        `${name}: ${changed} changed but ${missing} didn't. Update both, or add "Parity exception (${name}): <reason>" to the PR description`,
      );
    }
  }
}

if (failures.length) {
  console.error(`Web and native are out of step:\n${failures.map((f) => `  - ${f}`).join("\n")}`);
  process.exit(1);
}
console.log(`Parity OK (${names.length} components).`);
