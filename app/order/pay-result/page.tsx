"use client"

import { Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { CheckCircle2, XCircle, Ruler, FileText, Home } from "lucide-react"
import { MiniAppLayout } from "@/components/mini-app-layout"
import { Button } from "@/components/ui/button"

function PayResultContent() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get("orderId") || "o_001"
  const payResult = searchParams.get("payResult") || "success"
  const orderType = searchParams.get("orderType") || "ready_to_wear"

  const isSuccess = payResult === "success"
  const isCustomOrder = orderType === "semi_custom" || orderType === "full_custom"

  if (isSuccess) {
    return (
      <MiniAppLayout showTabBar={false}>
        <div className="min-h-screen flex flex-col items-center justify-center px-4 -mt-12">
          {/* 成功图标 */}
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6">
            <CheckCircle2 className="w-12 h-12 text-green-600" />
          </div>

          <h1 className="text-xl font-semibold text-foreground mb-2">支付成功</h1>
          <p className="text-muted-foreground text-sm mb-1">订单编号：YJPY{Date.now().toString().slice(-10)}</p>
          <p className="text-primary font-semibold text-lg mb-8">¥5,699</p>

          {/* 定制订单：提交尺寸提示 */}
          {isCustomOrder ? (
            <div className="w-full max-w-sm bg-amber-50 rounded-lg p-4 mb-6">
              <div className="flex items-start gap-3">
                <Ruler className="w-5 h-5 text-amber-600 mt-0.5" />
                <div>
                  <p className="font-medium text-amber-800">下一步：提交尺寸</p>
                  <p className="text-sm text-amber-700 mt-1">
                    请尽快提交您的身材尺寸，以便我们开始为您制作专属服装。
                  </p>
                </div>
              </div>
            </div>
          ) : (
            /* 成衣订单：直接制作提示 */
            <div className="w-full max-w-sm bg-primary/5 rounded-lg p-4 mb-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">订单已进入制作流程</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    我们将按成衣尺码为您制作，完成后安排发货，请耐心等待。
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 操作按钮 */}
          <div className="w-full max-w-sm space-y-3">
            {isCustomOrder ? (
              <>
                <Button asChild className="w-full" size="lg">
                  <Link href={`/measure?orderId=${orderId}`}>
                    <Ruler className="w-5 h-5 mr-2" />
                    立即去上传尺寸
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full" size="lg">
                  <Link href={`/order/${orderId}`}>
                    <FileText className="w-5 h-5 mr-2" />
                    查看订单
                  </Link>
                </Button>
              </>
            ) : (
              <>
                <Button asChild className="w-full" size="lg">
                  <Link href={`/order/${orderId}`}>
                    <FileText className="w-5 h-5 mr-2" />
                    查看订单
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full" size="lg">
                  <Link href="/">
                    <Home className="w-5 h-5 mr-2" />
                    返回首页
                  </Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </MiniAppLayout>
    )
  }

  // 支付失败
  return (
    <MiniAppLayout showTabBar={false}>
      <div className="min-h-screen flex flex-col items-center justify-center px-4 -mt-12">
        {/* 失败图标 */}
        <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mb-6">
          <XCircle className="w-12 h-12 text-red-600" />
        </div>

        <h1 className="text-xl font-semibold text-foreground mb-2">支付失败</h1>
        <p className="text-muted-foreground text-sm mb-8">请检查支付方式后重试</p>

        {/* 操作按钮 */}
        <div className="w-full max-w-sm space-y-3">
          <Button asChild className="w-full" size="lg">
            <Link href={`/order/confirm?orderId=${orderId}`}>
              重新支付
            </Link>
          </Button>
          <Button asChild variant="outline" className="w-full" size="lg">
            <Link href={`/order/${orderId}`}>
              查看订单
            </Link>
          </Button>
        </div>
      </div>
    </MiniAppLayout>
  )
}

export default function PayResultPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen">加载中...</div>}>
      <PayResultContent />
    </Suspense>
  )
}
