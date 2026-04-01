/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        orange: {
          DEFAULT: '#E8621A',
          light: '#F07A38',
          dark: '#C95416',
        },
        charcoal: {
          DEFAULT: '#3D3D3D',
          light: '#666666',
          dark: '#2A2A2A',
        },
        cream: '#F5F5F5',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 24px -8px rgba(61,61,61,0.10)',
        'card-hover': '0 12px 40px -10px rgba(61,61,61,0.18)',
        orange: '0 8px 24px -6px rgba(232,98,26,0.35)',
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
