// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enable dark mode based on the presence of a 'dark' class
  theme: {
    extend: {
      colors: {
        // Light mode colors
        gray: {
          50: '#F9FAFB',
          800: '#1F2937',
          900: '#111827',
        },
        blue: {
          400: '#60A5FA',
          500: '#3B82F6',
        },
        amber: {
          400: '#FBBF24',
        },
      },
    },
  },
  plugins: [],
}