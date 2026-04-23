"use client"

import { useState, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { MapPin, ChevronRight, Ticket, Clock, Ruler, CheckCircle2 } from "lucide-react"
import { MiniAppLayout } from "@/components/mini-app-layout"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { mockProducts, mockCartItems } from "@/lib/mock-data"

// Mock 优惠券数据
const mockCoupons = [
  { id: "c1", name: "新人专享券", discount: 200, minAmount: 1000, valid: true },
  { id: "c2", name: "会员折扣券", discount: 300, minAmount: 3000, valid: true },
  { id: "c3", name: "满5000减500", discount: 500, minAmount: 5000, valid: false },
]

// Mock 地址
const mockAddress = {
  addressId: "addr_001",
  name: "张女士",
  mobile: "138****8888",
  province: "上海市",
  city: "上海市",
  district: "静安区",
  detail: "南京西路xxx号xxx室",
  isDefault: true
}

function OrderConfirmContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const sourceType = searchParams.get("sourceType") || "buy_now"
  const productId = searchParams.get("productId")

  const isCustomOrder = sourceType === "semi_custom" || sourceType === "full_custom"

  const [address, setAddress] = useState(mockAddress)
  const [selectedCoupon, setSelectedCoupon] = useState<string | null>(null)
  const [remark, setRemark] = useState("")
  const [couponSheetOpen, setCouponSheetOpen] = useState(false)

  // 获取商品信息
  const getOrderItems = () => {
    if (sourceType === "cart") {
      return mockCartItems.filter(item => item.selected).map(item => ({
        product: item.product,
        sku: item.sku,
        quantity: item.quantity
      }))
    }
    const product = mockProducts.find(p => p.productId === productId) || mockProducts[0]
    return [{
      product,
      sku: { skuId: "sku_001", size: "M", color: "墨绿", stock: 12, price: product.basePrice },
      quantity: 1
    }]
  }

  const orderItems = getOrderItems()

  // 计算价格
  const productAmount = orderItems.reduce((sum, item) => sum + item.sku.price * item.quantity, 0)
  const shippingFee = 0
  const selectedCouponData = mockCoupons.find(c => c.id === selectedCoupon)
  const discountAmount = selectedCouponData?.discount || 0
  const payAmount = productAmount + shippingFee - discountAmount

  // 预计工期（定制订单）
  const estimatedDays = sourceType === "semi_custom" || sourceType === "full_custom" 
    ? orderItems[0]?.product.estimatedDays || 15 
    : 0

  const handleSubmit = () => {
    // 模拟支付
    router.push(`/order/pay-result?orderId=o_new&payResult=success&orderType=${sourceType}`)
  }

  return (
    <MiniAppLayout showTabBar={false}>
      <PageHeader title={isCustomOrder ? "确认定制订单" : "确认订单"} backHref={isCustomOrder ? "/custom" : "/cart"} />

      {/* 定制订单流程提示 */}
      {isCustomOrder && (
        <div className="px-4 py-3 bg-primary/5 border-b border-primary/10">
          <p className="text-xs text-primary font-medium mb-2">定制订单流程</p>
          <div className="flex items-center gap-1">
            {["提交订单", "支付", "提交尺寸", "制作中", "发货"].map((s, i, arr) => (
              <div key={s} className="flex items-center gap-1">
                <div className={`text-[10px] px-2 py-0.5 rounded-full ${i === 0 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                  {s}
                </div>
                {i < arr.length - 1 && <ChevronRight className="w-3 h-3 text-muted-foreground flex-shrink-0" />}
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
            <Ruler className="w-3 h-3" />
            下单后将进入等待提交尺寸阶段，请在30天内完成尺寸提交
          </p>
        </div>
      )}

      {/* 收货地址 */}
      <Link 
        href="/address/list?selectMode=true"
        className="flex items-center gap-3 px-4 py-4 bg-card"
      >
        <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
        {address ? (
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-medium">{address.name}</span>
              <span className="text-sm text-muted-foreground">{address.mobile}</span>
            </div>
            <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
              {address.province}{address.city}{address.district}{address.detail}
            </p>
          </div>
        ) : (
          <div className="flex-1">
            <p className="text-muted-foreground">请添加收货地址</p>
          </div>
        )}
        <ChevronRight className="w-5 h-5 text-muted-foreground" />
      </Link>

      {/* 定制订单提示 */}
      {isCustomOrder && !address && (
        <div className="px-4 py-2 bg-amber-50 text-xs text-amber-800">
          定制订单可在尺寸确认后补充收货地址
        </div>
      )}

      {/* 商品信息 */}
      <div className="mt-2 px-4 py-4 bg-card">
        <h3 className="text-sm font-medium mb-3">商品信息</h3>
        <div className="space-y-3">
          {orderItems.map((item, idx) => (
            <div key={idx} className="flex gap-3">
              <div className="relative w-20 h-24 flex-shrink-0 rounded-md overflow-hidden bg-muted">
                <Image
                  src={item.product.cover}
                  alt={item.product.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <p className="font-medium text-sm line-clamp-1">{item.product.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {item.sku.color} / {item.sku.size}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-primary font-semibold">¥{item.sku.price}</span>
                  <span className="text-sm text-muted-foreground">x{item.quantity}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 配送与工期 */}
      {estimatedDays > 0 && (
        <div className="mt-2 px-4 py-3 bg-card flex items-center gap-2">
          <Clock className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">预计制作工期</span>
          <span className="text-sm ml-auto">{estimatedDays} 天</span>
        </div>
      )}

      {/* 优惠券 */}
      <Sheet open={couponSheetOpen} onOpenChange={setCouponSheetOpen}>
        <SheetTrigger asChild>
          <div className="mt-2 px-4 py-3 bg-card flex items-center justify-between cursor-pointer">
            <div className="flex items-center gap-2">
              <Ticket className="w-4 h-4 text-primary" />
              <span className="text-sm">优惠券</span>
            </div>
            <div className="flex items-center gap-2">
              {selectedCoupon ? (
                <span className="text-sm text-primary">-¥{selectedCouponData?.discount}</span>
              ) : (
                <span className="text-sm text-muted-foreground">
                  {mockCoupons.filter(c => c.valid && c.minAmount <= productAmount).length} 张可用
                </span>
              )}
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </div>
          </div>
        </SheetTrigger>
        <SheetContent side="bottom" className="h-[60vh]">
          <SheetHeader>
            <SheetTitle>选择优惠券</SheetTitle>
          </SheetHeader>
          <div className="py-4 space-y-3 overflow-y-auto">
            {mockCoupons.map((coupon) => {
              const canUse = coupon.valid && coupon.minAmount <= productAmount
              return (
                <button
                  key={coupon.id}
                  disabled={!canUse}
                  onClick={() => {
                    setSelectedCoupon(coupon.id)
                    setCouponSheetOpen(false)
                  }}
                  className={`w-full text-left p-4 rounded-lg border transition-colors ${
                    selectedCoupon === coupon.id
                      ? "border-primary bg-primary/5"
                      : canUse
                        ? "border-border hover:border-primary"
                        : "border-border bg-muted opacity-60"
                  }`}
                >
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-semibold text-primary">¥{coupon.discount}</span>
                    <span className="text-xs text-muted-foreground">满{coupon.minAmount}可用</span>
                  </div>
                  <p className="text-sm mt-1">{coupon.name}</p>
                  {!canUse && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {!coupon.valid ? "已失效" : `还差¥${coupon.minAmount - productAmount}可用`}
                    </p>
                  )}
                </button>
              )
            })}
          </div>
        </SheetContent>
      </Sheet>

      {/* 订单备注 */}
      <div className="mt-2 px-4 py-3 bg-card">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm">订单备注</span>
        </div>
        <input
          type="text"
          value={remark}
          onChange={(e) => setRemark(e.target.value)}
          placeholder="选填，请输入备注信息"
          className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      {/* 价格明细 */}
      <div className="mt-2 px-4 py-4 bg-card mb-20">
        <h3 className="text-sm font-medium mb-3">价格明细</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">商品金额</span>
            <span>¥{productAmount}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">运费</span>
            <span>{shippingFee === 0 ? "免运费" : `¥${shippingFee}`}</span>
          </div>
          {discountAmount > 0 && (
            <div className="flex justify-between text-primary">
              <span>优惠</span>
              <span>-¥{discountAmount}</span>
            </div>
          )}
        </div>
      </div>

      {/* 底部支付栏 */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg z-50 bg-card border-t border-border safe-area-inset-bottom">
        <div className="flex items-center h-14 px-4">
          <div className="flex-1">
            <p className="text-sm text-muted-foreground">应付金额</p>
            <p className="text-xl font-semibold text-primary">¥{payAmount}</p>
          </div>
          <Button 
            size="lg" 
            onClick={handleSubmit}
            disabled={!isCustomOrder && !address}
          >
            提交订单
          </Button>
        </div>
      </div>
    </MiniAppLayout>
  )
}

export default function OrderConfirmPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen">加载中...</div>}>
      <OrderConfirmContent />
    </Suspense>
  )
}
