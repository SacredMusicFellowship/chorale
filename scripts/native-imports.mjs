// Phones pick Icon.native.tsx for "../Icon/Icon", but Vite doesn't. Without this plugin a native
// component would be shown and tested with the web version of the parts inside it.
const NATIVE_FILE = /\.native(\.test)?\.[jt]sx?$/;

/** @returns {import("vite").Plugin} */
export function nativeImports() {
  return {
    name: "chorale-native-imports",
    enforce: "pre",
    async resolveId(source, importer, options) {
      if (!importer || !source.startsWith(".") || !NATIVE_FILE.test(importer.split("?")[0])) return null;
      if (/\.native(\.[jt]sx?)?$/.test(source)) return null;
      const path = source.replace(/\.[jt]sx?$/, "");
      return this.resolve(`${path}.native`, importer, { ...options, skipSelf: true });
    },
  };
}
