import nativewind from "nativewind/preset";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./packages/ui/src/**/*.{ts,tsx}", "./docs/**/*.mdx"],
  presets: [nativewind],
};
