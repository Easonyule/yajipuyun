"use client"

import { useState, useMemo, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Image from "next/image"
import { Upload, X, Calendar, AlertCircle, Headphones } from "lucide-react"
import { MiniAppLayout } from "@/components/mini-app-layout"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { mockProducts, mockCustomOptions } from "@/lib/mock-data"

function SemiCustomContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const productId = searchParams.get("productId") || "p_001"
  const product = mockProducts.find(p => p.productId === productId) || mockProducts[0]

  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({})
  const [remark, setRemark] = useState("")
  const [referenceImages, setReferenceImages] = useState<string[]>([])
  const [timeRequirement, setTimeRequirement] = useState<"normal" | "urgent" | "specific">("normal")
  const [expectedDate, setExpectedDate] = useState("")
  const [agreedToTerms, setAgreedToTerms] = useState(false)

  // 计算预估价格
  const estimatedPrice = useMemo(() => {
    let price = product.basePrice
    mockCustomOptions.forEach(option => {
      const selectedValue = selectedOptions[option.key]
      if (selectedValue) {
        const selectedOption = option.options.find(o => o.value === selectedValue)
        if (selectedOption?.priceDiff) {
          price += selectedOption.priceDiff
        }
      }
    })
    return price
  }, [selectedOptions, product.basePrice])

  // 计算预计工期
  const estimatedDays = useMemo(() => {
    let days = product.estimatedDays
    if (timeRequirement === "urgent") {
      days = Math.ceil(days * 0.7)
    }
    // 根据选项调整
    if (selectedOptions.fabricType === "embroidered") {
      days += 10
    }
    return days
  }, [product.estimatedDays, timeRequirement, selectedOptions])

  // 检查是否所有必填项都已选择
  const isFormValid = useMemo(() => {
    const allRequiredSelected = mockCustomOptions
      .filter(o => o.required)
      .every(o => selectedOptions[o.key])
    return allRequiredSelected && agreedToTerms
  }, [selectedOptions, agreedToTerms])

  const handleOptionSelect = (key: string, value: string) => {
    setSelectedOptions(prev => ({ ...prev, [key]: value }))
  }

  const handleImageUpload = () => {
    // 模拟图片上传
    if (referenceImages.length < 3) {
      const mockImageUrl = `https://images.unsplash.com/photo-${Date.now()}?w=200&h=200&fit=crop`
      setReferenceImages(prev => [...prev, mockImageUrl])
    }
  }

  const handleRemoveImage = (index: number) => {
    setReferenceImages(prev => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = () => {
    if (!isFormValid) return
    // 跳转到订单确认页
    router.push(`/order/confirm?sourceType=semi_custom&productId=${productId}`)
  }

  return (
    <MiniAppLayout showTabBar={false}>
      <PageHeader title="成衣半定制" backHref="/product/list" />

      {/* 原款信息摘要 */}
      <div className="px-4 py-4 bg-card">
        <div className="flex gap-4">
          <div className="w-20 h-24 relative rounded-lg overflow-hidden bg-muted flex-shrink-0">
            <Image src={product.cover} alt={product.name} fill className="object-cover" />
          </div>
          <div className="flex-1">
            <h2 className="font-medium text-foreground">{product.name}</h2>
            <p className="text-sm text-muted-foreground mt-1">{product.subTitle}</p>
            <p className="text-sm text-muted-foreground mt-1">原价 ¥{product.basePrice}</p>
          </div>
        </div>
      </div>

      {/* 定制选项区 */}
      <div className="mt-2 px-4 py-4 bg-card">
        <h3 className="font-medium text-foreground mb-4">定制选项</h3>
        <div className="space-y-6">
          {mockCustomOptions.map((option) => (
            <div key={option.key}>
              <div className="flex items-center gap-1 mb-3">
                <span className="text-sm font-medium">{option.label}</span>
                {option.required && <span className="text-destructive text-xs">*</span>}
              </div>
              <div className="flex flex-wrap gap-2">
                {option.options.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => handleOptionSelect(option.key, opt.value)}
                    disabled={opt.disabled}
                    className={`px-4 py-2 text-sm rounded-lg border transition-colors ${
                      selectedOptions[option.key] === opt.value
                        ? "bg-primary text-primary-foreground border-primary"
                        : opt.disabled
                          ? "border-border bg-muted text-muted-foreground cursor-not-allowed"
                          : "border-border hover:border-primary"
                    }`}
                  >
                    {opt.label}
                    {opt.priceDiff && opt.priceDiff > 0 && (
                      <span className="text-xs ml-1 opacity-70">+¥{opt.priceDiff}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 价格与工期区 */}
      <div className="mt-2 px-4 py-4 bg-card">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">预估价格</span>
          <span className="text-xl font-semibold text-primary">¥{estimatedPrice}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">预计工期</span>
          <span className="text-sm text-foreground">{estimatedDays} 天</span>
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          * 最终价格以下单确认为准，部分复杂工艺需人工核价
        </p>
      </div>

      {/* 特殊备注区 */}
      <div className="mt-2 px-4 py-4 bg-card">
        <h3 className="font-medium text-foreground mb-3">特殊备注</h3>
        <textarea
          value={remark}
          onChange={(e) => setRemark(e.target.value)}
          placeholder="请描述您的特殊需求，如版型调整、细节偏好等..."
          className="w-full h-24 px-3 py-2 text-sm border border-border rounded-lg bg-background resize-none focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      {/* 参考图上传区 */}
      <div className="mt-2 px-4 py-4 bg-card">
        <h3 className="font-medium text-foreground mb-3">参考图片（选填，最多3张）</h3>
        <div className="flex flex-wrap gap-3">
          {referenceImages.map((img, idx) => (
            <div key={idx} className="relative w-20 h-20">
              <Image
                src={img}
                alt={`参考图 ${idx + 1}`}
                fill
                className="object-cover rounded-lg"
              />
              <button
                onClick={() => handleRemoveImage(idx)}
                className="absolute -top-2 -right-2 w-5 h-5 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
          {referenceImages.length < 3 && (
            <button
              onClick={handleImageUpload}
              className="w-20 h-20 border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-colors"
            >
              <Upload className="w-5 h-5" />
              <span className="text-xs mt-1">上传</span>
            </button>
          )}
        </div>
      </div>

      {/* 时间要求区 */}
      <div className="mt-2 px-4 py-4 bg-card">
        <h3 className="font-medium text-foreground mb-3">时间要求</h3>
        <div className="space-y-3">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              name="timeRequirement"
              checked={timeRequirement === "normal"}
              onChange={() => setTimeRequirement("normal")}
              className="w-4 h-4 accent-primary"
            />
            <span className="text-sm">正常工期（{product.estimatedDays}天）</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              name="timeRequirement"
              checked={timeRequirement === "urgent"}
              onChange={() => setTimeRequirement("urgent")}
              className="w-4 h-4 accent-primary"
            />
            <div>
              <span className="text-sm">加急制作</span>
              <span className="text-xs text-muted-foreground ml-2">（需加收20%费用）</span>
            </div>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              name="timeRequirement"
              checked={timeRequirement === "specific"}
              onChange={() => setTimeRequirement("specific")}
              className="w-4 h-4 accent-primary"
            />
            <span className="text-sm">指定收货日期</span>
          </label>
          {timeRequirement === "specific" && (
            <div className="ml-7 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <input
                type="date"
                value={expectedDate}
                onChange={(e) => setExpectedDate(e.target.value)}
                className="flex-1 px-3 py-2 text-sm border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          )}
        </div>
      </div>

      {/* 定制说明 */}
      <div className="mt-2 px-4 py-4 bg-card mb-24">
        <div className="flex items-start gap-2 p-3 bg-amber-50 rounded-lg">
          <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
          <div className="text-xs text-amber-800">
            <p className="font-medium mb-1">定制说明</p>
            <ul className="space-y-0.5 text-amber-700">
              <li>- 定制商品为您专属制作，不支持无理由退换</li>
              <li>- 下单后会有专属顾问与您确认细节</li>
              <li>- 如需修改订单请在确认前联系客服</li>
            </ul>
          </div>
        </div>
        
        <label className="flex items-center gap-2 mt-4 cursor-pointer">
          <Checkbox 
            checked={agreedToTerms} 
            onCheckedChange={(checked) => setAgreedToTerms(checked === true)}
          />
          <span className="text-sm text-muted-foreground">
            我已阅读并同意
            <a href="#" className="text-primary">《定制服务协议》</a>
          </span>
        </label>
      </div>

      {/* 底部操作栏 */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg z-50 bg-card border-t border-border safe-area-inset-bottom">
        <div className="flex items-center h-14 px-4 gap-3">
          <Button variant="outline" size="icon" asChild>
            <a href="/service">
              <Headphones className="w-5 h-5" />
            </a>
          </Button>
          <Button 
            className="flex-1" 
            disabled={!isFormValid}
            onClick={handleSubmit}
          >
            立即下单 ¥{estimatedPrice}
          </Button>
        </div>
      </div>
    </MiniAppLayout>
  )
}

export default function SemiCustomPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen">加载中...</div>}>
      <SemiCustomContent />
    </Suspense>
  )
}
