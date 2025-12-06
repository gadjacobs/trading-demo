"use client"

import { useState } from "react"
import { balanceTabs, balanceColumns } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

export function BalancesTabs() {
  const [activeTab, setActiveTab] = useState("balances")

  return (
    <div className="border-t border-border bg-card">
      {/* Tab Headers */}
      <div className="flex items-center justify-between border-b border-border">
        <div className="flex overflow-x-auto">
          {balanceTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "px-4 py-3 text-sm whitespace-nowrap border-b-2 transition-colors",
                activeTab === tab.id
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {tab.label}
              {tab.count !== null && ` (${tab.count})`}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 px-4">
          <button className="text-sm text-muted-foreground hover:text-foreground">Filter ▾</button>
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <input type="checkbox" className="rounded" />
            Hide small balances
          </label>
        </div>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-9 gap-4 px-4 py-2 text-xs text-muted-foreground border-b border-border">
        {balanceColumns.map((col) => (
          <span key={col}>{col}</span>
        ))}
      </div>

      {/* Empty State */}
      <div className="h-32 flex items-center justify-center text-muted-foreground text-sm">No data</div>
    </div>
  )
}
