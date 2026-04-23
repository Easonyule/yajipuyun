"use client"

import { useState, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Minus, Plus, Trash2, AlertCircle } from "lucide-react"
import { MiniAppLayout } from "@/components/mini-app-layout"
import { EmptyState } from "@/components/empty-state"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { mockCartItems } from "@/lib/mock-data"
import type { CartItem } from "@/lib/types"

export default function CartPage() {
  const router = useRouter()
  const [cartItems, setCartItems] = useState<CartItem[]>(mockCartItems)
  const [selectAll, setSelectAll] = useState(true)

  // 有效商品
  const validItems = cartItems.filter(item => item.isValid)
  // 失效商品
  const invalidItems = cartItems.filter(item => !item.isValid)
  // 已选商品
  const selectedItems = validItems.filter(item => item.selected)

  // 计算总价
  const totalAmount = useMemo(() => {
    return selectedItems.reduce((sum, item) => sum + item.sku.price * item.quantity, 0)
  }, [selectedItems])

  // 切换单个商品选中状态
  const toggleItemSelect = (cartItemId: string) => {
    setCartItems(prev => prev.map(item => 
      item.cartItemId === cartItemId 
        ? { ...item, selected: !item.selected }
        : item
    ))
  }

  // 切换全选
  const toggleSelectAll = () => {
    const newSelectAll = !selectAll
    setSelectAll(newSelectAll)
    setCartItems(prev => prev.map(item => 
      item.isValid ? { ...item, selected: newSelectAll } : item
    ))
  }

  // 修改数量
  const updateQuantity = (cartItemId: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.cartItemId === cartItemId) {
        const newQuantity = Math.max(1, Math.min(item.sku.stock, item.quantity + delta))
        return { ...item, quantity: newQuantity }
      }
      return item
    }))
  }

  // 删除商品
  const removeItem = (cartItemId: string) => {
    setCartItems(prev => prev.filter(item => item.cartItemId !== cartItemId))
  }

  // 清空失效商品
  const clearInvalidItems = () => {
    setCartItems(prev => prev.filter(item => item.isValid))
  }

  // 去结算
  const handleCheckout = () => {
    if (selectedItems.length === 0) return
    router.push("/order/confirm?sourceType=cart")
  }

  if (cartItems.length === 0) {
    return (
      <MiniAppLayout>
        <div className="pt-12">
          <h1 className="text-lg font-medium text-center text-foreground mb-8">购物车</h1>
          <EmptyState 
            type="cart"
            actionLabel="去逛逛"
            actionHref="/"
          />
        </div>
      </MiniAppLayout>
    )
  }

  return (
    <MiniAppLayout>
      {/* 标题 */}
      <div className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-medium text-foreground">购物车</h1>
          <span className="text-sm text-muted-foreground">共 {validItems.length} 件</span>
        </div>
      </div>

      {/* 有效商品列表 */}
      <div className="px-4 py-4 space-y-4">
        {validItems.map((item) => (
          <div key={item.cartItemId} className="flex gap-3 bg-card rounded-lg p-3 shadow-sm">
            {/* 选择框 */}
            <div className="flex items-center">
              <Checkbox
                checked={item.selected}
                onCheckedChange={() => toggleItemSelect(item.cartItemId)}
              />
            </div>

            {/* 商品图片 */}
            <Link 
              href={`/product/${item.product.productId}`}
              className="relative w-20 h-24 flex-shrink-0 rounded-md overflow-hidden bg-muted"
            >
              <Image
                src={item.product.cover}
                alt={item.product.name}
                fill
                className="object-cover"
              />
            </Link>

            {/* 商品信息 */}
            <div className="flex-1 min-w-0 flex flex-col justify-between">
              <div>
                <Link 
                  href={`/product/${item.product.productId}`}
                  className="font-medium text-sm text-foreground line-clamp-1 hover:text-primary"
                >
                  {item.product.name}
                </Link>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {item.sku.color} / {item.sku.size}
                </p>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-primary font-semibold">¥{item.sku.price}</span>
                
                {/* 数量控制 */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.cartItemId, -1)}
                    disabled={item.quantity <= 1}
                    className="w-7 h-7 rounded-full border border-border flex items-center justify-center disabled:opacity-50"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="text-sm w-6 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.cartItemId, 1)}
                    disabled={item.quantity >= item.sku.stock}
                    className="w-7 h-7 rounded-full border border-border flex items-center justify-center disabled:opacity-50"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* 删除按钮 */}
            <button
              onClick={() => removeItem(item.cartItemId)}
              className="self-start p-1 text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* 失效商品 */}
      {invalidItems.length > 0 && (
        <div className="px-4 py-4 mb-20">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-muted-foreground">
              <AlertCircle className="w-4 h-4" />
              <span className="text-sm">失效商品 ({invalidItems.length})</span>
            </div>
            <button 
              onClick={clearInvalidItems}
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              清空
            </button>
          </div>
          
          <div className="space-y-3 opacity-60">
            {invalidItems.map((item) => (
              <div key={item.cartItemId} className="flex gap-3 bg-muted rounded-lg p-3">
                <div className="relative w-16 h-20 flex-shrink-0 rounded-md overflow-hidden bg-muted">
                  <Image
                    src={item.product.cover}
                    alt={item.product.name}
                    fill
                    className="object-cover grayscale"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <span className="text-[10px] text-white">已失效</span>
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground line-clamp-1">{item.product.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.sku.color} / {item.sku.size}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 底部结算栏 */}
      <div className="fixed bottom-14 left-1/2 -translate-x-1/2 w-full max-w-lg z-50 bg-card border-t border-border safe-area-inset-bottom">
        <div className="flex items-center h-14 px-4">
          {/* 全选 */}
          <label className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={selectAll && validItems.every(item => item.selected)}
              onCheckedChange={toggleSelectAll}
            />
            <span className="text-sm">全选</span>
          </label>

          <div className="flex-1" />

          {/* 价格与结算 */}
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs text-muted-foreground">
                已选 {selectedItems.length} 件
              </p>
              <p className="text-sm">
                合计 <span className="text-primary font-semibold text-lg">¥{totalAmount}</span>
              </p>
            </div>
            <Button
              disabled={selectedItems.length === 0}
              onClick={handleCheckout}
            >
              结算
            </Button>
          </div>
        </div>
      </div>
    </MiniAppLayout>
  )
}
