import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "var(--kd-canvas)",
        band: "var(--kd-band)",
        surface: {
          DEFAULT: "var(--kd-surface)",
          2: "var(--kd-surface-2)",
          recessed: "var(--kd-surface-recessed)",
        },
        ink: {
          DEFAULT: "var(--kd-ink)",
          secondary: "var(--kd-ink-secondary)",
          muted: "var(--kd-ink-muted)",
        },
        porcelain: {
          DEFAULT: "#FFFFFF",
          subtle: "#F5F5F7",
          muted: "#E5E5EA",
          border: "#E2E8F0",
          shelf: "#BAC3D0",
        },
        accent: {
          DEFAULT: "var(--kd-accent)",
          hover: "#0062CC",
          light: "var(--kd-accent-soft)",
          text: "var(--kd-accent-text)",
          glow: "rgba(10, 132, 255, 0.18)",
        },
        shark: {
          DEFAULT: "#1D1D1F",
          muted: "#8E8E93",
          faint: "#AEAEB2",
        },
        line: {
          DEFAULT: "var(--kd-border)",
          card: "var(--kd-border-card)",
        },
        emerald: {
          DEFAULT: "#30D158",
          light: "#ECFDF5",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
      boxShadow: {
        "satin-rim": "inset 0 0 0 1px rgba(255, 255, 255, 0.14)",
        "satin-card": "inset 0 1px 0 rgba(255, 255, 255, 0.08)",
        "modal": "0 28px 60px -15px rgba(0, 0, 0, 0.65)",
      },
      borderRadius: {
        "pill": "9999px",
        "card": "24px",
      },
    },
  },
  plugins: [],
};

export default config;
