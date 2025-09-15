/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210 50% 98%)',
        text: 'hsl(210 40% 20%)',
        accent: 'hsl(170 81% 50%)',
        primary: 'hsl(220 81% 50%)',
        surface: 'hsl(0 0% 100%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 40%, 10%, 0.08)',
        'modal': '0 12px 32px hsla(210, 40%, 10%, 0.12)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '28px',
      },
    },
  },
  plugins: [],
}