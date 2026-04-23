"use client"

import { Button } from "@/components/ui/button"
import { Package, ShoppingCart, FileText, AlertCircle } from "lucide-react"
import Link from "next/link"

interface EmptyStateProps {
  type?: "product" | "cart" | "order" | "content" | "error"
  title?: string
  description?: string
  actionLabel?: string
  actionHref?: string
  onAction?: () => void
}

const iconMap = {
  product: Package,
  cart: ShoppingCart,
  order: FileText,
  content: FileText,
  error: AlertCircle
}

const defaultContent = {
  product: {
    title: "暂无商品",
    description: "还没有找到相关商品"
  },
  cart: {
    title: "购物车是空的",
    description: "快去挑选心仪的商品吧"
  },
  order: {
    title: "暂无订单",
    description: "您还没有相关订单"
  },
  content: {
    title: "暂无内容",
    description: "敬请期待更多精彩内容"
  },
  error: {
    title: "出错了",
    description: "请稍后重试"
  }
}

export function EmptyState({ 
  type = "content",
  title,
  description,
  actionLabel,
  actionHref,
  onAction
}: EmptyStateProps) {
  const Icon = iconMap[type]
  const content = defaultContent[type]

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
        <Icon className="w-8 h-8 text-muted-foreground" />
      </div>
      <h3 className="font-medium text-foreground mb-1">
        {title || content.title}
      </h3>
      <p className="text-sm text-muted-foreground mb-6">
        {description || content.description}
      </p>
      {(actionLabel && actionHref) && (
        <Button asChild>
          <Link href={actionHref}>{actionLabel}</Link>
        </Button>
      )}
      {(actionLabel && onAction && !actionHref) && (
        <Button onClick={onAction}>{actionLabel}</Button>
      )}
    </div>
  )
}
