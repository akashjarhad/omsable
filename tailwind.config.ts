import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFBF7',
          100: '#FAF6ED',
          200: '#F8F2E4', // primary warm cream
          300: '#EFE5CE',
          400: '#E4D5B5',
          500: '#D5BF94',
        },
        farmGreen: {
          50: '#F3F6F4',
          100: '#E3EBE5',
          200: '#C7D8CB',
          600: '#3D654A',
          700: '#31513B', // primary deep natural green
          800: '#26402E',
          900: '#1D3023',
          950: '#122016',
        },
        gheeGold: {
          50: '#FDF9F0',
          100: '#FBF2DD',
          200: '#F5E3B7',
          300: '#ECD08B',
          400: '#E2BA5F',
          500: '#D79B42', // primary ghee gold
          600: '#C07F28',
          700: '#9C621E',
          800: '#7E4E1C',
        },
        earthBrown: {
          50: '#FAF5F2',
          100: '#F3E9E3',
          200: '#E6D2C4',
          500: '#A46642',
          600: '#8B5130', // primary earth brown
          700: '#734125',
          800: '#5E341E',
          900: '#482717',
        },
      },
      fontFamily: {
        devanagari: ['"Tiro Devanagari Marathi"', 'serif'],
        mukta: ['Mukta', 'sans-serif'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(49, 81, 59, 0.08), 0 2px 6px -1px rgba(139, 81, 48, 0.04)',
        'elevated': '0 10px 30px -4px rgba(49, 81, 59, 0.12), 0 4px 12px -2px rgba(215, 155, 66, 0.08)',
        'glow-gold': '0 0 25px rgba(215, 155, 66, 0.35)',
      },
      backgroundImage: {
        'traditional-pattern': "radial-gradient(#D79B42 0.75px, transparent 0.75px), radial-gradient(#31513B 0.75px, #F8F2E4 0.75px)",
      },
    },
  },
  plugins: [],
};
export default config;

