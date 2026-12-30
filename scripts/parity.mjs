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

export function usesSharedProps(name, source) {
  const imports = source.matchAll(/import\s+(?:type\s+)?\{([^}]*)\}\s+from\s+["']([^"']+)["']/g);
  return [...imports].some(
    ([, names, from]) => from === `./${name}.types` && new RegExp(`\\b${name}Props\\b`).test(names),
  );
}

// Lines like "Parity exception (Button): hover style only exists on web".
// Comments are ignored, so the example in the PR template never counts.
export function parseExceptions(body) {
  const exceptions = new Map();
  for (const line of body.replace(/<!--[\s\S]*?-->/g, "").split("\n")) {
    const match = line.match(/^[\s\-*]*parity exception \((\w+)\):\s*(\S.*)$/i);
    if (match) exceptions.set(match[1], match[2].trim());
  }
  return exceptions;
}

export function oneSidedChanges(changedFiles) {
  const sides = new Map();
  for (const path of changedFiles) {
    if (!path.startsWith(`${COMPONENTS}/`)) continue;
    const [name, file] = path.slice(COMPONENTS.length + 1).split("/");
    const side =
      file === `${name}.native.tsx` ? "native" : file === `${name}.tsx` || file === `${name}.css` ? "web" : null;
    if (!side) continue;
    if (!sides.has(name)) sides.set(name, new Set());
    sides.get(name).add(side);
  }
  return [...sides]
    .filter(([, changed]) => changed.size === 1)
    .map(([name, changed]) => ({ name, changed: [...changed][0], missing: changed.has("web") ? "native" : "web" }));
}
