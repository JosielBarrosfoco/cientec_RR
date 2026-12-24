/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/react-app/**/*.{js,ts,jsx,tsx}",
  ],
  // Hover só em aparelhos com mouse: no toque ele "gruda" depois do tap.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#005A9C',
          dark: '#004B82',
          light: '#4DB3FF',
        },
        accent: {
          DEFAULT: '#007ACC',
          bright: '#0091EA',
        },
        complement: {
          DEFAULT: '#FFC744',
          light: '#FFE8B3',
        },
        // Neutros derivados do azul institucional
        ink: '#0C2B40',
        slate: '#3D586A',
        mist: '#EEF5FA',
        line: '#C7D7E3',
        field: '#6F8899',
        sky: '#D5E8F7',
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
        display: ['Poppins', '"Inter Variable"', 'sans-serif'],
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
    },
  },
  plugins: [],
};
