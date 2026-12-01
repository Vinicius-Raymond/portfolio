import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  corePlugins: { preflight: false },
  theme: { extend: { colors: { off: "#F1F0EA", ivory: "#E7E5DC", char: "#191A1C", graph: "#292B30", muted: "#929394", blue: "#315DDB", yel: "#E8C547", brand: "#DE4539" } } },
  plugins: [],
};
export default config;
