/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          primary: 'hsl(245, 58%, 51%)',
          'primary-focus': 'hsl(245, 58%, 45%)',
          surface: 'var(--color-surface)',
          border: 'var(--color-border)',
        },
        fontFamily: {
          sans: ['Inter', 'sans-serif'],
        }
      },
    },
    plugins: [],
  }
