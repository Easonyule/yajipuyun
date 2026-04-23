"use client"

import { useState, use } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Heart, Headphones, ShoppingCart, ChevronRight, Truck, Shield, RotateCcw, Search, Check } from "lucide-react"
import { MiniAppLayout } from "@/components/mini-app-layout"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { mockProducts } from "@/lib/mock-data"
import type { SKU } from "@/lib/types"

// 120种颜色数据
const colorOptions = [
  // 红色系
  { name: "正红", hex: "#E53935" }, { name: "酒红", hex: "#8E244D" }, { name: "玫红", hex: "#E91E63" },
  { name: "桃红", hex: "#FF6090" }, { name: "粉红", hex: "#F8BBD9" }, { name: "珊瑚红", hex: "#FF7F50" },
  { name: "砖红", hex: "#B22222" }, { name: "暗红", hex: "#8B0000" }, { name: "樱桃红", hex: "#C41E3A" },
  { name: "胭脂红", hex: "#B03060" }, { name: "朱红", hex: "#FF4500" }, { name: "绛红", hex: "#C02C38" },
  // 橙黄系
  { name: "橙色", hex: "#FF9800" }, { name: "橘红", hex: "#FF5722" }, { name: "杏色", hex: "#FBCEB1" },
  { name: "驼色", hex: "#C19A6B" }, { name: "土黄", hex: "#D2B48C" }, { name: "姜黄", hex: "#FFB300" },
  { name: "金色", hex: "#FFD700" }, { name: "香槟", hex: "#F7E7CE" }, { name: "奶油", hex: "#FFFDD0" },
  { name: "米色", hex: "#F5F5DC" }, { name: "象牙", hex: "#FFFFF0" }, { name: "鹅黄", hex: "#FFF8DC" },
  // 绿色系
  { name: "墨绿", hex: "#1B5E20" }, { name: "深绿", hex: "#2E7D32" }, { name: "翠绿", hex: "#00C853" },
  { name: "草绿", hex: "#7CB342" }, { name: "橄榄绿", hex: "#808000" }, { name: "军绿", hex: "#4B5320" },
  { name: "豆绿", hex: "#ACE1AF" }, { name: "薄荷绿", hex: "#98FF98" }, { name: "松石绿", hex: "#40E0D0" },
  { name: "孔雀绿", hex: "#00A86B" }, { name: "祖母绿", hex: "#50C878" }, { name: "青绿", hex: "#008B8B" },
  // 蓝色系
  { name: "宝蓝", hex: "#1565C0" }, { name: "藏蓝", hex: "#1A237E" }, { name: "深蓝", hex: "#0D47A1" },
  { name: "天蓝", hex: "#03A9F4" }, { name: "湖蓝", hex: "#00ACC1" }, { name: "雾霾蓝", hex: "#87CEEB" },
  { name: "靛蓝", hex: "#3F51B5" }, { name: "群青", hex: "#4169E1" }, { name: "蔚蓝", hex: "#00BFFF" },
  { name: "普鲁士蓝", hex: "#003153" }, { name: "午夜蓝", hex: "#191970" }, { name: "钴蓝", hex: "#0047AB" },
  // 紫色系
  { name: "紫色", hex: "#9C27B0" }, { name: "深紫", hex: "#4A148C" }, { name: "浅紫", hex: "#E1BEE7" },
  { name: "葡萄紫", hex: "#6B3FA0" }, { name: "茄紫", hex: "#614051" }, { name: "薰衣草", hex: "#E6E6FA" },
  { name: "丁香", hex: "#C8A2C8" }, { name: "玫瑰紫", hex: "#B565A7" }, { name: "紫罗兰", hex: "#EE82EE" },
  { name: "靛紫", hex: "#6F00FF" }, { name: "暗紫", hex: "#301934" }, { name: "梅紫", hex: "#673147" },
  // 粉色系
  { name: "裸粉", hex: "#E8BEAC" }, { name: "藕粉", hex: "#EDD1D8" }, { name: "肉粉", hex: "#FFDAB9" },
  { name: "蜜桃粉", hex: "#FFDAB9" }, { name: "珊瑚粉", hex: "#F88379" }, { name: "樱花粉", hex: "#FFB7C5" },
  { name: "淡粉", hex: "#FFE4E1" }, { name: "胭脂粉", hex: "#DB7093" }, { name: "豆沙粉", hex: "#C08081" },
  { name: "烟粉", hex: "#D4A5A5" }, { name: "草莓粉", hex: "#FC5A8D" }, { name: "浅玫红", hex: "#FF69B4" },
  // 棕色系
  { name: "咖啡", hex: "#6F4E37" }, { name: "深棕", hex: "#5D4037" }, { name: "栗色", hex: "#800000" },
  { name: "巧克力", hex: "#D2691E" }, { name: "可可", hex: "#875F3E" }, { name: "焦糖", hex: "#AF6E4D" },
  { name: "琥珀", hex: "#FFBF00" }, { name: "棕褐", hex: "#8B4513" }, { name: "红棕", hex: "#A52A2A" },
  { name: "茶色", hex: "#8B7355" }, { name: "古铜", hex: "#B87333" }, { name: "赤褐", hex: "#CD853F" },
  // 灰色系
  { name: "银灰", hex: "#C0C0C0" }, { name: "深灰", hex: "#616161" }, { name: "浅灰", hex: "#BDBDBD" },
  { name: "烟灰", hex: "#9E9E9E" }, { name: "炭灰", hex: "#36454F" }, { name: "铁灰", hex: "#434B4D" },
  { name: "雾灰", hex: "#D3D3D3" }, { name: "珍珠灰", hex: "#E8E8E8" }, { name: "石墨灰", hex: "#383838" },
  { name: "暖灰", hex: "#9C9583" }, { name: "冷灰", hex: "#808B96" }, { name: "蓝灰", hex: "#6C7A89" },
  // 黑白系
  { name: "纯白", hex: "#FFFFFF" }, { name: "乳白", hex: "#FFFAF0" }, { name: "雪白", hex: "#FFFAFA" },
  { name: "本白", hex: "#FAF0E6" }, { name: "纯黑", hex: "#000000" }, { name: "墨黑", hex: "#0C0C0C" },
  { name: "炭黑", hex: "#1C1C1C" }, { name: "黑灰", hex: "#2F2F2F" }, { name: "铅黑", hex: "#3D3D3D" },
  { name: "漆黑", hex: "#0A0A0A" }, { name: "曜石黑", hex: "#020403" }, { name: "乌黑", hex: "#050505" },
  // 特殊色
  { name: "香云纱黑", hex: "#1A1A1A" }, { name: "香云纱棕", hex: "#8B6914" }, { name: "香云纱绿", hex: "#3D5229" },
  { name: "宋锦金", hex: "#B8860B" }, { name: "宋锦银", hex: "#A8A9AD" }, { name: "缂丝蓝", hex: "#4A5568" },
  { name: "苏绣粉", hex: "#DDA0DD" }, { name: "杭罗青", hex: "#6B8E8E" }, { name: "云锦红", hex: "#DC143C" },
  { name: "织金铜", hex: "#CD7F32" }, { name: "真丝白", hex: "#F5F5F0" }, { name: "绸缎黑", hex: "#121212" },
]

// Mock SKU 数据 - 扩展支持更多颜色
const mockSkuList: SKU[] = [
  { skuId: "sku_001", size: "S", color: "墨绿", stock: 5, price: 3999 },
  { skuId: "sku_002", size: "M", color: "墨绿", stock: 12, price: 3999 },
  { skuId: "sku_003", size: "L", color: "墨绿", stock: 8, price: 3999 },
  { skuId: "sku_004", size: "XL", color: "墨绿", stock: 0, price: 3999 },
  { skuId: "sku_005", size: "S", color: "酒红", stock: 6, price: 4299 },
  { skuId: "sku_006", size: "M", color: "酒红", stock: 10, price: 4299 },
  { skuId: "sku_007", size: "L", color: "酒红", stock: 4, price: 4299 },
  { skuId: "sku_008", size: "S", color: "藏蓝", stock: 8, price: 3999 },
  { skuId: "sku_009", size: "M", color: "藏蓝", stock: 15, price: 3999 },
  { skuId: "sku_010", size: "L", color: "藏蓝", stock: 10, price: 3999 },
  { skuId: "sku_011", size: "S", color: "香槟", stock: 3, price: 4599 },
  { skuId: "sku_012", size: "M", color: "香槟", stock: 7, price: 4599 },
]

// 获取有库存的颜色
const availableColors = [...new Set(mockSkuList.map(sku => sku.color))]
const sizes = ["S", "M", "L", "XL"]

export default function ProductDetailPage({ params }: { params: Promise<{ productId: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const product = mockProducts.find(p => p.productId === resolvedParams.productId) || mockProducts[0]
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [selectedColor, setSelectedColor] = useState<string | null>(null)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [specialNote, setSpecialNote] = useState("")
  const [colorSearch, setColorSearch] = useState("")
  const [liked, setLiked] = useState(false)
  const [skuSheetOpen, setSkuSheetOpen] = useState(false)
  const [actionType, setActionType] = useState<"cart" | "buy">("buy")

  // 过滤颜色 - 只显示有库存的颜色，支持搜索
  const filteredColors = colorOptions
    .filter(c => availableColors.includes(c.name))
    .filter(c => colorSearch === "" || c.name.includes(colorSearch))

  const allImages = product.images.length > 0 ? product.images : [product.cover]

  // 获取当前选择的 SKU
  const selectedSku = selectedColor && selectedSize
    ? mockSkuList.find(sku => sku.color === selectedColor && sku.size === selectedSize)
    : null

  // 检查某个尺码是否有库存
  const isSizeAvailable = (size: string) => {
    if (!selectedColor) return true
    const sku = mockSkuList.find(s => s.color === selectedColor && s.size === size)
    return sku ? sku.stock > 0 : false
  }

  // 获取显示价格
  const displayPrice = selectedSku ? selectedSku.price : product.basePrice

  const handleAddToCart = () => {
    if (!selectedColor || !selectedSize) {
      setActionType("cart")
      setSkuSheetOpen(true)
      return
    }
    // 添加到购物车逻辑
    alert("已添加到购物车")
    setSkuSheetOpen(false)
  }

  const handleBuyNow = () => {
    if (!selectedColor || !selectedSize) {
      setActionType("buy")
      setSkuSheetOpen(true)
      return
    }
    // 跳转到订单确认页，包含特殊备注
    const params = new URLSearchParams({
      productId: product.productId,
      skuId: selectedSku?.skuId || "",
      ...(specialNote && { note: specialNote })
    })
    router.push(`/order/confirm?${params.toString()}`)
  }

  return (
    <MiniAppLayout showTabBar={false}>
      <PageHeader 
        transparent
        backHref="/product/list"
        rightContent={
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setLiked(!liked)}>
            <Heart className={`h-5 w-5 ${liked ? "fill-red-500 text-red-500" : ""}`} />
          </Button>
        }
      />

      {/* 商品轮播图 */}
      <div className="relative aspect-[3/4] bg-muted -mt-12">
        <Image
          src={allImages[currentImageIndex]}
          alt={product.name}
          fill
          className="object-cover"
          priority
        />
        {/* 图片指示器 */}
        {allImages.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
            {allImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImageIndex(idx)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  idx === currentImageIndex ? "bg-primary" : "bg-white/60"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* 商品信息 */}
      <div className="px-4 py-4 bg-card">
        {/* 价格与销量 */}
        <div className="flex items-baseline justify-between">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-semibold text-primary">¥{displayPrice}</span>
            {product.priceMin !== product.priceMax && !selectedSku && (
              <span className="text-sm text-muted-foreground">起</span>
            )}
          </div>
          <span className="text-sm text-muted-foreground">已售 {product.salesCount}</span>
        </div>

        {/* 标题与标签 */}
        <h1 className="mt-3 text-lg font-medium text-foreground">{product.name}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{product.subTitle}</p>
        
        {product.tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {product.tags.map((tag, idx) => (
              <Badge key={idx} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* 规格选择入口 */}
      <Sheet open={skuSheetOpen} onOpenChange={setSkuSheetOpen}>
        <SheetTrigger asChild>
          <div className="mt-2 px-4 py-3 bg-card flex items-center justify-between cursor-pointer">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">已选</span>
              <span className="text-sm text-foreground">
                {selectedColor && selectedSize 
                  ? `${selectedColor} ${selectedSize}` 
                  : "请选择颜色和尺码"}
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </div>
        </SheetTrigger>
        <SheetContent side="bottom" className="h-[70vh]">
          <SheetHeader className="text-left">
            <div className="flex gap-4">
              <div className="w-20 h-20 relative rounded-lg overflow-hidden bg-muted">
                <Image src={product.cover} alt={product.name} fill className="object-cover" />
              </div>
              <div className="flex-1">
                <SheetTitle className="text-base">{product.name}</SheetTitle>
                <p className="text-xl font-semibold text-primary mt-1">¥{displayPrice}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {selectedSku ? `库存 ${selectedSku.stock} 件` : "请选择规格"}
                </p>
              </div>
            </div>
          </SheetHeader>

          <div className="py-4 space-y-6 overflow-y-auto max-h-[calc(70vh-220px)]">
            {/* 颜色选择 - 色块圆球 + 颜色名称 */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium">颜色 <span className="text-muted-foreground font-normal">({availableColors.length}种可选)</span></h3>
              </div>
              {/* 颜色搜索 */}
              {availableColors.length > 10 && (
                <div className="relative mb-3">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="搜索颜色..."
                    value={colorSearch}
                    onChange={(e) => setColorSearch(e.target.value)}
                    className="pl-9 h-9"
                  />
                </div>
              )}
              {/* 颜色网格 - 支持120种颜色展示 */}
              <div className="grid grid-cols-4 gap-2 max-h-48 overflow-y-auto pr-1">
                {filteredColors.map((color) => {
                  const isSelected = selectedColor === color.name
                  return (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`flex flex-col items-center p-2 rounded-lg border transition-all ${
                        isSelected
                          ? "border-primary bg-primary/5"
                          : "border-transparent hover:border-border hover:bg-muted/50"
                      }`}
                    >
                      <div className="relative">
                        <div
                          className="w-8 h-8 rounded-full border border-border/50 shadow-sm"
                          style={{ backgroundColor: color.hex }}
                        />
                        {isSelected && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Check className={`w-4 h-4 ${
                              color.hex === "#FFFFFF" || color.hex === "#FFFFF0" || color.hex === "#FFFAFA" || color.hex === "#FAF0E6" || color.hex === "#F5F5DC" || color.hex === "#FFF8DC" || color.hex === "#F5F5F0"
                                ? "text-primary"
                                : "text-white"
                            }`} />
                          </div>
                        )}
                      </div>
                      <span className={`text-[10px] mt-1 truncate w-full text-center ${
                        isSelected ? "text-primary font-medium" : "text-muted-foreground"
                      }`}>
                        {color.name}
                      </span>
                    </button>
                  )
                })}
              </div>
              {filteredColors.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-4">未找到匹配的颜色</p>
              )}
            </div>

            {/* 尺码选择 */}
            <div>
              <h3 className="text-sm font-medium mb-3">尺码</h3>
              <div className="flex flex-wrap gap-2">
                {sizes.map((size) => {
                  const available = isSizeAvailable(size)
                  return (
                    <button
                      key={size}
                      onClick={() => available && setSelectedSize(size)}
                      disabled={!available}
                      className={`px-4 py-2 text-sm rounded-lg border transition-colors ${
                        selectedSize === size
                          ? "bg-primary text-primary-foreground border-primary"
                          : available
                            ? "border-border hover:border-primary"
                            : "border-border bg-muted text-muted-foreground cursor-not-allowed"
                      }`}
                    >
                      {size}
                      {!available && selectedColor && " (缺货)"}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* 特殊备注 */}
            <div>
              <h3 className="text-sm font-medium mb-3">特殊备注 <span className="text-muted-foreground font-normal">(选填)</span></h3>
              <Textarea
                placeholder="如有特殊要求请在此备注，如：袖长加长2cm、领口改为方领等..."
                value={specialNote}
                onChange={(e) => setSpecialNote(e.target.value)}
                className="min-h-[80px] resize-none"
                maxLength={200}
              />
              <p className="text-[10px] text-muted-foreground text-right mt-1">{specialNote.length}/200</p>
            </div>
          </div>

          {/* 底部按钮 */}
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-background border-t border-border">
            <Button 
              className="w-full" 
              disabled={!selectedColor || !selectedSize || (selectedSku && selectedSku.stock === 0)}
              onClick={actionType === "cart" ? handleAddToCart : handleBuyNow}
            >
              {actionType === "cart" ? "加入购物车" : "立即购买"}
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      {/* 服务说明 */}
      <div className="mt-2 px-4 py-3 bg-card">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Truck className="w-3.5 h-3.5" />
            <span>顺丰包邮</span>
          </div>
          <div className="flex items-center gap-1">
            <Shield className="w-3.5 h-3.5" />
            <span>正品保障</span>
          </div>
          <div className="flex items-center gap-1">
            <RotateCcw className="w-3.5 h-3.5" />
            <span>7天无理由</span>
          </div>
        </div>
      </div>

      {/* 预计工期 */}
      {product.estimatedDays > 0 && (
        <div className="mt-2 px-4 py-3 bg-card">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">预计工期</span>
            <span className="text-sm text-foreground">{product.estimatedDays} 天</span>
          </div>
        </div>
      )}

      {/* 图文详情 */}
      <div className="mt-2 px-4 py-4 bg-card">
        <h2 className="font-medium text-foreground mb-4">商品详情</h2>
        <div className="space-y-4">
          {allImages.map((img, idx) => (
            <div key={idx} className="relative aspect-[3/4] bg-muted rounded-lg overflow-hidden">
              <Image src={img} alt={`详情图 ${idx + 1}`} fill className="object-cover" />
            </div>
          ))}
        </div>
      </div>

      {/* 尺码表 */}
      <div className="mt-2 px-4 py-4 bg-card mb-20">
        <h2 className="font-medium text-foreground mb-4">尺码参考</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="py-2 px-3 text-left font-medium">尺码</th>
                <th className="py-2 px-3 text-center font-medium">胸围(cm)</th>
                <th className="py-2 px-3 text-center font-medium">腰围(cm)</th>
                <th className="py-2 px-3 text-center font-medium">臀围(cm)</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border/50">
                <td className="py-2 px-3">S</td>
                <td className="py-2 px-3 text-center">82-86</td>
                <td className="py-2 px-3 text-center">64-68</td>
                <td className="py-2 px-3 text-center">88-92</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-2 px-3">M</td>
                <td className="py-2 px-3 text-center">86-90</td>
                <td className="py-2 px-3 text-center">68-72</td>
                <td className="py-2 px-3 text-center">92-96</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-2 px-3">L</td>
                <td className="py-2 px-3 text-center">90-94</td>
                <td className="py-2 px-3 text-center">72-76</td>
                <td className="py-2 px-3 text-center">96-100</td>
              </tr>
              <tr>
                <td className="py-2 px-3">XL</td>
                <td className="py-2 px-3 text-center">94-98</td>
                <td className="py-2 px-3 text-center">76-80</td>
                <td className="py-2 px-3 text-center">100-104</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 底部操作栏 */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg z-50 bg-card border-t border-border safe-area-inset-bottom">
        <div className="flex items-center h-14 px-4 gap-2">
          <Link 
            href={`/service?productId=${product.productId}`}
            className="flex flex-col items-center justify-center w-12 text-muted-foreground"
          >
            <Headphones className="w-5 h-5" />
            <span className="text-[10px] mt-0.5">客服</span>
          </Link>
          <Link 
            href="/cart" 
            className="flex flex-col items-center justify-center w-12 text-muted-foreground"
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="text-[10px] mt-0.5">购物车</span>
          </Link>
          
          <div className="flex-1 flex gap-2">
            {/* 所有成衣商品统一显示：加入购物车 + 立即购买 */}
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={handleAddToCart}
            >
              加入购物车
            </Button>
            <Button className="flex-1" onClick={handleBuyNow}>
              立即购买
            </Button>
          </div>
        </div>
      </div>
    </MiniAppLayout>
  )
}
