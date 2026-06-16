import { motion } from 'motion/react'
import { RotateCw, Wifi, Server } from 'lucide-react'
import { useState } from 'react'

export default function Footer() {
  const [syncing, setSyncing] = useState(false)
  const [latency, setLatency] = useState(36)

  const handleSync = () => {
    setSyncing(true)
    setTimeout(() => setSyncing(false), 2000)
  }

  return (
    <footer className="bg-term-card-bg border-t border-term-border-dim px-6 py-3 flex items-center justify-between text-xs font-mono text-gray-400">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1">
          <Wifi size={12} />
          <span>Latency: {latency} ms</span>
        </div>
        <div className="flex items-center gap-1">
          <Server size={12} />
          <span>Server: Online</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-gray-500">API: Connected | WS: Synced</span>
        <span className="text-gray-500">Last Update: Just now</span>
        <motion.button
          onClick={handleSync}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-1 px-2 py-1 hover:bg-term-card-hover rounded transition-all"
        >
          <motion.div
            animate={syncing ? { rotate: 360 } : { rotate: 0 }}
            transition={{ duration: syncing ? 0.8 : 0.3, repeat: syncing ? Infinity : 0 }}
          >
            <RotateCw size={12} />
          </motion.div>
          Sync
        </motion.button>
      </div>
    </footer>
  )
}
