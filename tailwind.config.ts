import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "#00f3ff", // Cyan neon
          foreground: "#000000",
        },
        secondary: {
          DEFAULT: "#00ff41", // Green neon
          foreground: "#000000",
        },
        navy: {
          900: "#020617",
          950: "#010409",
        },
      },
    },
  },
  plugins: [],
};
export default config;
