// Keeps the web and native version of every component in step (see CLAUDE.md).
// On a PR, CI passes BASE, HEAD and PR_BODY so one-sided changes are caught too.
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import {
  COMPONENTS,
  isExported,
  missingFiles,
  missingStories,
  oneSidedChanges,
  parseExceptions,
  usesSharedProps,
} from "./parity.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const dir = `${root}/${COMPONENTS}`;
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
const list = (output) => output.split("\0").filter(Boolean);
const failures = [];

const entries = existsSync(dir) ? readdirSync(dir, { withFileTypes: true }) : [];
const names = entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name);
for (const { name } of entries.filter((entry) => entry.isFile() && /\.(tsx?|jsx?|css)$/.test(entry.name))) {
  failures.push(`${name} must be inside a component's own folder`);
}

const webIndex = readFileSync(`${root}/packages/ui/src/index.ts`, "utf8");
const nativeIndex = readFileSync(`${root}/packages/ui/src/index.native.ts`, "utf8");

for (const name of names) {
  const files = readdirSync(`${dir}/${name}`);
  const read = (file) => readFileSync(`${dir}/${name}/${file}`, "utf8");
  for (const file of missingFiles(name, files)) failures.push(`${name}: ${file} is missing`);
  for (const file of [`${name}.tsx`, `${name}.native.tsx`].filter((f) => files.includes(f))) {
    if (!usesSharedProps(name, read(file))) {
      failures.push(`${name}: ${file} must import ${name}Props from "./${name}.types" and use it`);
    }
  }
  if (files.includes(`${name}.stories.tsx`)) {
    for (const story of missingStories(read(`${name}.stories.tsx`))) failures.push(`${name}: the ${story} story is missing`);
  }
  if (!isExported(name, webIndex)) failures.push(`${name}: not exported from packages/ui/src/index.ts`);
  if (!isExported(name, nativeIndex, { native: true })) {
    failures.push(`${name}: not exported from packages/ui/src/index.native.ts`);
  }
}

const { BASE, HEAD, PR_BODY = "" } = process.env;
if (BASE && HEAD) {
  const changedFiles = list(git("diff", "--name-only", "--no-renames", "-z", `${BASE}...${HEAD}`));
  const oneSided = oneSidedChanges(changedFiles, list(git("ls-files", "-z", COMPONENTS)));
  const exceptions = parseExceptions(PR_BODY);
  for (const { name, changed, missing } of oneSided) {
    const reason = exceptions.get(name.toLowerCase());
    if (reason) console.log(`${name}: only ${changed} changed. Reason given: ${reason}`);
    else {
      failures.push(
        `${name}: ${changed} changed but ${missing} didn't. Update both, or add a line to the PR description that says why: Parity exception (${name}): <reason>`,
      );
    }
  }
  const needed = new Set(oneSided.map(({ name }) => name.toLowerCase()));
  for (const name of exceptions.keys()) {
    if (!needed.has(name)) console.log(`The parity exception for "${name}" matches no one-sided change. Check the name.`);
  }
}

if (failures.length) {
  console.error(`Web and native are out of step:\n${failures.map((f) => `  - ${f}`).join("\n")}`);
  process.exit(1);
}
console.log(`Parity OK (${names.length} components).`);
