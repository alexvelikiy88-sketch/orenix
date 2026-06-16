export interface Position {
  id: string
  symbol: string
  direction: 'LONG' | 'SHORT'
  size: number
  leverage: number
  entryPrice: number
  markPrice: number
  liquidationPrice: number
  unrealizedPnL: number
  unrealizedPnLPercent: number
  slPrice?: number
  tpPrice?: number
  margin: number
  openTime: string
}

export interface OpenOrder {
  id: string
  symbol: string
  side: 'BUY' | 'SELL'
  price: number
  quantity: number
  type: 'LIMIT' | 'MARKET'
  createdTime: string
}

export interface RecentTrade {
  id: string
  symbol: string
  side: 'BUY' | 'SELL'
  executionPrice: number
  quantity: number
  pnl: number
  fee: number
  netPnL: number
  executionTime: string
}

export interface MetricCard {
  id: string
  label: string
  value: string | number
  change?: number
  icon?: React.ReactNode
  trend?: 'up' | 'down' | 'neutral'
}

export interface BotSignal {
  strength: 'STRONG BUY' | 'BUY' | 'NEUTRAL' | 'SELL' | 'STRONG SELL'
  confidence: number
}

export interface Alert {
  id: string
  type: 'info' | 'success' | 'warning' | 'error'
  message: string
  timestamp: string
  icon?: React.ReactNode
}

export interface TradeMode {
  mode: 'PAPER' | 'LIVE'
  balance: number
}

export interface ExchangeStatus {
  connected: boolean
  websocketActive: boolean
  restApiHealth: 'GOOD' | 'SLOW' | 'ERROR'
  rateLimitUsed: number
  rateLimitMax: number
}
