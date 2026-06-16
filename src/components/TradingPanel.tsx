import { motion, AnimatePresence } from 'motion/react'
import { X } from 'lucide-react'
import { useState } from 'react'
import { Position } from '../types'

const mockPositions: Position[] = [
  {
    id: '1',
    symbol: 'BTC/USDT',
    direction: 'LONG',
    size: 0.5,
    leverage: 10,
    entryPrice: 42150.50,
    markPrice: 42856.75,
    liquidationPrice: 37954.12,
    unrealizedPnL: 353.63,
    unrealizedPnLPercent: 1.66,
    slPrice: 41500,
    tpPrice: 44000,
    margin: 2107.53,
    openTime: '2h 24m ago',
  },
  {
    id: '2',
    symbol: 'ETH/USDT',
    direction: 'SHORT',
    size: 2,
    leverage: 5,
    entryPrice: 2456.32,
    markPrice: 2398.15,
    liquidationPrice: 2724.50,
    unrealizedPnL: 116.34,
    unrealizedPnLPercent: 2.37,
    margin: 980.52,
    openTime: '45m ago',
  },
]

export default function TradingPanel() {
  const [positions, setPositions] = useState(mockPositions)
  const [activeTab, setActiveTab] = useState<'Overview' | 'Positions' | 'Bot Settings' | 'Risk Profile'>('Positions')
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table')

  const closePosition = (id: string) => {
    setPositions(positions.filter(p => p.id !== id))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex-1 bg-term-card-bg border border-term-border-dim rounded-lg overflow-hidden flex flex-col min-h-0"
    >
      {/* Tabs */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-term-border-dim">
        <div className="flex gap-4">
          {(['Overview', 'Positions', 'Bot Settings', 'Risk Profile'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1 font-mono text-sm transition-all ${
                activeTab === tab
                  ? 'text-accent-cyan border-b-2 border-accent-cyan'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('table')}
            className={`px-2 py-1 text-xs font-mono rounded transition-all ${
              viewMode === 'table'
                ? 'bg-accent-cyan/20 text-accent-cyan'
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            Table
          </button>
          <button
            onClick={() => setViewMode('cards')}
            className={`px-2 py-1 text-xs font-mono rounded transition-all ${
              viewMode === 'cards'
                ? 'bg-accent-cyan/20 text-accent-cyan'
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            Cards
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'Positions' && (
          <div className="p-4">
            {viewMode === 'table' ? (
              <div className="overflow-x-auto">
                <table className="w-full font-mono text-sm">
                  <thead>
                    <tr className="border-b border-term-border-dim">
                      <th className="text-left px-3 py-2 text-gray-400 font-normal">Symbol</th>
                      <th className="text-left px-3 py-2 text-gray-400 font-normal">Direction</th>
                      <th className="text-left px-3 py-2 text-gray-400 font-normal">Size</th>
                      <th className="text-left px-3 py-2 text-gray-400 font-normal">Entry Price</th>
                      <th className="text-left px-3 py-2 text-gray-400 font-normal">Mark Price</th>
                      <th className="text-left px-3 py-2 text-gray-400 font-normal">PnL</th>
                      <th className="text-left px-3 py-2 text-gray-400 font-normal">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <AnimatePresence>
                      {positions.map(pos => (
                        <motion.tr
                          key={pos.id}
                          initial={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 100 }}
                          className="border-b border-term-border-dim hover:bg-term-card-hover transition-colors"
                        >
                          <td className="px-3 py-2">{pos.symbol}</td>
                          <td className="px-3 py-2">
                            <span className={`px-2 py-1 rounded text-xs font-bold ${
                              pos.direction === 'LONG'
                                ? 'bg-signal-green/20 text-signal-green'
                                : 'bg-signal-red/20 text-signal-red'
                            }`}>
                              {pos.direction}
                            </span>
                          </td>
                          <td className="px-3 py-2">{pos.size}</td>
                          <td className="px-3 py-2">${pos.entryPrice.toFixed(2)}</td>
                          <td className="px-3 py-2">${pos.markPrice.toFixed(2)}</td>
                          <td className={`px-3 py-2 ${
                            pos.unrealizedPnL > 0 ? 'text-signal-green' : 'text-signal-red'
                          }`}>
                            ${pos.unrealizedPnL.toFixed(2)} ({pos.unrealizedPnLPercent.toFixed(2)}%)
                          </td>
                          <td className="px-3 py-2">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => closePosition(pos.id)}
                              className="p-1 hover:bg-signal-red/20 text-signal-red rounded transition-all"
                            >
                              <X size={14} />
                            </motion.button>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <AnimatePresence>
                  {positions.map(pos => (
                    <motion.div
                      key={pos.id}
                      initial={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="bg-term-card-hover border border-term-border-dim rounded p-3"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="font-bold">{pos.symbol}</div>
                          <div className={`text-xs px-2 py-1 rounded w-fit mt-1 ${
                            pos.direction === 'LONG'
                              ? 'bg-signal-green/20 text-signal-green'
                              : 'bg-signal-red/20 text-signal-red'
                          }`}>
                            {pos.direction}
                          </div>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => closePosition(pos.id)}
                          className="p-1 hover:bg-signal-red/20 text-signal-red rounded"
                        >
                          <X size={14} />
                        </motion.button>
                      </div>
                      <div className="text-xs space-y-1 font-mono">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Size</span>
                          <span>{pos.size}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Entry</span>
                          <span>${pos.entryPrice}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Mark</span>
                          <span>${pos.markPrice}</span>
                        </div>
                        <div className={`flex justify-between font-bold ${
                          pos.unrealizedPnL > 0 ? 'text-signal-green' : 'text-signal-red'
                        }`}>
                          <span>PnL</span>
                          <span>${pos.unrealizedPnL.toFixed(2)}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        )}
      </div>
    </motion.div>
  )
}
