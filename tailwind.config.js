/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'nivanta-blue': '#2563eb',
        'nivanta-purple': '#7c3aed',
      },
      fontFamily: {
        'nivanta': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
