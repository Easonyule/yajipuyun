"use client"

import { useState, useMemo, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { ChevronDown, ChevronUp } from "lucide-react"
import { MiniAppLayout } from "@/components/mini-app-layout"
import { PageHeader } from "@/components/page-header"
import { ProductCard } from "@/components/product-card"
import { EmptyState } from "@/components/empty-state"
import { mockProducts } from "@/lib/mock-data"

// 女士风格分类
const femaleStyles = [
  "全部", "刺绣款", "法绣款", "刺绣珠绣融合", "手绘款", "港风", 
  "蕾丝元素", "vintage风", "日常短款", "千金风", "复古民国风", 
  "上衣", "套装", "中式礼服"
]

// 男士风格分类
const maleStyles = [
  "全部", "中山装", "青年装", "新中式", "衬衫", "西装", "裤子", "长衫/袍子"
]

// 排序选项
const sortOptions = [
  { value: "newest", label: "最新上新" },
  { value: "sales", label: "按销量" },
  { value: "price", label: "按价格" },
]

function ProductListContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  
  // 从 URL 获取初始性别，默认女士
  const initialGender = searchParams.get("gender") || "female"
  const categoryType = searchParams.get("categoryType") || "ready_to_wear"
  
  const [activeGender, setActiveGender] = useState<"female" | "male">(
    initialGender === "male" ? "male" : "female"
  )
  const [sortBy, setSortBy] = useState("newest")
  const [priceOrder, setPriceOrder] = useState<"asc" | "desc">("asc")
  const [selectedStyle, setSelectedStyle] = useState("全部")

  // 切换性别时重置风格筛选
  const handleGenderChange = (gender: "female" | "male") => {
    setActiveGender(gender)
    setSelectedStyle("全部")
    // 使用 replace 更新 URL 参数，避免产生过多历史记录
    router.replace(`/product/list?gender=${gender}&categoryType=${categoryType}`)
  }

  // 处理排序点击
  const handleSortClick = (value: string) => {
    if (value === "price") {
      if (sortBy === "price") {
        // 已选中价格排序，切换升降序
        setPriceOrder(prev => prev === "asc" ? "desc" : "asc")
      } else {
        setSortBy("price")
        setPriceOrder("asc")
      }
    } else {
      setSortBy(value)
    }
  }

  // 获取当前性别的风格选项
  const currentStyles = activeGender === "male" ? maleStyles : femaleStyles

  // 根据筛选条件过滤商品
  const filteredProducts = useMemo(() => {
    let result = mockProducts.filter(p => {
      // 类型筛选
      if (categoryType === "accessory") return p.type === "accessory"
      if (categoryType === "gift") return p.type === "gift_card" || p.supportGift
      // 性别筛选
      return p.gender === activeGender || !p.gender
    })

    // 风格筛选（这里使用模拟筛选，实际应根据商品的 style 字段）
    if (selectedStyle !== "全部") {
      // 模拟筛选效果
      result = result.filter((_, idx) => idx % 2 === 0)
    }

    // 排序
    switch (sortBy) {
      case "sales":
        result = [...result].sort((a, b) => b.salesCount - a.salesCount)
        break
      case "price":
        result = [...result].sort((a, b) => 
          priceOrder === "asc" 
            ? a.basePrice - b.basePrice 
            : b.basePrice - a.basePrice
        )
        break
      case "newest":
      default:
        // 最新上新，保持原顺序或按时间排序
        result = [...result].reverse()
        break
    }

    return result
  }, [activeGender, categoryType, sortBy, priceOrder, selectedStyle])

  // 获取页面标题
  const getPageTitle = () => {
    if (categoryType === "accessory") return "周边产品"
    if (categoryType === "gift") return "礼品专区"
    return "成衣专区"
  }

  // 是否显示性别切换（仅成衣页面显示）
  const showGenderTabs = categoryType === "ready_to_wear"

  return (
    <MiniAppLayout showTabBar={false}>
      <PageHeader title={getPageTitle()} backHref="/" />

      {/* 性别切换 Tab */}
      {showGenderTabs && (
        <div className="sticky top-12 z-30 bg-background border-b border-border">
          <div className="flex">
            <button
              onClick={() => handleGenderChange("female")}
              className={`flex-1 py-3 text-sm font-medium relative transition-colors ${
                activeGender === "female" 
                  ? "text-primary" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              女士成衣
              {activeGender === "female" && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-primary rounded-full" />
              )}
            </button>
            <button
              onClick={() => handleGenderChange("male")}
              className={`flex-1 py-3 text-sm font-medium relative transition-colors ${
                activeGender === "male" 
                  ? "text-primary" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              男士成衣
              {activeGender === "male" && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-primary rounded-full" />
              )}
            </button>
          </div>
        </div>
      )}

      {/* 排序栏 */}
      <div className={`sticky ${showGenderTabs ? 'top-[92px]' : 'top-12'} z-30 bg-background border-b border-border`}>
        <div className="flex items-center px-4 py-2">
          {sortOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => handleSortClick(option.value)}
              className={`flex items-center gap-0.5 px-3 py-1.5 text-sm transition-colors ${
                sortBy === option.value 
                  ? "text-primary font-medium" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {option.label}
              {option.value === "price" && (
                <span className="flex flex-col -space-y-1">
                  <ChevronUp className={`w-3 h-3 ${sortBy === "price" && priceOrder === "asc" ? "text-primary" : "text-muted-foreground/50"}`} />
                  <ChevronDown className={`w-3 h-3 ${sortBy === "price" && priceOrder === "desc" ? "text-primary" : "text-muted-foreground/50"}`} />
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* 左右布局：左侧风格分类 + 右侧商品列表 */}
      <div className="flex min-h-0">
        {/* 左侧分类导航 */}
        <div className={`sticky ${showGenderTabs ? 'top-[132px]' : 'top-[92px]'} self-start w-20 flex-shrink-0 bg-muted/30 border-r border-border`} style={{ height: `calc(100vh - ${showGenderTabs ? '132px' : '92px'})`, overflowY: 'auto' }}>
          <div className="py-2">
            {currentStyles.map((style) => (
              <button
                key={style}
                onClick={() => setSelectedStyle(style)}
                className={`w-full px-2 py-3 text-xs text-center leading-tight transition-all border-l-2 ${
                  selectedStyle === style
                    ? "border-l-primary text-primary font-medium bg-background"
                    : "border-l-transparent text-muted-foreground hover:text-foreground hover:bg-background/50"
                }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        {/* 右侧商品列表 */}
        <div className="flex-1 p-3">
          {filteredProducts.length > 0 ? (
            <>
              <p className="text-xs text-muted-foreground mb-3">
                共 {filteredProducts.length} 件商品
              </p>
              <div className="grid grid-cols-2 gap-2">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.productId} product={product} />
                ))}
              </div>
            </>
          ) : (
            <EmptyState 
              type="product" 
              actionLabel="查看全部商品"
              onAction={() => setSelectedStyle("全部")}
            />
          )}
        </div>
      </div>
    </MiniAppLayout>
  )
}

export default function ProductListPage() {
  return (
    <Suspense fallback={
      <MiniAppLayout showTabBar={false}>
        <PageHeader title="成衣专区" backHref="/" />
        <div className="flex items-center justify-center h-64">
          <div className="animate-pulse text-muted-foreground">加载中...</div>
        </div>
      </MiniAppLayout>
    }>
      <ProductListContent />
    </Suspense>
  )
}
