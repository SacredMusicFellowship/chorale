export const COMPONENTS = "packages/ui/src/components";

export function requiredFiles(name) {
  return [
    `${name}.tsx`,
    `${name}.native.tsx`,
    `${name}.schema.ts`,
    `${name}.types.ts`,
    `${name}.stories.tsx`,
    `${name}.test.tsx`,
    `${name}.native.test.tsx`,
  ];
}

export function missingFiles(name, files) {
  return requiredFiles(name).filter((file) => !files.includes(file));
}

const stripComments = (source) => source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/.*$/gm, "$1");

export function usesSharedProps(name, source) {
  const code = stripComments(source);
  const imports = [...code.matchAll(/import\s[^;"']*?\{([^}]*)\}\s*from\s*["']([^"']+)["'];?/g)];
  const shared = imports.find(
    ([, names, from]) => from === `./${name}.types` && new RegExp(`\\b${name}Props\\b`).test(names),
  );
  return Boolean(shared) && new RegExp(`\\b${name}Props\\b`).test(code.replace(shared[0], ""));
}

export function missingStories(source) {
  const code = stripComments(source);
  return ["Web", "Native"].filter((story) => !new RegExp(`export\\s+const\\s+${story}\\b`).test(code));
}

// The native index may name the .native file or leave it to the app's bundler.
export function isExported(name, indexSource, { native = false } = {}) {
  const path = `\\./components/${name}/${name}${native ? "(?:\\.native)?" : ""}`;
  return new RegExp(`export\\s[^;]*?from\\s*["']${path}["']`).test(stripComments(indexSource));
}

// Lines like "Parity exception (Button): hover style only exists on web", with or without Markdown
// around them. Comments are ignored, so the example in the PR template never counts.
// Keys are lower case.
export function parseExceptions(body) {
  const exceptions = new Map();
  for (const line of body.replace(/<!--[\s\S]*?-->/g, "").split(/\r?\n/)) {
    const match = line.match(/^(?:[\s\-*_`>]|\[[ x]\])*parity exception \((\w+)\)[*_`]*:[\s*_`]*(.*?)[\s*_`]*$/i);
    const reason = match?.[2];
    if (reason && /[a-z]{3}/i.test(reason) && !/^<.*>$/.test(reason)) exceptions.set(match[1].toLowerCase(), reason);
  }
  return exceptions;
}

// Which version a file belongs to, or null when both use it (options, tests, stories, plain helpers).
function sideOf(path, allFiles) {
  if (/\.(test|stories|schema|types)\.\w+$/.test(path)) return null;
  if (/\.native\.\w+$/.test(path)) return "native";
  if (/\.(tsx|jsx|css)$/.test(path)) return "web";
  return allFiles.has(path.replace(/(\.\w+)$/, ".native$1")) ? "web" : null;
}

export function oneSidedChanges(changedFiles, repoFiles = []) {
  const allFiles = new Set([...repoFiles, ...changedFiles]);
  const sides = new Map();
  for (const path of changedFiles) {
    if (!path.startsWith(`${COMPONENTS}/`)) continue;
    const [name, ...rest] = path.slice(COMPONENTS.length + 1).split("/");
    const side = rest.length ? sideOf(path, allFiles) : null;
    if (!side) continue;
    if (!sides.has(name)) sides.set(name, new Set());
    sides.get(name).add(side);
  }
  return [...sides]
    .filter(([, changed]) => changed.size === 1)
    .map(([name, changed]) => ({ name, changed: [...changed][0], missing: changed.has("web") ? "native" : "web" }));
}
