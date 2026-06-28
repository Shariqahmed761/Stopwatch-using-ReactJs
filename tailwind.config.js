/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        mono: ["'SF Mono'", "'Fira Code'", "Consolas", "monospace"],
      },
      animation: {
        heartbeat: "heartbeat 1.8s ease-in-out infinite",
        "flip-in": "flipIn 0.12s ease-in-out",
      },
      keyframes: {
        heartbeat: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.4)" },
        },
        flipIn: {
          "0%": { transform: "rotateX(-15deg) scale(0.96)" },
          "100%": { transform: "rotateX(0deg) scale(1)" },
        },
      },
      backgroundImage: {
        "dark-radial":
          "radial-gradient(ellipse at 60% 0%, #1a1f35 0%, #0d0f1a 60%, #060810 100%)",
        "light-radial":
          "radial-gradient(ellipse at 60% 0%, #e8f0ff 0%, #f0f4ff 50%, #f8f9ff 100%)",
      },
    },
  },
  plugins: [],
};
