/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0f172a',
        foreground: '#f8fafc',
        primary: '#1e293b',
        secondary: '#334155',
        accent: '#3b82f6',
        success: '#22c55e',
        danger: '#ef4444',
      },
    },
  },
  plugins: [],
};
