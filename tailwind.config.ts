import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#f4ead5",
        bone: "#ece4cf",
        ink: "#0a0a0a",
        chrome: "#c0c0c8",
        bubblegum: "#ff5fa2",
        sky2k: "#7cc8ff",
        acid: "#c4ff3d",
        violet2k: "#b27dff"
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"]
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "marquee-rev": "marquee-rev 32s linear infinite",
        spin12: "spin 12s linear infinite",
        spin30: "spin 30s linear infinite",
        float: "float 7s ease-in-out infinite",
        pulse2k: "pulse2k 2.4s ease-in-out infinite",
        twinkle: "twinkle 2.2s ease-in-out infinite",
        wobble: "wobble 6s ease-in-out infinite"
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" }
        },
        "marquee-rev": {
          from: { transform: "translateX(-50%)" },
          to: { transform: "translateX(0)" }
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" }
        },
        pulse2k: {
          "0%,100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.06)", opacity: "0.85" }
        },
        twinkle: {
          "0%,100%": { transform: "scale(1) rotate(0deg)", opacity: "1" },
          "50%": { transform: "scale(0.4) rotate(180deg)", opacity: "0.4" }
        },
        wobble: {
          "0%,100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" }
        }
      },
      backgroundImage: {
        "chrome-gradient":
          "linear-gradient(180deg,#ffffff 0%,#d8d8e2 22%,#9aa0b3 48%,#1c1d27 60%,#7d8398 78%,#e8e8f1 100%)",
        "holo-gradient":
          "linear-gradient(115deg,#ffd1ec 0%,#a5e5ff 25%,#c4ff8d 50%,#ffd57a 75%,#ff9ad6 100%)",
        "noise":
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.35 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")"
      }
    }
  },
  plugins: []
};

export default config;
