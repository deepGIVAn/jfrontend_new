export default {
  content: ["./app/**/{**,.client,.server}/**/*.{js,jsx,ts,tsx}", "./public/**/*.html"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1rem",
        lg: "4rem",
        xl: "5rem",
        "2xl": "2rem",
      },
      screens: {
        "2xl": "1920px",
      },
    },
    extend: {
      screens: {
        '2xl': '1920px',
      },
      fontFamily: {
        inter: ["Inter Variable", "Inter Fallback", "Inter", "system-ui", "sans-serif"],
      },
      colors: {
        dark: {
          100: "#0A0B11",
          200: "#0A0B11",
        },
        red: {
          200: "#F75E5E",
        },
        blue: {
          200: "#A6B2EB",
        },
      },
      keyframes: {
        "border-spin-clockwise": {
          "100%": { transform: "rotate(360deg)" },
        },
        "border-spin-anticlockwise": {
          "100%": { transform: "rotate(-360deg)" },
        },
        'sound-bar-1': {
          '0%, 100%': { height: '0.75rem' },
          '50%': { height: '1.25rem' }
        },
        'sound-bar-2': {
          '0%, 100%': { height: '1rem' },
          '50%': { height: '0.5rem' }
        },
        'sound-bar-3': {
          '0%, 100%': { height: '0.5rem' },
          '50%': { height: '1.5rem' }
        },
        'sound-bar-4': {
          '0%, 100%': { height: '1.25rem' },
          '50%': { height: '0.75rem' }
        }
      },
      animation: {
        "border-spin-clockwise": "border-spin-clockwise 9s linear infinite",
        "border-spin-anticlockwise": "border-spin-anticlockwise 9s linear infinite",
        'sound-bar-1': 'sound-bar-1 1.2s ease-in-out infinite',
        'sound-bar-2': 'sound-bar-2 0.9s ease-in-out infinite',
        'sound-bar-3': 'sound-bar-3 1.5s ease-in-out infinite',
        'sound-bar-4': 'sound-bar-4 0.8s ease-in-out infinite'
      },
    },
  },
  plugins: [],
};
