import { motion } from 'motion/react'
import { useState, useMemo } from 'react'

interface DataPoint {
  x: number
  y: number
}

const generateSmoothPath = (points: DataPoint[], width: number, height: number) => {
  if (points.length < 2) return ''

  const xs = points.map(p => p.x)
  const ys = points.map(p => p.y)
  const minX = Math.min(...xs)
  const maxX = Math.max(...xs)
  const minY = Math.min(...ys)
  const maxY = Math.max(...ys)

  const padding = 20
  const plotWidth = width - padding * 2
  const plotHeight = height - padding * 2

  const normalize = (val: number, min: number, max: number) => {
    return ((val - min) / (max - min)) * plotHeight + padding
  }
  const normalizeX = (val: number) => {
    return ((val - minX) / (maxX - minX)) * plotWidth + padding
  }

  const scaledPoints = points.map(p => ({
    x: normalizeX(p.x),
    y: height - normalize(p.y, minY, maxY),
  }))

  // Bezier curve generation
  let pathD = `M ${scaledPoints[0].x} ${scaledPoints[0].y}`
  for (let i = 1; i < scaledPoints.length; i++) {
    const curr = scaledPoints[i]
    const prev = scaledPoints[i - 1]
    const next = scaledPoints[i + 1] || curr
    const cpx1 = prev.x + (curr.x - prev.x) / 2
    const cpy1 = prev.y + (curr.y - prev.y) / 2
    const cpx2 = curr.x - (next.x - curr.x) / 2
    const cpy2 = curr.y - (next.y - curr.y) / 2
    pathD += ` C ${cpx1} ${cpy1}, ${cpx2} ${cpy2}, ${curr.x} ${curr.y}`
  }

  return { path: pathD, points: scaledPoints }
}

export default function AnalyticsPanel() {
  const [timeframe] = useState('1D')
  const width = 800
  const height = 300

  // Mock data
  const equityData: DataPoint[] = [
    { x: 0, y: 8500 },
    { x: 1, y: 8520 },
    { x: 2, y: 8480 },
    { x: 3, y: 8650 },
    { x: 4, y: 8720 },
    { x: 5, y: 8890 },
    { x: 6, y: 8950 },
    { x: 7, y: 8920 },
    { x: 8, y: 9050 },
    { x: 9, y: 9112 },
  ]

  const pnlData: DataPoint[] = [
    { x: 0, y: 200 },
    { x: 1, y: 210 },
    { x: 2, y: 190 },
    { x: 3, y: 280 },
    { x: 4, y: 320 },
    { x: 5, y: 380 },
    { x: 6, y: 340 },
    { x: 7, y: 330 },
    { x: 8, y: 342 },
    { x: 9, y: 350 },
  ]

  const { path: equityPath, points: equityPoints } = useMemo(
    () => generateSmoothPath(equityData, width, height),
    []
  )
  const { path: pnlPath, points: pnlPoints } = useMemo(
    () => generateSmoothPath(pnlData, width, height),
    []
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-term-card-bg border border-term-border-dim rounded-lg p-4 flex-1 min-h-0"
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-outfit font-bold text-lg">Equity & PnL</h3>
        <div className="flex gap-2 font-mono text-xs">
          {['1H', '4H', '1D', '1W'].map(tf => (
            <button
              key={tf}
              className={`px-2 py-1 rounded transition-all ${
                tf === timeframe
                  ? 'bg-accent-cyan/20 text-accent-cyan'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center">
        <svg width={width} height={height} className="overflow-visible">
          <defs>
            <linearGradient id="equityGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--accent-cyan)" stopOpacity={0.3} />
              <stop offset="100%" stopColor="var(--accent-cyan)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="pnlGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--accent-purple)" stopOpacity={0.3} />
              <stop offset="100%" stopColor="var(--accent-purple)" stopOpacity={0} />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {[0, 1, 2, 3, 4].map(i => (
            <line
              key={`h-${i}`}
              x1="20"
              y1={(height / 4) * i + 20}
              x2={width - 20}
              y2={(height / 4) * i + 20}
              stroke="var(--border-dim)"
              strokeDasharray="5,5"
              opacity={0.3}
            />
          ))}

          {/* Equity Area */}
          <path d={equityPath} fill="none" stroke="var(--accent-cyan)" strokeWidth={2} />
          <path
            d={equityPath + ` L ${width - 20} ${height} L 20 ${height}`}
            fill="url(#equityGradient)"
            opacity={0.3}
          />

          {/* PnL Area */}
          <path d={pnlPath} fill="none" stroke="var(--accent-purple)" strokeWidth={2} />
          <path
            d={pnlPath + ` L ${width - 20} ${height} L 20 ${height}`}
            fill="url(#pnlGradient)"
            opacity={0.3}
          />

          {/* Data points - Equity */}
          {equityPoints.map((p, i) => (
            <circle key={`eq-${i}`} cx={p.x} cy={p.y} r={3} fill="var(--accent-cyan)" />
          ))}

          {/* Data points - PnL */}
          {pnlPoints.map((p, i) => (
            <circle key={`pnl-${i}`} cx={p.x} cy={p.y} r={3} fill="var(--accent-purple)" />
          ))}
        </svg>
      </div>

      {/* Legend */}
      <div className="flex gap-6 justify-center mt-4 text-sm font-mono">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-accent-cyan rounded-full" />
          <span>Equity</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-accent-purple rounded-full" />
          <span>Realized PnL</span>
        </div>
      </div>
    </motion.div>
  )
}
