import { ChevronDown, Play, Pause, AlertTriangle, RotateCw } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'

export default function RightSidebar() {
  const [expandedAccordion, setExpandedAccordion] = useState<string | null>('bot-status')
  const [botRunning, setBotRunning] = useState(true)

  const toggleAccordion = (id: string) => {
    setExpandedAccordion(expandedAccordion === id ? null : id)
  }

  const Accordion = ({
    id,
    title,
    children,
  }: {
    id: string
    title: string
    children: React.ReactNode
  }) => (
    <div className="border border-term-border-dim rounded">
      <button
        onClick={() => toggleAccordion(id)}
        className="w-full flex items-center justify-between px-3 py-2 bg-term-card-hover hover:bg-term-card-hover/80 transition-colors"
      >
        <span className="font-mono font-bold text-sm">{title}</span>
        <motion.div
          animate={{ rotate: expandedAccordion === id ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown size={16} />
        </motion.div>
      </button>
      {expandedAccordion === id && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="px-3 py-3 border-t border-term-border-dim bg-term-card-bg space-y-2 text-xs font-mono"
        >
          {children}
        </motion.div>
      )}
    </div>
  )

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="w-72 bg-term-card-bg border border-term-border-dim rounded-lg p-4 space-y-3 overflow-y-auto"
    >
      {/* Bot Status */}
      <Accordion
        id="bot-status"
        title="🤖 Bot Status"
      >
        <div className="flex items-center justify-between">
          <span className="text-gray-400">Status</span>
          <span className={botRunning ? 'text-signal-green' : 'text-signal-red'}>
            {botRunning ? 'RUNNING' : 'PAUSED'}
          </span>
        </div>
        <div className="flex gap-2 mt-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setBotRunning(!botRunning)}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded text-xs font-bold transition-all ${
              botRunning
                ? 'bg-signal-red/20 text-signal-red hover:bg-signal-red/30'
                : 'bg-signal-green/20 text-signal-green hover:bg-signal-green/30'
            }`}
          >
            {botRunning ? <Pause size={12} /> : <Play size={12} />}
            {botRunning ? 'PAUSE' : 'RESUME'}
          </motion.button>
        </div>
        <div className="text-gray-400 mt-2">Trades Today: 23</div>
      </Accordion>

      {/* Exchange Status */}
      <Accordion
        id="exchange-status"
        title="🌐 Exchange Status"
      >
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-gray-400">WebSocket</span>
            <span className="flex items-center gap-1 text-signal-green">
              <div className="w-1.5 h-1.5 bg-signal-green rounded-full" /> Connected
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400">REST API</span>
            <span className="flex items-center gap-1 text-signal-green">
              <div className="w-1.5 h-1.5 bg-signal-green rounded-full" /> Operational
            </span>
          </div>
          <div className="mt-2">
            <div className="flex justify-between mb-1">
              <span className="text-gray-400">Rate Limit</span>
              <span>1,245 / 1,200</span>
            </div>
            <div className="w-full h-1.5 bg-term-card-hover rounded-full overflow-hidden">
              <div className="h-full w-full bg-gradient-to-r from-signal-green to-signal-red rounded-full" />
            </div>
          </div>
        </div>
      </Accordion>

      {/* Active Alerts */}
      <Accordion
        id="alerts"
        title="🚨 Active Alerts"
      >
        <div className="space-y-2">
          <div className="flex gap-2 px-2 py-1 bg-signal-red/10 border border-signal-red/20 rounded">
            <AlertTriangle size={12} className="text-signal-red flex-shrink-0" />
            <span className="text-gray-300 text-xs">Daily loss limit: 2.58% / 5%</span>
          </div>
          <div className="flex gap-2 px-2 py-1 bg-accent-cyan/10 border border-accent-cyan/20 rounded">
            <AlertTriangle size={12} className="text-accent-cyan flex-shrink-0" />
            <span className="text-gray-300 text-xs">Cooldown active: 2m 15s</span>
          </div>
        </div>
      </Accordion>

      {/* Quick Actions */}
      <div className="pt-2 space-y-2">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-accent-cyan/10 border border-accent-cyan text-accent-cyan rounded font-mono text-xs hover:bg-accent-cyan/20 transition-all"
        >
          <RotateCw size={12} />
          RELOAD STATE
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full px-3 py-2 bg-signal-red/10 border border-signal-red text-signal-red rounded font-mono text-xs hover:bg-signal-red/20 transition-all"
        >
          CLOSE ALL POS
        </motion.button>
      </div>
    </motion.div>
  )
}
