"use client"

import { MiniAppLayout } from "@/components/mini-app-layout"
import { ActivityCard } from "@/components/activity-card"
import { mockActivities } from "@/lib/mock-data"

export default function CommunityPage() {
  return (
    <MiniAppLayout>
      <div className="min-h-screen bg-background pb-20">
        {/* 页面标题 */}
        <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-4">
          <h1 className="text-base font-semibold text-foreground">雅集活动</h1>
        </div>

        {/* 活动列表 */}
        <div className="p-4 space-y-4">
          {mockActivities.map((activity) => (
            <ActivityCard key={activity.activityId} activity={activity} />
          ))}
        </div>
      </div>
    </MiniAppLayout>
  )
}
