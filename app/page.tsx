"use client"

import { useState, useEffect } from "react"
import { useIsMobile } from "@/hooks/use-mobile"
import { Header } from "@/components/trading/header"
import { TickerBar } from "@/components/trading/ticker-bar"
import { PairInfo } from "@/components/trading/pair-info"
import { OrderBook } from "@/components/trading/order-book"
import { TradingPanel } from "@/components/trading/trading-panel"
import { BalancesTabs } from "@/components/trading/balances-tabs"
import { MobileNav } from "@/components/trading/mobile-nav"

export default function TradingPage() {
  const isMobile = useIsMobile()
  const [mobileTab, setMobileTab] = useState<"market" | "trade" | "portfolio">("trade")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="h-screen bg-background flex items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    )
  }

  // Mobile Layout
  if (isMobile) {
    return (
      <div className="min-h-screen bg-background pb-20">
        {/* Mobile Header */}
        <Header />
        <TickerBar />
        <PairInfo compact />

        {/* Mobile Content based on active tab */}
        {mobileTab === "market" && (
          <div className="h-[calc(100vh-200px)]">
            <OrderBook showTabs />
            <BalancesTabs />
          </div>
        )}

        {mobileTab === "trade" && (
          <div className="overflow-y-auto h-[calc(100vh-200px)]">
            <TradingPanel />
          </div>
        )}

        {mobileTab === "portfolio" && (
          <div className="p-4 text-center text-muted-foreground">Portfolio view coming soon</div>
        )}

        <MobileNav activeTab={mobileTab} onTabChange={setMobileTab} />
      </div>
    )
  }

  // Desktop Layout - CSS Grid for complex multi-panel layout
  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      <Header />
      <TickerBar />

      {/* Main Content Grid */}
      <div className="flex-1 grid grid-cols-[1fr_280px_320px] overflow-hidden">
        {/* Left Panel - Pair Info + Chart Area */}
        <div className="flex flex-col border-r border-border">
          <PairInfo />
          {/* Chart placeholder - would integrate TradingView here */}
          <div className="flex-1 flex items-center justify-center text-muted-foreground bg-card/50">Chart Area</div>
        </div>

        {/* Center Panel - Order Book */}
        <div className="border-r border-border flex flex-col">
          <div className="flex border-b border-border">
            <button className="flex-1 py-2 text-sm text-foreground border-b-2 border-primary">Order Book</button>
            <button className="flex-1 py-2 text-sm text-muted-foreground">Trades</button>
          </div>
          <div className="flex-1 overflow-hidden">
            <OrderBook showTabs={false} />
          </div>
        </div>

        {/* Right Panel - Trading Panel */}
        <div className="overflow-y-auto">
          <TradingPanel />
        </div>
      </div>

      {/* Bottom Panel - Balances/Positions */}
      <BalancesTabs />
    </div>
  )
}
