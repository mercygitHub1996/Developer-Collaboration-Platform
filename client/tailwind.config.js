// client/tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2563eb', // Blue for developer theme
        secondary: '#1f2937', // Dark gray for background
      },
    },
  },
  plugins: [],
};


