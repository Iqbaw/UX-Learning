import type { Config } from "tailwindcss";

const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: v("canvas"),
        surface: v("surface"),
        ink: v("ink"),
        muted: v("muted"),
        accent: v("accent"),
        "accent-text": v("accent-text"),
        ok: v("ok"),
        bad: v("bad"),
        coal: "#15161A",
      },
      borderColor: { DEFAULT: "var(--line)", line: "var(--line)" },
      backgroundColor: { track: "var(--track)" },
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
      transitionTimingFunction: { out: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
};

export default config;
