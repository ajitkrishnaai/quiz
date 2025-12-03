/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Background gradient colors
        'bg-dark': '#1a1a2e',
        'bg-light': '#16213e',
        // Accent colors
        'accent-teal': '#00d9ff',
        'accent-pink': '#ff6b9d',
        // Feedback colors
        'correct': '#00ff88',
        'incorrect': '#ff9f43',
        // Card colors
        'card': 'rgba(255, 255, 255, 0.1)',
        'card-hover': 'rgba(255, 255, 255, 0.15)',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      borderRadius: {
        'xl': '16px',
        '2xl': '24px',
      },
      boxShadow: {
        'glow-teal': '0 0 20px rgba(0, 217, 255, 0.3)',
        'glow-pink': '0 0 20px rgba(255, 107, 157, 0.3)',
        'glow-correct': '0 0 20px rgba(0, 255, 136, 0.4)',
        'glow-incorrect': '0 0 20px rgba(255, 159, 67, 0.4)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
