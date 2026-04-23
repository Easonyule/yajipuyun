"use client"

import Image from "next/image"
import Link from "next/link"
import type { Activity } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar, Users } from "lucide-react"

interface ActivityCardProps {
  activity: Activity
  className?: string
}

const statusConfig = {
  upcoming: { label: '即将开始', className: 'bg-blue-500' },
  ongoing: { label: '进行中', className: 'bg-green-500' },
  ended: { label: '已结束', className: 'bg-muted-foreground' }
}

export function ActivityCard({ activity, className = "" }: ActivityCardProps) {
  const formattedDate = new Date(activity.startTime).toLocaleDateString('zh-CN', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })

  const status = statusConfig[activity.status]

  return (
    <Link 
      href={`/activity/${activity.activityId}`}
      className={`block bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow ${className}`}
    >
      <div className="relative aspect-[16/9] bg-muted">
        {activity.cover && (
          <Image
            src={activity.cover}
            alt={activity.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            loading="eager"
          />
        )}
        <Badge 
          className={`absolute top-2 right-2 text-[10px] text-white ${status.className}`}
        >
          {status.label}
        </Badge>
      </div>
      <div className="p-3">
        <h3 className="font-medium text-foreground line-clamp-1">
          {activity.title}
        </h3>
        <div className="mt-2 space-y-1">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="w-3 h-3" />
            <span>{activity.city}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Calendar className="w-3 h-3" />
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Users className="w-3 h-3" />
            <span>{activity.signedCount}/{activity.quota} 人已报名</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
