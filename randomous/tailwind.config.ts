import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: "#000000",
        foreground: "#ffffff",
        surface: {
          100: "#121212",
          200: "#1c1c1c",
          300: "#262626",
        },
      },
      boxShadow: {
        'premium': '0 0 0 1px rgba(255,255,255,0.05), 0 8px 16px -4px rgba(0,0,0,0.5)',
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
export default config;
