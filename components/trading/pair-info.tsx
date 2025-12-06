"use client"

import { currentPair } from "@/lib/mock-data"
import { ChevronDown } from "lucide-react"

interface PairInfoProps {
  compact?: boolean
}

export function PairInfo({ compact = false }: PairInfoProps) {
  if (compact) {
    return (
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-sm">
            ₿
          </div>
          <span className="font-semibold text-lg">
            {currentPair.base}-{currentPair.quote}
          </span>
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-lg">{currentPair.markPrice.toLocaleString()}.4</span>
          <span className="text-primary text-sm">
            +{currentPair.change24h.toLocaleString()} / +{currentPair.changePercent24h}%
          </span>
        </div>
        <button className="w-10 h-10 rounded-lg border border-border flex items-center justify-center">
          <ChevronDown className="w-5 h-5" />
        </button>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-6 px-4 py-3 border-b border-border">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-xs">
          ₿
        </div>
        <span className="font-semibold">
          {currentPair.base}-{currentPair.quote}
        </span>
        <ChevronDown className="w-4 h-4 text-muted-foreground" />
      </div>

      <div className="flex items-center gap-8 text-sm">
        <div>
          <div className="text-muted-foreground text-xs">Mark / Oracle</div>
          <div className="font-mono">
            {currentPair.markPrice.toLocaleString()} / {currentPair.oraclePrice.toLocaleString()}
          </div>
        </div>
        <div>
          <div className="text-muted-foreground text-xs">24h Change</div>
          <div className="text-primary font-mono">
            +{currentPair.change24h.toLocaleString()} / +{currentPair.changePercent24h}%
          </div>
        </div>
        <div>
          <div className="text-muted-foreground text-xs">24h Volume</div>
          <div className="font-mono">${(currentPair.volume24h / 1e9).toFixed(2)}B</div>
        </div>
        <div>
          <div className="text-muted-foreground text-xs">Open Interest</div>
          <div className="font-mono">${currentPair.openInterest}T</div>
        </div>
        <div>
          <div className="text-muted-foreground text-xs">Funding/Countdown</div>
          <div className="font-mono">
            {currentPair.fundingRate}% / {currentPair.fundingCountdown}
          </div>
        </div>
      </div>
    </div>
  )
}
