import type { StorybookConfig } from "@storybook/react-native-web-vite";
import { nativeImports } from "../scripts/native-imports.mjs";

const config: StorybookConfig = {
  stories: ["../docs/**/*.mdx", "../packages/ui/src/**/*.stories.tsx"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  framework: {
    name: "@storybook/react-native-web-vite",
    options: { pluginReactOptions: { jsxImportSource: "nativewind" } },
  },
  storySorts: [
    {
      order: ["Introduction", "Theming", ["Overview", "Colors", "Typography", "Shape and spacing", "Buttons and fields"]],
    },
  ],
  viteFinal: (config) => ({ ...config, plugins: [nativeImports(), ...(config.plugins ?? [])] }),
  core: { disableTelemetry: true },
};

export default config;
