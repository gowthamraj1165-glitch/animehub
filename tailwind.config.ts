import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#0A0A0B",
        panel: "#131315",
        line: "#222226",
        mist: "#ECEAE5",
        dim: "#8A8A93",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      keyframes: {
        rise: { from: { opacity: "0", transform: "translateY(14px)" }, to: { opacity: "1", transform: "none" } },
        fade: { from: { opacity: "0" }, to: { opacity: "1" } },
        pop: { from: { opacity: "0", transform: "scale(.975)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: {
        rise: "rise 900ms cubic-bezier(.2,.7,.2,1) both",
        fade: "fade 250ms ease-out both",
        pop: "pop 420ms cubic-bezier(.2,.7,.2,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
