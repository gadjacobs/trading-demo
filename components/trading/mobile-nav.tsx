"use client"

import { BarChart3, LineChart, User } from "lucide-react"
import { cn } from "@/lib/utils"

interface MobileNavProps {
  activeTab: "market" | "trade" | "portfolio"
  onTabChange: (tab: "market" | "trade" | "portfolio") => void
}

export function MobileNav({ activeTab, onTabChange }: MobileNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border flex items-center justify-around py-3 px-4 md:hidden z-50">
      <button
        onClick={() => onTabChange("market")}
        className={cn(
          "flex flex-col items-center gap-1 px-6 py-2 rounded-full transition-colors",
          activeTab === "market" ? "text-foreground" : "text-muted-foreground",
        )}
      >
        <BarChart3 className="w-5 h-5" />
        <span className="text-xs">Market</span>
      </button>

      <button
        onClick={() => onTabChange("trade")}
        className={cn(
          "flex flex-col items-center gap-1 px-6 py-2 rounded-full transition-colors",
          activeTab === "trade" ? "bg-secondary text-primary" : "text-muted-foreground",
        )}
      >
        <LineChart className="w-5 h-5" />
        <span className="text-xs">Trade</span>
      </button>

      <button
        onClick={() => onTabChange("portfolio")}
        className={cn(
          "flex flex-col items-center gap-1 px-6 py-2 rounded-full transition-colors",
          activeTab === "portfolio" ? "text-foreground" : "text-muted-foreground",
        )}
      >
        <User className="w-5 h-5" />
        <span className="text-xs">Portfolio</span>
      </button>
    </nav>
  )
}
