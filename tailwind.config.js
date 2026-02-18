/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        'primary-green': '#00F5A0',
        'primary-blue': '#00D9F5',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(circle at 50% 50%, var(--tw-gradient-stops))',
      },
      boxShadow: {
        'soft-lg': '0 20px 50px rgba(0, 245, 160, 0.1)',
        'soft-xl': '0 25px 60px rgba(0, 245, 160, 0.12)',
        'glow': '0 0 30px rgba(0, 245, 160, 0.15)',
      },
    },
  },
  plugins: [],
};
