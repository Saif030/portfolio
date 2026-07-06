/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0B0D10",
        surface: "#14171C",
        surface2: "#1A1E24",
        border: "#262B33",
        text: "#E9EDF1",
        muted: "#8B93A0",
        accent: "#7C9CFF",
        accent2: "#5EEAD4",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      keyframes: {
        blink: { "0%,49%": { opacity: 1 }, "50%,100%": { opacity: 0 } },
        pulseDot: { "0%,100%": { opacity: 1 }, "50%": { opacity: 0.35 } },
        drift: { "0%": { transform: "translateY(0)" }, "100%": { transform: "translateY(-40px)" } },
      },
      animation: {
        blink: "blink 1s step-start infinite",
        pulseDot: "pulseDot 2s ease-in-out infinite",
        drift: "drift 20s linear infinite alternate",
      },
    },
  },
  plugins: [],
}
