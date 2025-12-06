"use client"

import { Settings, Globe, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="flex items-center justify-between px-4 py-2 border-b border-border bg-background">
      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-6">
        <span className="text-primary font-medium">Perps</span>
        <span className="text-muted-foreground hover:text-foreground cursor-pointer">Spots</span>
        <span className="text-muted-foreground hover:text-foreground cursor-pointer">Markets ▾</span>
        <span className="text-muted-foreground hover:text-foreground cursor-pointer">Portfolio</span>
        <span className="text-muted-foreground hover:text-foreground cursor-pointer flex items-center gap-1">
          <span className="text-primary">♦</span> Earn ▾
        </span>
      </nav>

      {/* Mobile - just logo */}
      <div className="md:hidden" />

      {/* Right side actions */}
      <div className="flex items-center gap-3">
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6">Connect</Button>
        <button className="text-muted-foreground hover:text-foreground p-2">
          <Globe className="w-5 h-5" />
        </button>
        <button className="text-muted-foreground hover:text-foreground p-2">
          <Settings className="w-5 h-5" />
        </button>
        <button className="md:hidden text-muted-foreground hover:text-foreground p-2">
          <Menu className="w-5 h-5" />
        </button>
      </div>
    </header>
  )
}
