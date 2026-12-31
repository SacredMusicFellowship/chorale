import assert from "node:assert/strict";
import { test } from "node:test";
import {
  COMPONENTS,
  isExported,
  missingFiles,
  missingStories,
  oneSidedChanges,
  parseExceptions,
  requiredFiles,
  usesSharedProps,
} from "./parity.mjs";

const at = (path) => `${COMPONENTS}/${path}`;

test("a complete component has nothing missing", () => {
  assert.deepEqual(missingFiles("Button", requiredFiles("Button")), []);
});

test("a component without a native version is reported", () => {
  const files = requiredFiles("Button").filter((file) => file !== "Button.native.tsx");
  assert.deepEqual(missingFiles("Button", files), ["Button.native.tsx"]);
});

test("both versions must import the shared props and use them", () => {
  const use = "export const Button = (props: ButtonProps) => null;";
  assert.equal(usesSharedProps("Button", `import type { ButtonProps } from "./Button.types";\n${use}`), true);
  assert.equal(usesSharedProps("Button", `import { type ButtonProps } from "./Button.types";\n${use}`), true);
  assert.equal(usesSharedProps("Button", `import x, { type ButtonProps } from "./Button.types";\n${use}`), true);
  assert.equal(usesSharedProps("Button", 'import type { ButtonProps } from "./Button.types";'), false);
  assert.equal(usesSharedProps("Button", `// import type { ButtonProps } from "./Button.types";\n${use}`), false);
  assert.equal(usesSharedProps("Button", "type ButtonProps = { label: string };"), false);
  assert.equal(usesSharedProps("Button", `import type { ButtonProps } from "./OtherButton.types";\n${use}`), false);
});

test("a component needs a Web and a Native story", () => {
  assert.deepEqual(missingStories("export const Web = {};\nexport const Native: Story = {};"), []);
  assert.deepEqual(missingStories("export const Web = {};\n// export const Native = {};"), ["Native"]);
  assert.deepEqual(missingStories(""), ["Web", "Native"]);
});

test("a component must be exported from each index", () => {
  const plain = 'export { Button } from "./components/Button/Button";';
  assert.equal(isExported("Button", plain), true);
  assert.equal(isExported("Button", plain, { native: true }), true);
  assert.equal(isExported("Button", 'export * from "./components/Button/Button.native";', { native: true }), true);
  assert.equal(isExported("Button", 'export * from "./components/Button/Button.native";'), false);
  assert.equal(isExported("Button", `// ${plain}`), false);
  assert.equal(isExported("Button", "export {};"), false);
});

test("changing one side is reported, and names the side left behind", () => {
  assert.deepEqual(oneSidedChanges([at("Button/Button.tsx")]), [{ name: "Button", changed: "web", missing: "native" }]);
  assert.deepEqual(oneSidedChanges([at("Button/Button.native.tsx")]), [
    { name: "Button", changed: "native", missing: "web" },
  ]);
  assert.equal(oneSidedChanges([at("Button/Button.css")])[0].missing, "native");
});

test("changing both sides, or only tests and stories, is fine", () => {
  assert.deepEqual(oneSidedChanges([at("Button/Button.tsx"), at("Button/Button.native.tsx")]), []);
  assert.deepEqual(oneSidedChanges([at("Button/Button.test.tsx"), at("Button/Button.stories.tsx"), "README.md"]), []);
});

test("one component's native change doesn't cover another's web change", () => {
  const names = oneSidedChanges([at("Button/Button.tsx"), at("Select/Select.native.tsx")]).map(({ name }) => name);
  assert.deepEqual(names, ["Button", "Select"]);
});

test("parts of a component count as the side they belong to", () => {
  assert.equal(oneSidedChanges([at("Button/parts/Icon.tsx")])[0].missing, "native");
  assert.equal(oneSidedChanges([at("Button/parts/Icon.native.tsx")])[0].missing, "web");
  assert.equal(oneSidedChanges([at("Button/press.ts")], [at("Button/press.native.ts")])[0].missing, "native");
});

test("files both versions share don't count as one side", () => {
  const shared = ["Button.schema.ts", "Button.types.ts", "format.ts", "Button.native.test.tsx"];
  assert.deepEqual(oneSidedChanges(shared.map((file) => at(`Button/${file}`))), []);
});

test("an exception needs a component and a reason", () => {
  assert.equal(parseExceptions("- Parity exception (Button): hover only exists on web").get("button"), "hover only exists on web");
  for (const body of [
    "Parity exception (Button):",
    "Parity exception (Button):\nSelect",
    "Parity exception (Button): <reason>",
    "Parity exception (Button): n/a",
    "<!-- Parity exception (Button): example -->",
  ]) {
    assert.equal(parseExceptions(body).size, 0, body);
  }
});

test("an exception is found however it's written", () => {
  for (const line of [
    "Parity exception (Button): hover only",
    "`Parity exception (Button): hover only`",
    "**Parity exception (Button):** hover only",
    "**Parity exception (Button): hover only**",
    "- [x] parity exception (button): hover only",
    "> Parity exception (Button): hover only",
  ]) {
    assert.equal(parseExceptions(`## Web and native\r\n${line}\r\n\r\n## Screenshots`).get("button"), "hover only", line);
  }
});
