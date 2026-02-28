/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': '#fdf8f4',
        'bg-soft': '#f7eee7',
        'ink': '#3f342a',
        'muted-ink': '#7b6a5a',
        'accent-terracotta': '#d18b5b',
        'accent-terracotta-soft': '#f0c1a2',
        'accent-sage': '#9baaa1',
        'accent-sand': '#e4d3c1',
        'accent-clay': '#b77055',
      },
      fontFamily: {
        'display': ['Playfair Display', 'Times New Roman', 'serif'],
        'sans': ['Work Sans', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1.75rem',
      },
      boxShadow: {
        'soft': '0 18px 40px rgba(0, 0, 0, 0.06)',
      }
    },
  },
  plugins: [],
}