"use client"

import { useState } from "react"
import { use } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { MiniAppLayout } from "@/components/mini-app-layout"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogDescription,
  DialogFooter 
} from "@/components/ui/dialog"
import { MapPin, Calendar, Users, Clock, CheckCircle2, Share2 } from "lucide-react"
import { mockActivities } from "@/lib/mock-data"

const statusConfig = {
  upcoming: { label: '即将开始', className: 'bg-blue-500 text-white' },
  ongoing: { label: '进行中', className: 'bg-green-500 text-white' },
  ended: { label: '已结束', className: 'bg-muted text-muted-foreground' }
}

export default function ActivityDetailPage({ params }: { params: Promise<{ activityId: string }> }) {
  const { activityId } = use(params)
  const router = useRouter()
  const [showApplyDialog, setShowApplyDialog] = useState(false)
  const [applied, setApplied] = useState(false)

  // 根据 activityId 查找活动
  const activity = mockActivities.find(a => a.activityId === activityId)

  if (!activity) {
    return (
    <MiniAppLayout showTabBar={false}>
      <PageHeader title="活动详情" backHref="/community" />
        <div className="flex-1 flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <p className="text-muted-foreground">活动不存在</p>
            <Button 
              variant="link" 
              onClick={() => router.back()}
              className="mt-2"
            >
              返回上一页
            </Button>
          </div>
        </div>
      </MiniAppLayout>
    )
  }

  const status = statusConfig[activity.status]
  const isFull = activity.signedCount >= activity.quota
  const canApply = activity.canApply && !isFull && activity.status !== 'ended'

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    })
  }

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const handleApply = () => {
    setApplied(true)
    setShowApplyDialog(false)
  }

  return (
    <MiniAppLayout showTabBar={false} className="pb-24">
      <PageHeader 
        title="活动详情" 
        backHref="/community"
        rightContent={
          <button className="p-2">
            <Share2 className="w-5 h-5 text-foreground" />
          </button>
        }
      />

      {/* 活动封面 */}
      <div className="relative aspect-[16/9] bg-muted">
        <Image
          src={activity.cover}
          alt={activity.title}
          fill
          className="object-cover"
          priority
        />
        <Badge className={`absolute top-4 right-4 ${status.className}`}>
          {status.label}
        </Badge>
      </div>

      {/* 活动信息 */}
      <div className="p-4">
        <h1 className="text-xl font-serif font-semibold text-foreground">
          {activity.title}
        </h1>

        <div className="mt-4 space-y-3">
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">
                {formatDate(activity.startTime)}
              </p>
              <p className="text-xs text-muted-foreground">
                {formatTime(activity.startTime)} 开始
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">
                {activity.city}
              </p>
              <p className="text-xs text-muted-foreground">
                具体地址将在报名成功后通知
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Users className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">
                {activity.signedCount}/{activity.quota} 人已报名
              </p>
              <div className="mt-1 w-40 h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary rounded-full transition-all"
                  style={{ width: `${(activity.signedCount / activity.quota) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* 活动介绍 */}
        <div className="mt-6">
          <h2 className="text-base font-medium text-foreground mb-2">活动介绍</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {activity.description}
          </p>
        </div>

        {/* 活动亮点 */}
        <div className="mt-6">
          <h2 className="text-base font-medium text-foreground mb-3">活动亮点</h2>
          <div className="space-y-2">
            {['专业摄影师跟拍', '精美茶点供应', '定制伴手礼'].map((highlight, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span className="text-sm text-foreground">{highlight}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 报名须知 */}
        <div className="mt-6">
          <h2 className="text-base font-medium text-foreground mb-2">报名须知</h2>
          <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
            <li>请提前15分钟到达活动现场</li>
            <li>建议穿着旗袍或东方风格服饰</li>
            <li>活动开始前24小时可免费取消</li>
          </ul>
        </div>
      </div>

      {/* 底部报名栏 */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg bg-card border-t border-border p-4">
        <div className="flex items-center gap-4">
          <div className="flex-1">
            {applied ? (
              <p className="text-sm text-primary font-medium flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" />
                已报名成功
              </p>
            ) : isFull ? (
              <p className="text-sm text-muted-foreground">名额已满</p>
            ) : activity.status === 'ended' ? (
              <p className="text-sm text-muted-foreground">活动已结束</p>
            ) : (
              <p className="text-sm text-muted-foreground">
                剩余 {activity.quota - activity.signedCount} 个名额
              </p>
            )}
          </div>
          <Button 
            size="lg"
            disabled={!canApply || applied}
            onClick={() => setShowApplyDialog(true)}
            className="px-8"
          >
            {applied ? '已报名' : canApply ? '立即报名' : '无法报名'}
          </Button>
        </div>
      </div>

      {/* 报名确认弹窗 */}
      <Dialog open={showApplyDialog} onOpenChange={setShowApplyDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>确认报名</DialogTitle>
            <DialogDescription>
              请确认您要报名参加此活动
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm text-foreground font-medium">{activity.title}</p>
            <p className="text-xs text-muted-foreground mt-1">
              {formatDate(activity.startTime)} · {activity.city}
            </p>
          </div>
          <DialogFooter className="flex gap-2">
            <Button variant="outline" onClick={() => setShowApplyDialog(false)}>
              取消
            </Button>
            <Button onClick={handleApply}>
              确认报名
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </MiniAppLayout>
  )
}
