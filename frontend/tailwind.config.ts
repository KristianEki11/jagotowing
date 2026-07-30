import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Core brand colors
        "jago-black": "#111111",
        "jago-surface": "#131313",
        "jago-card": "#1A1A1A",
        "jago-border": "#252525",
        "jago-overlay": "#353534",
        "jago-red": "#D62828",
        "jago-red-hover": "#E63946",
        "jago-red-dark": "#690006",
        "jago-text": "#F5F5F5",
        "jago-text-secondary": "#A0A0A0",
        "jago-text-variant": "#e5bdb9",
        "jago-text-surface": "#e5e2e1",
        "jago-outline": "#ac8884",
        "jago-outline-variant": "#5c403d",
        "jago-whatsapp": "#25D366",
        // Material Design token mapping
        "primary-container": "#D62828",
        "on-primary-container": "#fff1ef",
        "on-surface": "#e5e2e1",
        "on-surface-variant": "#e5bdb9",
        "surface-container": "#201f1f",
        "surface-container-high": "#2a2a2a",
        "surface-container-highest": "#353534",
        "surface-container-low": "#1c1b1b",
        "surface-container-lowest": "#0e0e0e",
        "outline-variant": "#5c403d",
        "inverse-primary": "#bd1119",
      },
      fontFamily: {
        heading: ["var(--font-barlow)", "Barlow Condensed", "sans-serif"],
        body: ["var(--font-dm-sans)", "DM Sans", "sans-serif"],
      },
      fontSize: {
        "display-lg": ["64px", { lineHeight: "72px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-lg": ["40px", { lineHeight: "48px", letterSpacing: "0.01em", fontWeight: "700" }],
        "headline-lg-mobile": ["32px", { lineHeight: "38px", fontWeight: "700" }],
        "headline-md": ["24px", { lineHeight: "30px", letterSpacing: "0.02em", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "label-md": ["14px", { lineHeight: "20px", letterSpacing: "0.05em", fontWeight: "500" }],
        caption: ["12px", { lineHeight: "16px", fontWeight: "400" }],
      },
      spacing: {
        base: "8px",
        xs: "4px",
        sm: "12px",
        md: "24px",
        lg: "48px",
        xl: "80px",
        gutter: "24px",
        "container-max": "1280px",
      },
      maxWidth: {
        container: "1280px",
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
      },
      keyframes: {
        slideUpFade: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulse: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.05)" },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        bounceIn: {
          '0%': { opacity: '0', transform: 'scale(0.3)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.95)' },
          '100%': { transform: 'scale(1)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.8)', opacity: '0.5' },
          '80%, 100%': { transform: 'scale(1.5)', opacity: '0' },
        },
      },
      animation: {
        "slide-up-fade": "slideUpFade 0.6s ease-out forwards",
        "pulse-subtle": "pulse 2s ease-in-out infinite",
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'bounce-in': 'bounceIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards',
        'pulse-ring': 'pulse-ring 1.5s cubic-bezier(0.215, 0.61, 0.355, 1) infinite',
      },
    },
  },
  plugins: [],
};

export default config;
