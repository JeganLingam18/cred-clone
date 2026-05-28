/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Clash Display'", "sans-serif"],
        body: ["'General Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        cred: {
          bg: "#0a0a0a",
          surface: "#111111",
          card: "#161616",
          border: "#222222",
          gold: "#d4af37",
          "gold-light": "#f0c94a",
          "gold-muted": "#8a7228",
          red: "#e63946",
          green: "#06d6a0",
          blue: "#4361ee",
          text: "#f0ece4",
          muted: "#6b6b6b",
          subtle: "#2a2a2a",
        },
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #d4af37 0%, #f0c94a 50%, #b8960c 100%)",
        "dark-gradient": "linear-gradient(180deg, #0a0a0a 0%, #111111 100%)",
        "glow-gold": "radial-gradient(ellipse at center, rgba(212,175,55,0.15) 0%, transparent 70%)",
        "glow-red": "radial-gradient(ellipse at center, rgba(230,57,70,0.12) 0%, transparent 70%)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite reverse",
        "spin-slow": "spin 20s linear infinite",
        "pulse-gold": "pulseGold 3s ease-in-out infinite",
        "slide-up": "slideUp 0.6s ease-out forwards",
        "glow-pulse": "glowPulse 2s ease-in-out infinite",
        "marquee": "marquee 25s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        pulseGold: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(212,175,55,0.3)" },
          "50%": { boxShadow: "0 0 60px rgba(212,175,55,0.6)" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(40px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      boxShadow: {
        "neo": "4px 4px 0px #d4af37",
        "neo-lg": "8px 8px 0px #d4af37",
        "neo-red": "4px 4px 0px #e63946",
        "gold-glow": "0 0 40px rgba(212,175,55,0.25)",
        "card-hover": "0 20px 60px rgba(0,0,0,0.5), 0 0 30px rgba(212,175,55,0.1)",
        "glass": "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
      },
    },
  },
  plugins: [],
}
