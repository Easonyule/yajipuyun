"use client"

import { use, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { MapPin, Phone, Copy, Truck, Headphones, CheckCircle2, Circle, Clock, ChevronDown, Palette } from "lucide-react"
import { MiniAppLayout } from "@/components/mini-app-layout"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { mockOrders, orderStatusMap } from "@/lib/mock-data"

export default function OrderDetailPage({ params }: { params: Promise<{ orderId: string }> }) {
  const resolvedParams = use(params)
  const order = mockOrders.find(o => o.orderId === resolvedParams.orderId) || mockOrders[0]
  const statusInfo = orderStatusMap[order.status]
  const [showCustomDetails, setShowCustomDetails] = useState(false)

  const isCustomOrder = order.orderType === "semi_custom" || order.orderType === "full_custom"

  // 获取底部操作按钮
  const getBottomActions = () => {
    switch (order.status) {
      case "pending_pay":
        return [
          { label: "取消订单", variant: "outline" as const, action: "cancel" },
          { label: "去支付", variant: "default" as const, action: "pay" }
        ]
      case "pending_measure":
        // 仅定制订单才有提交尺寸流程
        if (isCustomOrder) {
          return [
            { label: "联系客服", variant: "outline" as const, action: "service" },
            { label: "去提交尺寸", variant: "default" as const, action: "measure" }
          ]
        }
        return [
          { label: "联系客服", variant: "outline" as const, action: "service" }
        ]
      case "measure_reviewing":
        return [
          { label: "联系客服", variant: "outline" as const, action: "service" }
        ]
      case "in_production":
        return [
          { label: "联系客服", variant: "outline" as const, action: "service" }
        ]
      case "shipped":
        return [
          { label: "查看物流", variant: "outline" as const, action: "logistics" },
          { label: "确认收货", variant: "default" as const, action: "confirm" }
        ]
      case "completed":
        return [
          { label: "申请售后", variant: "outline" as const, action: "afterSale" },
          { label: "再次购买", variant: "default" as const, action: "rebuy" }
        ]
      default:
        return []
    }
  }

  const bottomActions = getBottomActions()

  return (
    <MiniAppLayout showTabBar={false}>
      <PageHeader title="订单详情" backHref="/order/list" />

      {/* 状态头部 */}
      <div className="px-4 py-6 bg-gradient-to-r from-primary/10 to-primary/5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
            {order.status === "completed" ? (
              <CheckCircle2 className="w-6 h-6 text-primary" />
            ) : order.status === "shipped" ? (
              <Truck className="w-6 h-6 text-primary" />
            ) : (
              <Clock className="w-6 h-6 text-primary" />
            )}
          </div>
          <div>
            <p className={`text-lg font-semibold ${statusInfo?.color || "text-foreground"}`}>
              {statusInfo?.label || order.status}
            </p>
            <p className="text-sm text-muted-foreground mt-0.5">
              {order.status === "pending_measure" && (
                isCustomOrder ? "请尽快提交尺寸，以便我们开始制作" : "订单已确认，正在安排生产"
              )}
              {order.status === "in_production" && (
                isCustomOrder ? "正在为您精心定制，请耐心等待" : "成衣制作中，请耐心等待"
              )}
              {order.status === "shipped" && "您的订单正在派送中"}
            </p>
          </div>
        </div>
      </div>

      {/* 商品信息 */}
      <div className="px-4 py-4 bg-card">
        <div className="flex gap-3">
          <Link 
            href={`/product/${order.productInfo.productId}`}
            className="relative w-20 h-24 flex-shrink-0 rounded-md overflow-hidden bg-muted"
          >
            <Image
              src={order.productInfo.cover}
              alt={order.productInfo.name}
              fill
              className="object-cover"
            />
          </Link>
          <div className="flex-1 min-w-0 flex flex-col justify-between">
            <div>
              <Link 
                href={`/product/${order.productInfo.productId}`}
                className="font-medium text-sm line-clamp-2 hover:text-primary"
              >
                {order.productInfo.name}
              </Link>
              <p className="text-xs text-muted-foreground mt-1">
                {order.productInfo.subTitle}
              </p>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-primary font-semibold">¥{order.amount.productAmount}</span>
              <span className="text-sm text-muted-foreground">x1</span>
            </div>
          </div>
        </div>
      </div>

      {/* 制作进度 */}
      {order.progressNodes.length > 0 && (
        <div className="mt-2 py-4 bg-card">
          <div className="flex items-center justify-between px-4 mb-4">
            <h3 className="font-medium">制作进度</h3>
            <span className="text-xs text-muted-foreground">
              {order.progressNodes.filter(n => n.nodeStatus === "completed").length}/{order.progressNodes.length} 阶段
            </span>
          </div>

          {order.orderType === "ready_to_wear" ? (
            /* 成衣订单：简洁三步卡片 */
            <div className="px-4 space-y-2">
              {order.progressNodes.map((node, idx) => {
                const isCompleted = node.nodeStatus === "completed"
                const isInProgress = node.nodeStatus === "in_progress"
                return (
                  <div
                    key={idx}
                    className={`flex items-center gap-4 p-3 rounded-xl border transition-colors ${
                      isInProgress
                        ? "border-primary/30 bg-primary/5"
                        : isCompleted
                        ? "border-border bg-muted/20"
                        : "border-border bg-background"
                    }`}
                  >
                    {/* 序号/状态图标 */}
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${
                      isCompleted
                        ? "bg-primary"
                        : isInProgress
                        ? "bg-primary/20 border-2 border-primary"
                        : "bg-muted border-2 border-border"
                    }`}>
                      {isCompleted ? (
                        <CheckCircle2 className="w-5 h-5 text-primary-foreground" />
                      ) : isInProgress ? (
                        <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                      ) : (
                        <span className="text-xs font-medium text-muted-foreground">{idx + 1}</span>
                      )}
                    </div>
                    {/* 内容 */}
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium ${
                        isInProgress ? "text-primary" : isCompleted ? "text-foreground" : "text-muted-foreground"
                      }`}>
                        {node.nodeName}
                      </p>
                      {isInProgress && node.description && (
                        <p className="text-xs text-muted-foreground mt-0.5">{node.description}</p>
                      )}
                      {isCompleted && node.completedAt && (
                        <p className="text-xs text-muted-foreground mt-0.5">
                          完成于 {new Date(node.completedAt).toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' })}
                        </p>
                      )}
                    </div>
                    {/* 状态标签 */}
                    {isInProgress && (
                      <span className="text-[11px] px-2 py-0.5 bg-primary/15 text-primary rounded-full flex-shrink-0">
                        进行中
                      </span>
                    )}
                    {isCompleted && (
                      <span className="text-[11px] px-2 py-0.5 bg-muted text-muted-foreground rounded-full flex-shrink-0">
                        已完成
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
          ) : (
            /* 定制订单：横向滚动进度条 */
            <>
              <div className="overflow-x-auto scrollbar-hide">
                <div className="flex items-start px-4 min-w-max pb-2">
                  {order.progressNodes.map((node, idx) => {
                    const isCompleted = node.nodeStatus === "completed"
                    const isInProgress = node.nodeStatus === "in_progress"
                    return (
                      <div key={idx} className="flex items-start">
                        <div className="flex flex-col items-center w-16">
                          {isCompleted ? (
                            <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                              <CheckCircle2 className="w-4 h-4 text-primary-foreground" />
                            </div>
                          ) : isInProgress ? (
                            <div className="w-6 h-6 rounded-full border-2 border-primary bg-primary/20 flex items-center justify-center flex-shrink-0">
                              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                            </div>
                          ) : (
                            <div className="w-6 h-6 rounded-full border-2 border-muted bg-background flex items-center justify-center flex-shrink-0">
                              <Circle className="w-3 h-3 text-muted-foreground" />
                            </div>
                          )}
                          <p className={`text-[10px] mt-2 text-center leading-tight ${
                            isCompleted ? "text-foreground" : isInProgress ? "text-primary font-medium" : "text-muted-foreground"
                          }`}>
                            {node.nodeName}
                          </p>
                          {isInProgress && (
                            <span className="text-[9px] mt-1 px-1 py-0.5 bg-primary/10 text-primary rounded">
                              进行中
                            </span>
                          )}
                          {isCompleted && node.completedAt && (
                            <p className="text-[9px] text-muted-foreground mt-1">
                              {new Date(node.completedAt).toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' })}
                            </p>
                          )}
                        </div>
                        {idx < order.progressNodes.length - 1 && (
                          <div className={`h-0.5 w-8 mt-3 flex-shrink-0 ${isCompleted ? "bg-primary" : "bg-muted"}`} />
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
              {/* 当前进度详情 */}
              {order.progressNodes.find(n => n.nodeStatus === "in_progress") && (
                <div className="mx-4 mt-3 p-3 bg-primary/5 rounded-lg border border-primary/20">
                  <p className="text-sm text-primary font-medium">
                    当前：{order.progressNodes.find(n => n.nodeStatus === "in_progress")?.nodeName}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {order.progressNodes.find(n => n.nodeStatus === "in_progress")?.description}
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* 定制详情 - 可展开 */}
      {order.customDetails && order.customDetails.length > 0 && (
        <div className="mt-2 bg-card">
          <button
            onClick={() => setShowCustomDetails(!showCustomDetails)}
            className="w-full px-4 py-4 flex items-center justify-between hover:bg-muted/30 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Palette className="w-5 h-5 text-primary" />
              <h3 className="font-medium">定制详情</h3>
            </div>
            <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform duration-200 ${
              showCustomDetails ? "rotate-180" : ""
            }`} />
          </button>
          
          {showCustomDetails && (
            <div className="px-4 pb-4 space-y-4">
              {order.customDetails.map((category, idx) => (
                <div key={idx} className="border border-border rounded-lg overflow-hidden">
                  <div className="px-3 py-2 bg-muted/30 border-b border-border">
                    <span className="text-sm font-medium">{category.category}</span>
                  </div>
                  <div className="divide-y divide-border">
                    {category.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="px-3 py-2.5 flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">{item.label}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{item.value}</span>
                          {item.priceDiff && item.priceDiff > 0 && (
                            <span className="text-xs text-primary">+¥{item.priceDiff}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              
              {/* 定制加价汇总 */}
              {(() => {
                const totalPriceDiff = order.customDetails.reduce((sum, cat) => 
                  sum + cat.items.reduce((catSum, item) => catSum + (item.priceDiff || 0), 0), 0
                )
                return totalPriceDiff > 0 ? (
                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    <span className="text-sm text-muted-foreground">定制加价合计</span>
                    <span className="text-sm font-medium text-primary">+¥{totalPriceDiff}</span>
                  </div>
                ) : null
              })()}
            </div>
          )}
        </div>
      )}

      {/* 收货地址 */}
      <div className="mt-2 px-4 py-4 bg-card">
        <h3 className="font-medium mb-3">收货地址</h3>
        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="font-medium">{order.addressInfo.name}</span>
              <span className="text-sm text-muted-foreground">{order.addressInfo.mobile}</span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              {order.addressInfo.province}{order.addressInfo.city}{order.addressInfo.district}{order.addressInfo.detail}
            </p>
          </div>
        </div>
      </div>

      {/* 支付信息 */}
      <div className="mt-2 px-4 py-4 bg-card">
        <h3 className="font-medium mb-3">支付信息</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">商品金额</span>
            <span>¥{order.amount.productAmount}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">运费</span>
            <span>{order.amount.shippingFee === 0 ? "免运费" : `¥${order.amount.shippingFee}`}</span>
          </div>
          {order.amount.discountAmount > 0 && (
            <div className="flex justify-between text-primary">
              <span>优惠</span>
              <span>-¥{order.amount.discountAmount}</span>
            </div>
          )}
          <div className="pt-2 mt-2 border-t border-border flex justify-between">
            <span className="font-medium">实付金额</span>
            <span className="text-lg font-semibold text-primary">¥{order.amount.payAmount}</span>
          </div>
        </div>
      </div>

      {/* 订单信息 */}
      <div className="mt-2 px-4 py-4 bg-card mb-20">
        <h3 className="font-medium mb-3">订单信息</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">订单编号</span>
            <div className="flex items-center gap-2">
              <span>{order.orderNo}</span>
              <button className="text-primary">
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">下单时间</span>
            <span>{new Date(order.createdAt).toLocaleString('zh-CN')}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">订单类型</span>
            <span>
              {order.orderType === "semi_custom" && "成衣半定制"}
              {order.orderType === "full_custom" && "自主定制"}
              {order.orderType === "ready_to_wear" && "标准成衣"}
            </span>
          </div>
        </div>
      </div>

      {/* 底部操作栏 */}
      {bottomActions.length > 0 && (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg z-50 bg-card border-t border-border safe-area-inset-bottom">
          <div className="flex items-center justify-end h-14 px-4 gap-3">
            {bottomActions.map((action, idx) => (
              <Button
                key={idx}
                variant={action.variant}
                asChild={action.action === "service" || action.action === "measure"}
              >
                {action.action === "service" ? (
                  <Link href="/service">
                    <Headphones className="w-4 h-4 mr-1" />
                    {action.label}
                  </Link>
                ) : action.action === "measure" ? (
                  <Link href={`/measure?orderId=${order.orderId}`}>
                    {action.label}
                  </Link>
                ) : (
                  action.label
                )}
              </Button>
            ))}
          </div>
        </div>
      )}
    </MiniAppLayout>
  )
}
