"use client"

// 订单列表页 - 使用 div + onClick 避免嵌套 a 标签
import { useState, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Image from "next/image"
import { MiniAppLayout } from "@/components/mini-app-layout"
import { PageHeader } from "@/components/page-header"
import { EmptyState } from "@/components/empty-state"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { mockOrders, orderStatusMap } from "@/lib/mock-data"

const statusTabs = [
  { key: "all", label: "全部" },
  { key: "pending_pay", label: "待付款" },
  { key: "pending_measure", label: "待提交尺寸" },
  { key: "in_production", label: "制作中" },
  { key: "shipped", label: "已发货" },
  { key: "completed", label: "已完成" },
]

// 计算待提交尺寸订单数量
const pendingMeasureCount = mockOrders.filter(o => o.status === "pending_measure").length

function OrderListContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const initialTab = searchParams.get("statusTab") || "all"
  const [activeTab, setActiveTab] = useState(initialTab)
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false)
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null)

  // 根据状态筛选订单
  const filteredOrders = activeTab === "all" 
    ? mockOrders 
    : mockOrders.filter(order => order.status === activeTab)

  // 获取订单操作按钮
  const getOrderActions = (status: string, orderId: string) => {
    switch (status) {
      case "pending_pay":
        return [{ label: "去支付", variant: "default" as const, action: () => router.push(`/order/confirm?orderId=${orderId}`) }]
      case "pending_measure":
        return [{ label: "去提交尺寸", variant: "default" as const, action: () => router.push(`/measure?orderId=${orderId}`) }]
      case "in_production":
        return [{ label: "查看进度", variant: "outline" as const, action: () => router.push(`/order/${orderId}`) }]
      case "shipped":
        return [
          { label: "查看物流", variant: "outline" as const, action: () => router.push(`/order/${orderId}?tab=logistics`) },
          { label: "确认收货", variant: "default" as const, action: () => {
            setSelectedOrderId(orderId)
            setConfirmDialogOpen(true)
          }}
        ]
      case "completed":
        return [{ label: "再次购买", variant: "outline" as const, action: () => router.push(`/product/${orderId}`) }]
      default:
        return []
    }
  }

  return (
    <MiniAppLayout showTabBar={false}>
      <PageHeader title="我的订单" backHref="/profile" />

      {/* 状态 Tab */}
      <div className="sticky top-12 z-30 bg-background border-b border-border overflow-x-auto">
        <div className="flex px-4 min-w-max">
          {statusTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-3 text-sm whitespace-nowrap transition-colors relative ${
                activeTab === tab.key 
                  ? "text-primary font-medium" 
                  : "text-muted-foreground"
              }`}
            >
              {tab.label}
              {/* 红点提醒 - 待提交尺寸 */}
              {tab.key === "pending_measure" && pendingMeasureCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-destructive text-destructive-foreground text-[10px] rounded-full flex items-center justify-center">
                  {pendingMeasureCount}
                </span>
              )}
              {activeTab === tab.key && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-primary rounded-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* 订单列表 */}
      <div className="px-4 py-4 space-y-4">
        {filteredOrders.length > 0 ? (
          filteredOrders.map((order) => {
            const statusInfo = orderStatusMap[order.status]
            const actions = getOrderActions(order.status, order.orderId)
            // 获取当前进度环节
            const currentProgress = order.progressNodes?.find(n => n.nodeStatus === "in_progress")
            const completedCount = order.progressNodes?.filter(n => n.nodeStatus === "completed").length || 0
            const totalCount = order.progressNodes?.length || 0

            return (
              <div
                key={order.orderId}
                role="button"
                tabIndex={0}
                onClick={() => router.push(`/order/${order.orderId}`)}
                onKeyDown={(e) => e.key === 'Enter' && router.push(`/order/${order.orderId}`)}
                className="block bg-card rounded-lg p-4 shadow-sm cursor-pointer hover:bg-muted/30 transition-colors"
              >
                {/* 订单头部 */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-muted-foreground">
                    订单号：{order.orderNo}
                  </span>
                  <span className={`text-sm font-medium ${statusInfo?.color || ""}`}>
                    {statusInfo?.label || order.status}
                  </span>
                </div>

                {/* 商品信息 */}
                <div className="flex gap-3">
                  <div className="relative w-20 h-24 flex-shrink-0 rounded-md overflow-hidden bg-muted">
                    <Image
                      src={order.productInfo.cover}
                      alt={order.productInfo.name}
                      fill
                      className="object-cover"
                      loading="eager"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm line-clamp-2">
                      {order.productInfo.name}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {order.productInfo.subTitle}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(order.createdAt).toLocaleDateString('zh-CN')}
                    </p>
                  </div>
                </div>

                {/* 当前进度环节 - 仅制作中订单显示 */}
                {order.status === "in_production" && currentProgress && (
                  <div className="mt-3 p-2.5 bg-primary/5 rounded-md border border-primary/10">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        <span className="text-xs text-primary font-medium">
                          {currentProgress.nodeName}
                        </span>
                      </div>
                      <span className="text-[10px] text-muted-foreground">
                        {completedCount}/{totalCount} 阶段
                      </span>
                    </div>
                    {currentProgress.description && (
                      <p className="text-[10px] text-muted-foreground mt-1 ml-4">
                        {currentProgress.description}
                      </p>
                    )}
                  </div>
                )}

                {/* 订单底部 */}
                <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
                  <div>
                    <span className="text-sm text-muted-foreground">实付</span>
                    <span className="text-primary font-semibold ml-2">
                      ¥{order.amount.payAmount}
                    </span>
                  </div>
                  
                  {actions.length > 0 && (
                    <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                      {actions.map((action, idx) => (
                        <Button
                          key={idx}
                          variant={action.variant}
                          size="sm"
                          onClick={action.action}
                        >
                          {action.label}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )
          })
        ) : (
          <EmptyState 
            type="order"
            actionLabel="去逛逛"
            actionHref="/"
          />
        )}
      </div>

      {/* 确认收货弹窗 */}
      <Dialog open={confirmDialogOpen} onOpenChange={setConfirmDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>确认收货</DialogTitle>
            <DialogDescription>
              确认已收到商品？确认后订单将完成，无法再申请售后。
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex gap-2">
            <Button variant="outline" onClick={() => setConfirmDialogOpen(false)}>
              取消
            </Button>
            <Button onClick={() => {
              // 这里实际项目中会调用 API 确认收货
              setConfirmDialogOpen(false)
              setSelectedOrderId(null)
              // 跳转到订单详情或刷新列表
              if (selectedOrderId) {
                router.push(`/order/${selectedOrderId}`)
              }
            }}>
              确认收货
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </MiniAppLayout>
  )
}

export default function OrderListPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen">加载中...</div>}>
      <OrderListContent />
    </Suspense>
  )
}
