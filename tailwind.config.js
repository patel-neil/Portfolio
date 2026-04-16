/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        surface: "#0a0d0c",
        "surface-soft": "#101514",
        "surface-card": "#151b1a",
        primary: "#a1faff",
        "primary-bright": "#00f4fe",
        tertiary: "#bcff5f",
        secondary: "#e2e0fc",
        muted: "#a9b0ad",
        line: "#26302f",
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.5rem",
        full: "9999px",
      },
      fontFamily: {
        headline: ["Sora", "sans-serif"],
        body: ["Inter", "sans-serif"],
        label: ["Space Grotesk", "sans-serif"],
      },
    },
  },
  plugins: [],
};
