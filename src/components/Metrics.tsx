import { motion } from 'motion/react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { TradeMode } from '../types'

interface MetricsProps {
  tradingMode: TradeMode['mode']
}

const mockMetrics = [
  { label: 'Balance', value: '$9,112.56', change: 2.5, trend: 'up' as const },
  { label: 'Equity', value: '$8,956.48', change: -0.68, trend: 'down' as const },
  { label: 'Free Margin', value: '74.5%', change: 0, trend: 'neutral' as const },
  { label: 'Realized PnL (24h)', value: '+$342.15', change: 15.2, trend: 'up' as const },
  { label: 'Unrealized PnL', value: '-$156.08', change: -5.3, trend: 'down' as const },
  { label: 'Fees (24h)', value: '$12.54', change: 0, trend: 'neutral' as const },
  { label: 'Win Rate (30d)', value: '68.4%', change: 3.1, trend: 'up' as const },
  { label: 'Risk Status', value: 'COOLDOWN 3m 24s', change: 0, trend: 'neutral' as const },
]

export default function Metrics({ tradingMode }: MetricsProps) {
  return (
    <div className="px-4 pt-4">
      <div className="grid grid-cols-8 gap-3">
        {mockMetrics.map((metric, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            whileHover={{ y: -2, borderColor: 'var(--border-bright)' }}
            className="bg-term-card-bg border border-term-border-dim rounded p-3 cursor-pointer card-hover group relative overflow-hidden"
          >
            <div className="text-xs text-gray-400 mb-1 font-mono">{metric.label}</div>
            <div className="font-mono font-bold text-sm mb-2">{metric.value}</div>
            
            <div className="flex items-center justify-between text-xs">
              <span className={`${
                metric.trend === 'up' ? 'text-signal-green' :
                metric.trend === 'down' ? 'text-signal-red' :
                'text-gray-400'
              }`}>
                {metric.change !== 0 && (metric.change > 0 ? '+' : '')}{metric.change}%
              </span>
              {metric.trend === 'up' && <TrendingUp size={12} className="text-signal-green" />}
              {metric.trend === 'down' && <TrendingDown size={12} className="text-signal-red" />}
            </div>

            {/* Decorative bottom bar */}
            <div className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-term-border-bright to-term-border-dim w-0 group-hover:w-full transition-all duration-300" />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
