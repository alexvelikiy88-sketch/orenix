/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        term: {
          bg: 'var(--term-bg)',
          'card-bg': 'var(--card-bg)',
          'card-hover': 'var(--card-hover)',
          'border-dim': 'var(--border-dim)',
          'border-bright': 'var(--border-bright)',
        },
        accent: {
          cyan: 'var(--accent-cyan)',
          purple: 'var(--accent-purple)',
          blue: 'var(--accent-blue)',
          pink: 'var(--accent-pink)',
        },
        signal: {
          red: 'var(--signal-red)',
          green: 'var(--signal-green)',
        },
      },
    },
  },
  plugins: [],
}
