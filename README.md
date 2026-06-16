# Orenix - Premium Trading Terminal

A high-tech single-page web application for monitoring Binance Futures trading. Built with React 18+, Vite, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- 🌙 **Dark/Light Theme** - Seamless theme switching with localStorage persistence
- 📊 **Real-time Analytics** - Interactive equity and PnL charts with SVG rendering
- 🤖 **Bot Management** - Control trading bot status and risk parameters
- 💱 **Position Management** - View, track, and close open positions
- 🎯 **AI Signals** - Real-time trading signals with confidence metrics
- ⚡ **Emergency Controls** - Quick access to panic sell and system shutdown
- 📱 **Responsive Design** - Works seamlessly across devices

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
git clone https://github.com/alexvelikiy88-sketch/orenix.git
cd orenix
npm install
```

### Development

```bash
npm run dev
```

The app will open at `http://localhost:5173`

### Build

```bash
npm run build
```

## Project Structure

```
src/
├── components/        # React components
│   ├── Header.tsx
│   ├── Metrics.tsx
│   ├── LeftSidebar.tsx
│   ├── TradingPanel.tsx
│   ├── AnalyticsPanel.tsx
│   ├── RightSidebar.tsx
│   └── Footer.tsx
├── types.ts          # TypeScript interfaces
├── theme.ts          # Theme configuration
├── App.tsx           # Main app component
├── index.css         # Global styles
└── main.tsx          # Entry point
```

## Technology Stack

- **React 18+** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

## Theme Colors

### Dark Theme
- Background: `#040815`
- Cards: `#091024`
- Accents: Cyan, Purple, Blue, Pink
- Signals: Red (sell), Green (buy)

### Light Theme
- Background: `#f8fafc`
- Cards: `#ffffff`
- Accents: Indigo, Cyan, Purple
- Signals: Red (sell), Green (buy)

## License

MIT
