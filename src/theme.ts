export const darkTheme = {
  '--term-bg': '#040815',
  '--card-bg': '#091024',
  '--card-hover': '#0d1733',
  '--border-dim': '#132247',
  '--border-bright': '#22376b',
  '--accent-cyan': '#00e5ff',
  '--accent-purple': '#8b5cf6',
  '--accent-blue': '#38bdf8',
  '--accent-pink': '#f472b6',
  '--signal-red': '#ef4444',
  '--signal-green': '#10b981',
} as const

export const lightTheme = {
  '--term-bg': '#f8fafc',
  '--card-bg': '#ffffff',
  '--card-hover': '#f1f5f9',
  '--border-dim': '#e2e8f0',
  '--border-bright': '#cbd5e1',
  '--accent-cyan': '#06b6d4',
  '--accent-purple': '#6366f1',
  '--accent-blue': '#3b82f6',
  '--accent-pink': '#ec4899',
  '--signal-red': '#df2c56',
  '--signal-green': '#10b981',
} as const

export type Theme = typeof darkTheme
