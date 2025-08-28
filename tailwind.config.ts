import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: "class", // 👈 important for next-themes
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/app/**/*.{js,ts,jsx,tsx}", // optional if you later use App Router
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

export default config
