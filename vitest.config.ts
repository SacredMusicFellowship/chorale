import { defineConfig } from "vitest/config";
import { nativeImports } from "./scripts/native-imports.mjs";

export default defineConfig({
  plugins: [nativeImports()],
  resolve: { alias: { "react-native": "react-native-web" } },
  test: {
    environment: "jsdom",
    include: ["packages/**/*.test.{ts,tsx}", "docs/**/*.test.{ts,tsx}"],
    setupFiles: ["./vitest.setup.ts"],
  },
});
