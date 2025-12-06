"use client"

import { useState } from "react"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { accountInfo } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

export function TradingPanel() {
  const [side, setSide] = useState<"long" | "short">("long")
  const [sliderValue, setSliderValue] = useState(25)
  const [tpslEnabled, setTpslEnabled] = useState(true)

  return (
    <div className="flex flex-col h-full bg-card">
      {/* Order Type Selectors */}
      <div className="flex items-center gap-2 p-3 border-b border-border">
        <select className="bg-secondary text-foreground text-sm px-3 py-1.5 rounded-full border border-border">
          <option>Cross</option>
          <option>Isolated</option>
        </select>
        <select className="bg-secondary text-foreground text-sm px-3 py-1.5 rounded-full border border-border">
          <option>5x</option>
          <option>10x</option>
          <option>20x</option>
        </select>
        <select className="bg-secondary text-foreground text-sm px-3 py-1.5 rounded-full border border-border flex-1">
          <option>Limit</option>
          <option>Market</option>
        </select>
      </div>

      {/* Long/Short Toggle */}
      <div className="flex p-3">
        <button
          onClick={() => setSide("long")}
          className={cn(
            "flex-1 py-2 rounded-full text-sm font-medium transition-colors",
            side === "long" ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground",
          )}
        >
          Long
        </button>
        <button
          onClick={() => setSide("short")}
          className={cn(
            "flex-1 py-2 rounded-full text-sm font-medium transition-colors",
            side === "short" ? "bg-destructive text-white" : "bg-secondary text-muted-foreground",
          )}
        >
          Short
        </button>
      </div>

      {/* Balance Info */}
      <div className="px-3 pb-3 text-sm">
        <div className="flex justify-between text-muted-foreground">
          <span>Available</span>
          <span className="text-foreground">{accountInfo.available.toLocaleString()} USDC</span>
        </div>
        <div className="flex justify-between text-muted-foreground mt-1">
          <span>Current Position</span>
          <span className="text-foreground">{accountInfo.currentPosition.toLocaleString()} USDC</span>
        </div>
      </div>

      {/* Input Fields */}
      <div className="px-3 space-y-3">
        <div className="bg-input rounded-lg p-3 flex justify-between items-center">
          <span className="text-muted-foreground">Price</span>
          <span className="text-muted-foreground text-sm">USDC</span>
        </div>

        <div className="bg-input rounded-lg p-3 flex justify-between items-center">
          <span className="text-muted-foreground">Size</span>
          <span className="text-muted-foreground text-sm">BTC</span>
        </div>

        <div className="bg-input rounded-lg p-3 flex justify-between items-center">
          <span className="text-foreground">0.00</span>
          <span className="text-muted-foreground text-sm">USDC</span>
        </div>
      </div>

      {/* Percentage Slider */}
      <div className="px-3 py-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <div className="h-1 bg-secondary rounded-full">
              <div className="h-1 bg-primary rounded-full" style={{ width: `${sliderValue}%` }} />
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 flex justify-between w-full">
              {[0, 25, 50, 75, 100].map((val) => (
                <button
                  key={val}
                  onClick={() => setSliderValue(val)}
                  className={cn(
                    "w-3 h-3 rounded-full border-2 transition-colors -ml-1.5",
                    sliderValue >= val ? "bg-primary border-primary" : "bg-background border-muted-foreground",
                  )}
                />
              ))}
            </div>
          </div>
          <span className="text-sm bg-secondary px-3 py-1 rounded-full min-w-[60px] text-center">{sliderValue} %</span>
        </div>
      </div>

      {/* TP/SL Options */}
      <div className="px-3 pb-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <div
                onClick={() => setTpslEnabled(!tpslEnabled)}
                className={cn(
                  "w-5 h-5 rounded flex items-center justify-center",
                  tpslEnabled ? "bg-primary" : "bg-secondary border border-border",
                )}
              >
                {tpslEnabled && <Check className="w-3 h-3 text-primary-foreground" />}
              </div>
              <span className="text-sm">TP/SL</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <div className="w-5 h-5 rounded-full border border-border" />
              <span className="text-sm text-muted-foreground">Reduce</span>
            </label>
          </div>
          <select className="bg-secondary text-foreground text-sm px-3 py-1 rounded-full border border-border">
            <option>GTC</option>
          </select>
        </div>

        {tpslEnabled && (
          <div className="space-y-2">
            <div className="flex gap-2">
              <div className="flex-1 bg-input rounded-lg p-2 flex justify-between items-center">
                <span className="text-muted-foreground text-sm">TP</span>
                <span className="text-muted-foreground text-xs">USDC</span>
              </div>
              <div className="bg-input rounded-lg p-2 flex justify-between items-center min-w-[80px]">
                <span className="text-muted-foreground text-sm">Gain</span>
                <span className="text-muted-foreground text-xs">%</span>
              </div>
            </div>
            <div className="flex gap-2">
              <div className="flex-1 bg-input rounded-lg p-2 flex justify-between items-center">
                <span className="text-muted-foreground text-sm">SL</span>
                <span className="text-muted-foreground text-xs">USDC</span>
              </div>
              <div className="bg-input rounded-lg p-2 flex justify-between items-center min-w-[80px]">
                <span className="text-muted-foreground text-sm">Loss</span>
                <span className="text-muted-foreground text-xs">%</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Connect Button */}
      <div className="px-3 pb-3">
        <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-full py-5">
          Connect
        </Button>
      </div>

      {/* Trade Info */}
      <div className="px-3 pb-3 text-sm space-y-1">
        <div className="flex justify-between">
          <span className="text-muted-foreground underline decoration-dotted">Liq. Price</span>
          <span>${accountInfo.liqPrice.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Est. Value</span>
          <span>${accountInfo.estValue.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Margin</span>
          <span>${accountInfo.margin.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Fees</span>
          <span>${accountInfo.fees.toLocaleString()}</span>
        </div>
      </div>

      {/* Deposit/Withdraw */}
      <div className="px-3 pb-3">
        <Button variant="outline" className="w-full rounded-full bg-transparent">
          Deposit
        </Button>
        <div className="flex gap-2 mt-2">
          <Button variant="secondary" className="flex-1 rounded-full text-sm">
            Perps ⇄ Spot
          </Button>
          <Button variant="secondary" className="flex-1 rounded-full text-sm">
            Withdraw
          </Button>
        </div>
      </div>

      {/* Account Equity */}
      <div className="px-3 pb-3 text-sm">
        <h4 className="font-medium mb-2">Account Equity</h4>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Spot</span>
          <span>${accountInfo.spotEquity.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Perps</span>
          <span>${accountInfo.perpsEquity.toLocaleString()}</span>
        </div>
      </div>

      {/* Perps Overview */}
      <div className="px-3 pb-3 text-sm">
        <h4 className="font-medium mb-2">Perps Overview</h4>
        <div className="space-y-1">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Balance</span>
            <span>${accountInfo.balance.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Unrealized PnL</span>
            <span>${accountInfo.unrealizedPnl.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Cross Margin Ratio</span>
            <span>${accountInfo.crossMarginRatio.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Maintenance Margin</span>
            <span>${accountInfo.maintenanceMargin.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Cross Account Leverage</span>
            <span>${accountInfo.crossAccountLeverage.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
