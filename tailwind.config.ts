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
        plaster: {
          DEFAULT: "#F5F2EC",
          deep: "#EAE4D9",
          light: "#FAF8F4",
        },
        charcoal: {
          DEFAULT: "#23211E",
          soft: "#33302B",
          muted: "#5B564E",
        },
        oak: {
          DEFAULT: "#7C5336",
          dark: "#613F27",
          soft: "#EFE5DB",
        },
        slatecraft: {
          DEFAULT: "#3E4A47",
          soft: "#E5EAE8",
        },
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-lora)", "Georgia", "serif"],
      },
      boxShadow: {
        subtle: "0 8px 30px -12px rgba(35, 33, 30, 0.08)",
        card: "0 4px 18px -6px rgba(35, 33, 30, 0.07)",
      },
    },
  },
  plugins: [],
};

export default config;
