import { motion } from 'motion/react'
import { ChevronDown, AlertTriangle } from 'lucide-react'
import { useState } from 'react'

export default function LeftSidebar() {
  const [selectedAsset, setSelectedAsset] = useState('BTC/USDT')
  const assets = ['BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'XRP/USDT', 'ADA/USDT']
  const [signal, setSignal] = useState('STRONG BUY')
  const [confidence, setConfidence] = useState(87)

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="w-64 bg-term-card-bg border border-term-border-dim rounded-lg p-4 space-y-4 overflow-y-auto"
    >
      {/* Asset Selector */}
      <div>
        <label className="text-xs font-mono text-gray-400 uppercase block mb-2">Trading Pair</label>
        <div className="relative">
          <button
            onClick={() => setSelectedAsset(selectedAsset)}
            className="w-full flex items-center justify-between px-3 py-2 bg-term-card-hover border border-term-border-dim rounded hover:border-term-border-bright transition-all"
          >
            <span className="font-mono font-bold">{selectedAsset}</span>
            <ChevronDown size={16} />
          </button>
          <div className="absolute top-full mt-2 w-full bg-term-card-bg border border-term-border-dim rounded shadow-lg hidden group-hover:block">
            {assets.map(asset => (
              <button
                key={asset}
                onClick={() => setSelectedAsset(asset)}
                className="w-full text-left px-3 py-2 hover:bg-term-card-hover transition-all font-mono text-sm"
              >
                {asset}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* AI Signal Strength */}
      <div>
        <label className="text-xs font-mono text-gray-400 uppercase block mb-2">AI Signal</label>
        <div className={`px-3 py-2 rounded border ${
          signal.includes('BUY')
            ? 'bg-signal-green/10 border-signal-green text-signal-green'
            : 'bg-signal-red/10 border-signal-red text-signal-red'
        } font-bold text-center font-mono`}>
          {signal}
        </div>
        
        <div className="mt-3">
          <div className="flex justify-between text-xs mb-2">
            <span className="text-gray-400">Confidence</span>
            <span className="font-mono font-bold">{confidence}%</span>
          </div>
          <div className="w-full h-2 bg-term-card-hover rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${confidence}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full"
            />
          </div>
        </div>
      </div>

      {/* Risk Summary */}
      <div>
        <label className="text-xs font-mono text-gray-400 uppercase block mb-2">Risk Summary</label>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between items-center px-2 py-1 bg-term-card-hover rounded">
            <span className="text-gray-400">Volatility</span>
            <span className="text-accent-cyan font-mono">42.5%</span>
          </div>
          <div className="flex justify-between items-center px-2 py-1 bg-term-card-hover rounded">
            <span className="text-gray-400">Liquidity</span>
            <span className="text-signal-green font-mono">EXCELLENT</span>
          </div>
          <div className="flex justify-between items-center px-2 py-1 bg-term-card-hover rounded">
            <span className="text-gray-400">Overall Risk</span>
            <span className="text-signal-red font-mono flex items-center gap-1">
              <AlertTriangle size={12} /> MEDIUM
            </span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="pt-4 border-t border-term-border-dim space-y-2">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-2 px-3 bg-accent-cyan/10 border border-accent-cyan text-accent-cyan rounded font-mono text-sm hover:bg-accent-cyan/20 transition-all"
        >
          Technical Screener
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-2 px-3 bg-accent-purple/10 border border-accent-purple text-accent-purple rounded font-mono text-sm hover:bg-accent-purple/20 transition-all"
        >
          Create Alert
        </motion.button>
      </div>
    </motion.div>
  )
}
