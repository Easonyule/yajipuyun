"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Gift, Clock, CheckCircle, XCircle, Package, ChevronRight } from "lucide-react"
import { MiniAppLayout } from "@/components/mini-app-layout"
import { PageHeader } from "@/components/page-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// 礼品订单状态
type GiftOrderStatus = "pending" | "claimed" | "expired" | "shipped"

interface GiftOrder {
  orderId: string
  productName: string
  productImage: string
  recipientName: string
  recipientPhone: string
  status: GiftOrderStatus
  createTime: string
  claimTime?: string
  message: string
  price: number
}

// Mock 礼品订单数据
const mockGiftOrders: GiftOrder[] = [
  {
    orderId: "gift_001",
    productName: "墨绿刺绣旗袍",
    productImage: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=300&h=400&fit=crop",
    recipientName: "李女士",
    recipientPhone: "139****6666",
    status: "claimed",
    createTime: "2026-03-28 14:30",
    claimTime: "2026-03-29 10:15",
    message: "祝你生日快乐，愿这件旗袍为你增添优雅气质",
    price: 2980
  },
  {
    orderId: "gift_002",
    productName: "红色香云纱旗袍",
    productImage: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=300&h=400&fit=crop",
    recipientName: "王小姐",
    recipientPhone: "138****8888",
    status: "pending",
    createTime: "2026-03-31 16:00",
    message: "新婚快乐，百年好合",
    price: 3680
  },
  {
    orderId: "gift_003",
    productName: "藏蓝中山装",
    productImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop",
    recipientName: "张先生",
    recipientPhone: "137****5555",
    status: "shipped",
    createTime: "2026-03-25 09:00",
    claimTime: "2026-03-26 11:30",
    message: "父亲节快乐，感谢您的养育之恩",
    price: 2280
  },
  {
    orderId: "gift_004",
    productName: "粉色蕾丝旗袍",
    productImage: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=300&h=400&fit=crop",
    recipientName: "赵女士",
    recipientPhone: "136****4444",
    status: "expired",
    createTime: "2026-02-14 12:00",
    message: "情人节快乐",
    price: 1980
  }
]

const tabs = [
  { key: "all", label: "全部" },
  { key: "pending", label: "待领取" },
  { key: "claimed", label: "已领取" },
  { key: "shipped", label: "已发货" },
  { key: "expired", label: "已过期" }
]

const statusConfig: Record<GiftOrderStatus, { label: string; icon: typeof Clock; className: string }> = {
  pending: { label: "待领取", icon: Clock, className: "bg-amber-100 text-amber-700" },
  claimed: { label: "已领取", icon: CheckCircle, className: "bg-green-100 text-green-700" },
  shipped: { label: "已发货", icon: Package, className: "bg-blue-100 text-blue-700" },
  expired: { label: "已过期", icon: XCircle, className: "bg-gray-100 text-gray-500" }
}

export default function GiftOrdersPage() {
  const [activeTab, setActiveTab] = useState("all")

  const filteredOrders = activeTab === "all" 
    ? mockGiftOrders 
    : mockGiftOrders.filter(order => order.status === activeTab)

  return (
    <MiniAppLayout showTabBar={false}>
      <PageHeader title="礼品订单" backHref="/profile" />
      
      {/* Tab 切换 */}
      <div className="sticky top-12 z-30 bg-background border-b border-border">
        <div className="flex overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                "flex-shrink-0 px-4 py-3 text-sm font-medium transition-colors relative",
                activeTab === tab.key
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {tab.label}
              {activeTab === tab.key && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-primary rounded-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* 订单列表 */}
      <div className="p-4 space-y-4 pb-20">
        {filteredOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Gift className="w-16 h-16 text-muted-foreground/30 mb-4" />
            <p className="text-muted-foreground">暂无礼品订单</p>
            <Link href="/gift/intro">
              <Button variant="outline" className="mt-4">
                去送礼
              </Button>
            </Link>
          </div>
        ) : (
          filteredOrders.map((order) => {
            const status = statusConfig[order.status]
            const StatusIcon = status.icon
            
            return (
              <div 
                key={order.orderId}
                className="bg-card rounded-lg border border-border overflow-hidden"
              >
                {/* 订单头部 */}
                <div className="flex items-center justify-between px-4 py-3 bg-muted/30 border-b border-border">
                  <div className="flex items-center gap-2">
                    <Gift className="w-4 h-4 text-primary" />
                    <span className="text-sm text-muted-foreground">
                      送给 {order.recipientName}
                    </span>
                  </div>
                  <Badge variant="secondary" className={cn("text-xs", status.className)}>
                    <StatusIcon className="w-3 h-3 mr-1" />
                    {status.label}
                  </Badge>
                </div>

                {/* 商品信息 */}
                <div className="p-4">
                  <div className="flex gap-3">
                    {order.productImage && (
                      <div className="relative w-20 h-24 rounded-lg overflow-hidden shrink-0 bg-muted">
                        <Image
                          src={order.productImage}
                          alt={order.productName}
                          fill
                          className="object-cover"
                          loading="eager"
                        />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-foreground line-clamp-1">
                        {order.productName}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                        {order.message}
                      </p>
                      <p className="text-primary font-medium mt-2">
                        ¥{order.price.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* 时间信息 */}
                  <div className="mt-3 pt-3 border-t border-border text-xs text-muted-foreground space-y-1">
                    <div className="flex justify-between">
                      <span>下单时间</span>
                      <span>{order.createTime}</span>
                    </div>
                    {order.claimTime && (
                      <div className="flex justify-between">
                        <span>领取时间</span>
                        <span>{order.claimTime}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* 操作按钮 */}
                <div className="px-4 pb-4 flex justify-end gap-2">
                  {order.status === "pending" && (
                    <>
                      <Button variant="outline" size="sm">
                        提醒领取
                      </Button>
                      <Button variant="outline" size="sm">
                        复制链接
                      </Button>
                    </>
                  )}
                  {order.status === "shipped" && (
                    <Button variant="outline" size="sm">
                      查看物流
                    </Button>
                  )}
                  <Link href={`/gift/orders/${order.orderId}`}>
                    <Button variant="ghost" size="sm" className="text-muted-foreground">
                      详情
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Link>
                </div>
              </div>
            )
          })
        )}
      </div>
    </MiniAppLayout>
  )
}
