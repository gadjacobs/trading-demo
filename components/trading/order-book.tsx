"use client"

import { orderBook } from "@/lib/mock-data"

interface OrderBookProps {
  showTabs?: boolean
  compact?: boolean
}

export function OrderBook({ showTabs = true, compact = false }: OrderBookProps) {
  return (
    <div className="flex flex-col h-full">
      {showTabs && (
        <div className="flex border-b border-border">
          <button className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground">Chart</button>
          <button className="px-4 py-2 text-sm text-foreground border-b-2 border-primary">Order Book</button>
          <button className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground">Trades</button>
        </div>
      )}

      {/* Column Headers */}
      <div className="grid grid-cols-2 text-xs text-muted-foreground px-2 py-2 border-b border-border">
        <div className="flex justify-between pr-2">
          <span>Price</span>
          <span>Qty</span>
        </div>
        <div className="flex justify-between pl-2">
          <span>Price</span>
          <span>Qty</span>
        </div>
      </div>

      {/* Order Book Entries */}
      <div className="flex-1 overflow-y-auto">
        <div className="grid grid-cols-2">
          {/* Asks (Sell orders) - Left side */}
          <div className="pr-1">
            {orderBook.asks.map((entry, i) => (
              <div
                key={`ask-${i}`}
                className="relative flex justify-between items-center px-2 py-0.5 text-xs font-mono"
              >
                {/* Depth bar - red for asks */}
                <div
                  className="absolute right-0 top-0 bottom-0 bg-destructive/30"
                  style={{ width: `${entry.depth}%` }}
                />
                <span className="relative text-destructive">{entry.price.toLocaleString()}</span>
                <span className="relative text-foreground">{entry.qty.toFixed(4)}</span>
              </div>
            ))}
          </div>

          {/* Bids (Buy orders) - Right side */}
          <div className="pl-1">
            {orderBook.bids.map((entry, i) => (
              <div
                key={`bid-${i}`}
                className="relative flex justify-between items-center px-2 py-0.5 text-xs font-mono"
              >
                {/* Depth bar - green for bids */}
                <div className="absolute left-0 top-0 bottom-0 bg-primary/30" style={{ width: `${entry.depth}%` }} />
                <span className="relative text-primary">{entry.price.toLocaleString()}</span>
                <span className="relative text-foreground">{entry.qty.toFixed(4)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom controls */}
      <div className="flex items-center justify-between px-2 py-2 border-t border-border">
        <div className="flex gap-1">
          <button className="p-1 hover:bg-accent rounded">
            <div className="grid grid-cols-4 gap-0.5">
              {[...Array(16)].map((_, i) => (
                <div key={i} className="w-1 h-1 bg-primary rounded-sm" />
              ))}
            </div>
          </button>
          <button className="p-1 hover:bg-accent rounded">
            <div className="grid grid-cols-4 gap-0.5">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="w-1 h-2 bg-muted-foreground rounded-sm" />
              ))}
            </div>
          </button>
          <button className="p-1 hover:bg-accent rounded">
            <div className="grid grid-cols-4 gap-0.5">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="w-1 h-3 bg-muted-foreground rounded-sm" />
              ))}
            </div>
          </button>
        </div>
        <div className="flex gap-2">
          <select className="bg-secondary text-foreground text-xs px-2 py-1 rounded border border-border">
            <option>BTC</option>
          </select>
          <select className="bg-secondary text-foreground text-xs px-2 py-1 rounded border border-border">
            <option>1</option>
          </select>
        </div>
      </div>
    </div>
  )
}
