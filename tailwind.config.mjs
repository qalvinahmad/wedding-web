import tailwindcssAnimate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './pages/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './app/**/*.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'lucy-rose': ['var(--font-lucy-rose)', 'serif'],
        'cormorant': ['var(--font-cormorant)', 'serif'],
        'poppins': ['var(--font-poppins)', 'sans-serif'],
      },
      colors: {
        primary: "#fffaff",
        secondary: "#fbf5f2",
        tertiary: "#a48e98",
      },
      keyframes: {
        "hero-particle": {
          "0%, 100%": { transform: "translateY(-20px) scale(0.8)", opacity: "0.6" },
          "50%": { transform: "translateY(-40px) scale(1.2)", opacity: "1" },
        },
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
      },
      animation: {
        "hero-particle": "hero-particle 3s ease-in-out infinite",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;
