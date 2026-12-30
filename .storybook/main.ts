import type { StorybookConfig } from "@storybook/react-native-web-vite";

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
  core: { disableTelemetry: true },
};

export default config;
