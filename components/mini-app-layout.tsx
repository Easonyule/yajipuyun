"use client"

import { memo } from "react"
import { TabBar } from "./tab-bar"

interface MiniAppLayoutProps {
  children: React.ReactNode
  showTabBar?: boolean
  className?: string
}

export const MiniAppLayout = memo(function MiniAppLayout({ 
  children, 
  showTabBar = true,
  className = ""
}: MiniAppLayoutProps) {
  return (
    <div className="min-h-screen max-w-lg mx-auto bg-background relative">
      <main className={`${showTabBar ? "pb-16" : ""} ${className}`}>
        {children}
      </main>
      {showTabBar && <TabBar />}
    </div>
  )
})
