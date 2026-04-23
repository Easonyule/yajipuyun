"use client"

import { memo } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, ShoppingCart, Users, User } from "lucide-react"
import { cn } from "@/lib/utils"

// 雅字图标组件 - 核心功能，特别突出
function YaIcon({ className, isActive }: { className?: string; isActive?: boolean }) {
  return (
    <div className={cn(
      "w-12 h-12 -mt-4 rounded-full flex items-center justify-center font-serif text-2xl font-bold shadow-lg border-2 border-background",
      isActive 
        ? "bg-primary text-primary-foreground" 
        : "bg-primary/80 text-primary-foreground"
    )}>
      雅
    </div>
  )
}

const tabs = [
  { href: "/", icon: Home, label: "首页" },
  { href: "/community", icon: Users, label: "社区" },
  { href: "/custom", icon: YaIcon, label: "定制" },
  { href: "/cart", icon: ShoppingCart, label: "购物车" },
  { href: "/profile", icon: User, label: "我的" },
]

export const TabBar = memo(function TabBar() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg z-50 bg-card border-t border-border safe-area-inset-bottom">
      <div className="flex items-center justify-around h-14">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href || 
            (tab.href !== "/" && pathname.startsWith(tab.href))
          
          return (
            <Link
              key={tab.href}
              href={tab.href}
              prefetch={true}
              className={cn(
                "flex flex-col items-center justify-center flex-1 h-full gap-0.5 transition-colors active:scale-95",
                isActive 
                  ? "text-primary" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {tab.icon === YaIcon ? (
                <YaIcon isActive={isActive} />
              ) : (
                <tab.icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
              )}
              <span className="text-[10px] font-medium">{tab.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
})
