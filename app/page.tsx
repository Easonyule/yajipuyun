"use client"

import Image from "next/image"
import Link from "next/link"
import { Shirt } from "lucide-react"
import { MiniAppLayout } from "@/components/mini-app-layout"
import { ActivityCard } from "@/components/activity-card"
import { mockHomeConfig, mockActivities } from "@/lib/mock-data"

// 金刚区图标组件
function QuickEntryIcon({ type }: { type: string }) {
  const iconClass = "w-6 h-6 text-primary"
  
  switch(type) {
    case 'female':
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="8" r="5" />
          <path d="M12 13v8M9 18h6" />
        </svg>
      )
    case 'male':
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="10" cy="14" r="5" />
          <path d="M14.5 9.5L19 5M19 5h-4M19 5v4" />
        </svg>
      )
    case 'about':
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8h.01" strokeWidth="2" strokeLinecap="round" />
          <path d="M11 12h1v4h1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'gift':
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="8" width="18" height="14" rx="2" />
          <path d="M12 8V22M3 12h18" />
          <path d="M12 8c-2-2-4-3-4-5a2 2 0 114 0c0 2-2 3-4 5z" />
          <path d="M12 8c2-2 4-3 4-5a2 2 0 10-4 0c0 2 2 3 4 5z" />
        </svg>
      )
    default:
      return <Shirt className={iconClass} />
  }
}

export default function HomePage() {
  const config = mockHomeConfig

  return (
    <MiniAppLayout>
      {/* 顶部品牌视觉区 */}
      <section className="relative h-[280px]">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E5%93%81%E7%89%8C%E4%B8%BB%E8%89%B2%E8%B0%83-ar3Ioi92xZvfAHodV2t6HjRzMnoCbI.png"
          alt="雅集璞韵"
          fill
          className="object-cover"
          priority
        />
      </section>

      {/* 金刚区四宫格 */}
      <section className="px-4 -mt-8 relative z-20">
        <div className="bg-card rounded-xl shadow-md p-4 grid grid-cols-4 gap-2">
          {config.quickEntries.map((entry) => (
            <Link
              key={entry.label}
              href={entry.path + (entry.params ? `?${new URLSearchParams(entry.params).toString()}` : '')}
              className="flex flex-col items-center gap-2 py-2 hover:bg-accent/5 rounded-lg transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <QuickEntryIcon type={entry.icon} />
              </div>
              <span className="text-xs text-foreground">{entry.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 活动推荐区 */}
      <section className="px-4 mt-6 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-medium text-foreground">雅集活动</h2>
          <Link href="/community?tab=activities" className="text-xs text-muted-foreground">
            查看全部
          </Link>
        </div>
        <div className="space-y-3">
          {mockActivities.filter(a => a.status !== 'ended').slice(0, 2).map((activity) => (
            <ActivityCard key={activity.activityId} activity={activity} />
          ))}
        </div>
      </section>

      {/* 悬浮定制按钮 */}
      <Link
        href="/custom"
        className="fixed bottom-20 right-4 z-40 flex items-center gap-2 bg-accent text-accent-foreground px-5 py-3 rounded-full shadow-lg hover:shadow-xl transition-shadow"
      >
        <Shirt className="w-5 h-5" />
        <span className="text-sm font-medium">立即定制</span>
      </Link>
    </MiniAppLayout>
  )
}
