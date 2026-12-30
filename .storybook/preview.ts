import type { Preview } from "@storybook/react-native-web-vite";
import "./preview.css";

const preview: Preview = {
  tags: ["autodocs"],
  parameters: { a11y: { test: "error" } },
};

export default preview;
