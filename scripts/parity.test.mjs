import assert from "node:assert/strict";
import { test } from "node:test";
import { COMPONENTS, missingFiles, oneSidedChanges, parseExceptions, requiredFiles, usesSharedProps } from "./parity.mjs";

const at = (path) => `${COMPONENTS}/${path}`;

test("a complete component has nothing missing", () => {
  assert.deepEqual(missingFiles("Button", requiredFiles("Button")), []);
});

test("a component without a native version is reported", () => {
  const files = requiredFiles("Button").filter((file) => file !== "Button.native.tsx");
  assert.deepEqual(missingFiles("Button", files), ["Button.native.tsx"]);
});

test("both versions must import the shared props", () => {
  assert.equal(usesSharedProps("Button", 'import type { ButtonProps } from "./Button.types";'), true);
  assert.equal(usesSharedProps("Button", 'import { type ButtonProps } from "./Button.types";'), true);
  assert.equal(usesSharedProps("Button", "type ButtonProps = { label: string };"), false);
  assert.equal(usesSharedProps("Button", 'import type { ButtonProps } from "./OtherButton.types";'), false);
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

test("an exception needs a component and a reason", () => {
  assert.equal(parseExceptions("- Parity exception (Button): hover only exists on web").get("Button"), "hover only exists on web");
  assert.equal(parseExceptions("Parity exception (Button):").size, 0);
  assert.equal(parseExceptions("Parity exception (Button):\nSelect").size, 0);
  assert.equal(parseExceptions("<!-- Parity exception (Button): example -->").size, 0);
});
