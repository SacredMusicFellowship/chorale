import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { build } from "vite";
import { nativeImports } from "./native-imports.mjs";

async function bundle(entry) {
  const root = mkdtempSync(join(tmpdir(), "chorale-"));
  const files = {
    "Icon.tsx": 'export const Icon = "web icon";',
    "Icon.native.tsx": 'export const Icon = "native icon";',
    "size.ts": 'export const size = "shared size";',
    "Button.tsx": 'import { Icon } from "./Icon"; import { size } from "./size"; export default [Icon, size];',
    "Button.native.tsx": 'import { Icon } from "./Icon"; import { size } from "./size"; export default [Icon, size];',
  };
  for (const [name, source] of Object.entries(files)) writeFileSync(join(root, name), source);
  try {
    const result = await build({
      root,
      configFile: false,
      logLevel: "silent",
      plugins: [nativeImports()],
      build: { write: false, minify: false, lib: { entry: join(root, entry), formats: ["es"] } },
    });
    return result[0].output[0].code;
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

test("a native file gets the native version of its parts", async () => {
  const code = await bundle("Button.native.tsx");
  assert.match(code, /native icon/);
  assert.doesNotMatch(code, /web icon/);
  assert.match(code, /shared size/);
});

test("a web file gets the web version", async () => {
  const code = await bundle("Button.tsx");
  assert.match(code, /web icon/);
  assert.doesNotMatch(code, /native icon/);
});
