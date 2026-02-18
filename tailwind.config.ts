import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#E8751A",
          "orange-dark": "#C55E0E",
          "orange-light": "#F5A623",
          blue: "#1B5E8C",
          "blue-dark": "#134568",
          "blue-light": "#2980B9",
          sand: "#F5F0E8",
          cream: "#FFFDF7",
        },
      },
      fontFamily: {
        heading: ["var(--font-poppins)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
}
export default config
