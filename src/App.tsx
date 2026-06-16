import { useEffect, useState } from 'react'
import Header from './components/Header'
import Metrics from './components/Metrics'
import LeftSidebar from './components/LeftSidebar'
import TradingPanel from './components/TradingPanel'
import AnalyticsPanel from './components/AnalyticsPanel'
import RightSidebar from './components/RightSidebar'
import Footer from './components/Footer'
import { darkTheme, lightTheme } from './theme'

type ThemeMode = 'dark' | 'light'

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('dark')
  const [tradingMode, setTradingMode] = useState<'PAPER' | 'LIVE'>('PAPER')

  useEffect(() => {
    const savedTheme = localStorage.getItem('orenix-theme') as ThemeMode | null
    if (savedTheme) {
      setTheme(savedTheme)
      applyTheme(savedTheme)
    } else {
      applyTheme('dark')
    }
  }, [])

  const applyTheme = (newTheme: ThemeMode) => {
    const htmlElement = document.documentElement
    const themeConfig = newTheme === 'dark' ? darkTheme : lightTheme

    Object.entries(themeConfig).forEach(([key, value]) => {
      htmlElement.style.setProperty(key, value as string)
    })

    htmlElement.setAttribute('data-theme', newTheme)
  }

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
    localStorage.setItem('orenix-theme', newTheme)
    applyTheme(newTheme)
  }

  return (
    <div className="min-h-screen flex flex-col bg-term-bg text-white overflow-hidden">
      <Header 
        theme={theme}
        onToggleTheme={toggleTheme}
        tradingMode={tradingMode}
        onToggleTradingMode={() => setTradingMode(tradingMode === 'PAPER' ? 'LIVE' : 'PAPER')}
      />
      
      <Metrics tradingMode={tradingMode} />

      <div className="flex-1 flex gap-4 px-4 pb-4 overflow-hidden">
        <LeftSidebar />
        
        <div className="flex-1 flex flex-col gap-4 min-w-0">
          <TradingPanel />
          <AnalyticsPanel />
        </div>

        <RightSidebar />
      </div>

      <Footer />
    </div>
  )
}
