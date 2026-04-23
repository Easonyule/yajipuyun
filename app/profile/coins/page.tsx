"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Coins, ShoppingCart, Check, Plus, Minus } from "lucide-react"
import { MiniAppLayout } from "@/components/mini-app-layout"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

// 雅币商品数据
const coinProducts = [
  {
    id: "coin_001",
    name: "真丝方巾",
    description: "100%桑蚕丝，手工卷边",
    cover: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop",
    coinPrice: 500,
    stock: 50,
    category: "配饰"
  },
  {
    id: "coin_002", 
    name: "檀木发簪",
    description: "小叶紫檀，手工雕刻",
    cover: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=400&h=400&fit=crop",
    coinPrice: 300,
    stock: 30,
    category: "配饰"
  },
  {
    id: "coin_003",
    name: "刺绣胸针",
    description: "苏绣工艺，精致典雅",
    cover: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop",
    coinPrice: 200,
    stock: 100,
    category: "配饰"
  },
  {
    id: "coin_004",
    name: "香云纱手帕",
    description: "非遗香云纱，天然染色",
    cover: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=400&h=400&fit=crop",
    coinPrice: 150,
    stock: 80,
    category: "配饰"
  },
  {
    id: "coin_005",
    name: "旗袍收纳袋",
    description: "防尘防潮，精美刺绣",
    cover: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
    coinPrice: 100,
    stock: 200,
    category: "收纳"
  },
  {
    id: "coin_006",
    name: "东方香氛",
    description: "淡雅花香，持久留香",
    cover: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop",
    coinPrice: 400,
    stock: 60,
    category: "香氛"
  },
  {
    id: "coin_007",
    name: "盘扣耳环",
    description: "手工盘扣，复古设计",
    cover: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=400&h=400&fit=crop",
    coinPrice: 250,
    stock: 45,
    category: "配饰"
  },
  {
    id: "coin_008",
    name: "茶具套装",
    description: "青花瓷器，茶道雅集",
    cover: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=400&fit=crop",
    coinPrice: 800,
    stock: 20,
    category: "茶具"
  }
]

const categories = ["全部", "配饰", "收纳", "香氛", "茶具"]

// 购物车项目类型
interface CartItem {
  productId: string
  quantity: number
}

export default function CoinsShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("全部")
  const [cart, setCart] = useState<CartItem[]>([])
  const [showCartPanel, setShowCartPanel] = useState(false)
  
  // 用户雅币余额
  const userCoins = 1200

  const filteredProducts = selectedCategory === "全部" 
    ? coinProducts 
    : coinProducts.filter(p => p.category === selectedCategory)

  const addToCart = (productId: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === productId)
      if (existing) {
        return prev.map(item => 
          item.productId === productId 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { productId, quantity: 1 }]
    })
  }

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.productId === productId) {
          const newQty = item.quantity + delta
          if (newQty <= 0) return null
          return { ...item, quantity: newQty }
        }
        return item
      }).filter(Boolean) as CartItem[]
    })
  }

  const getCartQuantity = (productId: string) => {
    const item = cart.find(i => i.productId === productId)
    return item?.quantity || 0
  }

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  const totalCoins = cart.reduce((sum, item) => {
    const product = coinProducts.find(p => p.id === item.productId)
    return sum + (product?.coinPrice || 0) * item.quantity
  }, 0)

  const canCheckout = totalCoins <= userCoins && totalItems > 0

  return (
    <MiniAppLayout showTabBar={false}>
      <PageHeader 
        title="雅币商城" 
        backHref="/profile"
        rightContent={
          <button 
            className="relative p-2"
            onClick={() => setShowCartPanel(!showCartPanel)}
          >
            <ShoppingCart className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        }
      />

      <div className="pb-24">
        {/* 雅币余额 */}
        <div className="mx-4 mt-4 p-4 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Coins className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">我的雅币</span>
            </div>
            <span className="text-2xl font-bold text-primary">{userCoins}</span>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            通过消费、邀请好友等方式获得更多雅币
          </p>
        </div>

        {/* 分类筛选 */}
        <div className="flex gap-2 px-4 mt-4 overflow-x-auto scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors",
                selectedCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 商品列表 */}
        <div className="grid grid-cols-2 gap-3 p-4">
          {filteredProducts.map(product => {
            const qty = getCartQuantity(product.id)
            const canAfford = product.coinPrice <= userCoins
            
            return (
              <div key={product.id} className="bg-card rounded-lg overflow-hidden shadow-sm">
                <div className="relative aspect-square">
                  {product.cover && (
                    <Image
                      src={product.cover}
                      alt={product.name}
                      fill
                      className="object-cover"
                      loading="eager"
                    />
                  )}
                  {product.stock < 30 && (
                    <Badge className="absolute top-2 left-2 text-[10px]" variant="secondary">
                      库存紧张
                    </Badge>
                  )}
                </div>
                <div className="p-3">
                  <h3 className="font-medium text-sm text-foreground truncate">{product.name}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{product.description}</p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-1">
                      <Coins className="w-3.5 h-3.5 text-primary" />
                      <span className="text-primary font-bold">{product.coinPrice}</span>
                    </div>
                    {qty > 0 ? (
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => updateQuantity(product.id, -1)}
                          className="w-6 h-6 rounded-full bg-muted flex items-center justify-center"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-sm">{qty}</span>
                        <button
                          onClick={() => updateQuantity(product.id, 1)}
                          className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => addToCart(product.id)}
                        disabled={!canAfford}
                        className={cn(
                          "px-3 py-1 rounded-full text-xs",
                          canAfford
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        {canAfford ? "兑换" : "雅币不足"}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* 底部结算栏 */}
      {totalItems > 0 && (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg z-50 bg-card border-t border-border safe-area-inset-bottom">
          <div className="flex items-center h-14 px-4">
            <div className="flex-1">
              <div className="flex items-center gap-1">
                <span className="text-sm text-muted-foreground">合计</span>
                <Coins className="w-4 h-4 text-primary" />
                <span className="text-lg font-bold text-primary">{totalCoins}</span>
              </div>
              {totalCoins > userCoins && (
                <p className="text-xs text-destructive">雅币不足，还差 {totalCoins - userCoins} 雅币</p>
              )}
            </div>
            <Button
              disabled={!canCheckout}
              className="px-6"
            >
              立即兑换 ({totalItems})
            </Button>
          </div>
        </div>
      )}

      {/* 购物车面板 */}
      {showCartPanel && cart.length > 0 && (
        <div 
          className="fixed inset-0 z-40 bg-black/50"
          onClick={() => setShowCartPanel(false)}
        >
          <div 
            className="absolute bottom-14 left-1/2 -translate-x-1/2 w-full max-w-lg bg-card rounded-t-2xl p-4 max-h-[60vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium">兑换清单</h3>
              <button
                onClick={() => setCart([])}
                className="text-sm text-destructive"
              >
                清空
              </button>
            </div>
            <div className="space-y-3">
              {cart.map(item => {
                const product = coinProducts.find(p => p.id === item.productId)
                if (!product) return null
                return (
                  <div key={item.productId} className="flex items-center gap-3">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0">
                      {product.cover && (
                        <Image
                          src={product.cover}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium truncate">{product.name}</h4>
                      <div className="flex items-center gap-1 mt-1">
                        <Coins className="w-3 h-3 text-primary" />
                        <span className="text-sm text-primary">{product.coinPrice}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => updateQuantity(item.productId, -1)}
                        className="w-6 h-6 rounded-full bg-muted flex items-center justify-center"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, 1)}
                        className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </MiniAppLayout>
  )
}
