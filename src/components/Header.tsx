import { Activity, ChevronDown, Bell, BookOpen, Moon, Sun, AlertCircle } from 'lucide-react'
import { useState } from 'react'
import { motion } from 'motion/react'

interface HeaderProps {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  tradingMode: 'PAPER' | 'LIVE'
  onToggleTradingMode: () => void
}

export default function Header({ theme, onToggleTheme, tradingMode, onToggleTradingMode }: HeaderProps) {
  const [showModeDropdown, setShowModeDropdown] = useState(false)
  const [showExchangeInfo, setShowExchangeInfo] = useState(false)
  const [emergencyActive, setEmergencyActive] = useState(false)

  const handleEmergencyStop = () => {
    setEmergencyActive(true)
    setTimeout(() => setEmergencyActive(false), 3000)
  }

  return (
    <header className="bg-term-card-bg border-b border-term-border-dim px-6 py-4 flex items-center justify-between sticky top-0 z-50">
      {/* Left: Logo */}
      <div className="flex items-center gap-4">
        <motion.div
          className="flex items-center gap-2 cursor-pointer"
          whileHover={{ scale: 1.05 }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="p-2 bg-gradient-to-br from-accent-purple to-accent-blue rounded-lg"
          >
            <Activity size={20} />
          </motion.div>
          <span className="font-outfit text-xl font-bold glow-cyan">Orenix</span>
        </motion.div>

        {/* Mode Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowModeDropdown(!showModeDropdown)}
            className="flex items-center gap-2 px-3 py-2 bg-term-card-hover rounded border border-term-border-dim hover:border-term-border-bright transition-all font-mono text-sm"
          >
            Exchange Terminal
            <ChevronDown size={16} />
          </button>
          {showModeDropdown && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-full mt-2 w-48 bg-term-card-bg border border-term-border-dim rounded shadow-lg z-10"
            >
              <div className="p-2 font-mono text-sm space-y-1">
                <div className="px-3 py-2 hover:bg-term-card-hover rounded cursor-pointer">Exchange Terminal</div>
                <div className="px-3 py-2 hover:bg-term-card-hover rounded cursor-pointer">Advanced Charts</div>
                <div className="px-3 py-2 hover:bg-term-card-hover rounded cursor-pointer">Backtest Sandbox</div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Center: Status Indicators */}
      <div className="flex items-center gap-6 font-mono text-sm">
        {/* Trading Mode */}
        <motion.button
          onClick={onToggleTradingMode}
          whileHover={{ scale: 1.05 }}
          className={`px-4 py-2 rounded border transition-all ${
            tradingMode === 'PAPER'
              ? 'border-accent-cyan bg-accent-cyan/10 text-accent-cyan'
              : 'border-signal-red bg-signal-red/10 text-signal-red'
          }`}
        >
          {tradingMode === 'PAPER' ? '📄 PAPER MODE' : '⚡ LIVE TRADING'}
        </motion.button>

        {/* Binance Status */}
        <div
          onClick={() => setShowExchangeInfo(!showExchangeInfo)}
          className="flex items-center gap-2 px-3 py-2 bg-term-card-hover rounded border border-term-border-dim hover:border-term-border-bright cursor-pointer transition-all"
        >
          <div className="w-2 h-2 bg-signal-green rounded-full pulse-dot" />
          <span>Binance Futures</span>
        </div>

        {/* Bot Status */}
        <div className="flex items-center gap-2 px-3 py-2 bg-term-card-hover rounded border border-term-border-dim">
          <div className="w-2 h-2 bg-accent-cyan rounded-full pulse-dot" />
          <span>VSA Cluster Active</span>
        </div>

        {/* Emergency Stop */}
        <motion.button
          onClick={handleEmergencyStop}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`px-4 py-2 rounded font-bold transition-all flex items-center gap-2 ${
            emergencyActive
              ? 'bg-signal-red/80 border border-signal-red text-white'
              : 'bg-signal-red border border-signal-red/50 text-white hover:border-signal-red'
          }`}
        >
          <AlertCircle size={16} />
          EMERGENCY STOP
        </motion.button>
      </div>

      {/* Right: Utilities */}
      <div className="flex items-center gap-4">
        <motion.button whileHover={{ scale: 1.1 }} className="p-2 hover:bg-term-card-hover rounded transition-all relative">
          <Bell size={18} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-accent-cyan rounded-full" />
        </motion.button>

        <motion.button whileHover={{ scale: 1.1 }} className="p-2 hover:bg-term-card-hover rounded transition-all">
          <BookOpen size={18} />
        </motion.button>

        <motion.button onClick={onToggleTheme} whileHover={{ scale: 1.1 }} className="p-2 hover:bg-term-card-hover rounded transition-all">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </motion.button>

        <div className="flex items-center gap-2 px-3 py-2 bg-term-card-hover rounded border border-term-border-dim">
          <div className="w-6 h-6 bg-accent-purple rounded-full" />
          <span className="text-sm">PRO</span>
        </div>
      </div>
    </header>
  )
}
