"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Heart, Trash2 } from "lucide-react"
import { MiniAppLayout } from "@/components/mini-app-layout"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/empty-state"
import { mockProducts } from "@/lib/mock-data"
import type { Product } from "@/lib/types"

// 模拟收藏的商品（实际项目中应从后端获取）
const mockFavorites = [
  mockProducts[0],
  mockProducts[1],
  mockProducts[3],
]

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Product[]>(mockFavorites)
  const [editMode, setEditMode] = useState(false)

  const handleRemove = (productId: string) => {
    setFavorites(prev => prev.filter(p => p.productId !== productId))
  }

  return (
    <MiniAppLayout hideTabBar>
      <PageHeader 
        title="我的收藏" 
        rightAction={
          favorites.length > 0 ? (
            <button
              onClick={() => setEditMode(!editMode)}
              className="text-sm text-primary"
            >
              {editMode ? "完成" : "管理"}
            </button>
          ) : null
        }
      />

      <div className="pt-12 min-h-screen bg-background">
        {favorites.length === 0 ? (
          <EmptyState
            type="favorite"
            title="暂无收藏"
            description="去看看有什么喜欢的商品吧"
            actionLabel="去逛逛"
            actionHref="/"
          />
        ) : (
          <div className="p-4 space-y-3">
            {favorites.map((product) => (
              <Link
                key={product.productId}
                href={`/product/${product.productId}`}
                className="flex gap-3 p-3 bg-card rounded-lg shadow-sm"
              >
                {/* 商品图片 */}
                <div className="relative w-24 h-28 flex-shrink-0 rounded-md overflow-hidden bg-muted">
                  <Image
                    src={product.cover}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* 商品信息 */}
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <h3 className="font-medium text-sm line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                      {product.subTitle}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-primary font-semibold">
                      ¥{product.basePrice.toLocaleString()}
                    </p>
                    {editMode && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive hover:bg-destructive/10 -mr-2"
                        onClick={(e) => {
                          e.preventDefault()
                          e.stopPropagation()
                          handleRemove(product.productId)
                        }}
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        删除
                      </Button>
                    )}
                  </div>
                </div>

                {/* 收藏图标 */}
                {!editMode && (
                  <div className="flex-shrink-0 self-start">
                    <Heart className="w-5 h-5 text-destructive fill-destructive" />
                  </div>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    </MiniAppLayout>
  )
}
