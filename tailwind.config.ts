import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./**/*.{js,ts,jsx,tsx,mdx}"],

  theme: {
    extend: {
      colors: {
        app_white: "#fdfdfd",
      },
    },
  },
  plugins: [],
};
export default config;
