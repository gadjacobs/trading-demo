"use client"

import { tickers } from "@/lib/mock-data"

export function TickerBar() {
  return (
    <div className="flex items-center gap-6 px-4 py-2 border-b border-border overflow-x-auto">
      {tickers.map((ticker) => (
        <div key={ticker.symbol} className="flex items-center gap-2 whitespace-nowrap">
          <span className="text-primary text-sm font-medium">+{ticker.changePercent}%</span>
          <span className="text-foreground text-sm">{ticker.symbol}</span>
          <span className="text-foreground text-sm font-mono">{ticker.price.toLocaleString()}</span>
        </div>
      ))}
    </div>
  )
}
