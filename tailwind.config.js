/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(30, 20%, 98%)',
        text: 'hsl(25, 15%, 18%)',
        accent: 'hsl(142, 52%, 48%)',
        border: 'hsl(30, 10%, 88%)',
        primary: 'hsl(25, 75%, 55%)',
        success: 'hsl(142, 52%, 48%)',
        surface: 'hsl(0, 0%, 100%)',
        warning: 'hsl(45, 92%, 55%)',
        textMuted: 'hsl(25, 8%, 52%)',
        surfaceAlt: 'hsl(30, 15%, 96%)',
        accentHover: 'hsl(142, 52%, 42%)',
        destructive: 'hsl(0, 72%, 58%)',
        primaryHover: 'hsl(25, 75%, 48%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 2px 8px hsla(25, 15%, 18%, 0.06), 0 8px 24px hsla(25, 15%, 18%, 0.10)',
        'dialog': '0 12px 48px hsla(25, 15%, 18%, 0.18)',
        'dropdown': '0 4px 16px hsla(25, 15%, 18%, 0.12)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
        '2xl': '48px',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22, 1, 0.36, 1)',
        'slide-in': 'slideIn 350ms cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}