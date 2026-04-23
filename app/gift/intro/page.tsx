"use client"

import Image from "next/image"
import Link from "next/link"
import { Gift, Heart, Sparkles, ArrowRight } from "lucide-react"
import { MiniAppLayout } from "@/components/mini-app-layout"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/product-card"
import { mockProducts } from "@/lib/mock-data"

// 礼品推荐商品
const giftProducts = mockProducts.filter(p => p.type === 'gift_card' || p.supportGift)

export default function GiftIntroPage() {
  return (
    <MiniAppLayout showTabBar={false}>
      <PageHeader title="送她/他" backHref="/" />
      
      <div className="min-h-screen bg-background pb-24">
        {/* 顶部Banner */}
        <div className="relative h-48 bg-gradient-to-br from-primary/20 via-primary/10 to-accent/10 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center px-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Gift className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-xl font-serif font-semibold text-foreground mb-2">
                为TA定制一份专属的优雅
              </h1>
              <p className="text-sm text-muted-foreground">
                传递心意，分享东方之美
              </p>
            </div>
          </div>
          {/* 装饰元素 */}
          <div className="absolute top-4 left-4 w-20 h-20 rounded-full bg-primary/5 blur-xl" />
          <div className="absolute bottom-4 right-4 w-32 h-32 rounded-full bg-accent/5 blur-xl" />
        </div>

        {/* 送礼流程 */}
        <section className="px-4 py-6">
          <h2 className="text-base font-medium text-foreground mb-4">送礼流程</h2>
          <div className="flex items-center justify-between bg-card rounded-xl p-4">
            <div className="flex flex-col items-center text-center flex-1">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                <span className="text-sm font-medium text-primary">1</span>
              </div>
              <span className="text-xs text-foreground">选择礼品</span>
            </div>
            <ArrowRight className="w-4 h-4 text-muted-foreground" />
            <div className="flex flex-col items-center text-center flex-1">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                <span className="text-sm font-medium text-primary">2</span>
              </div>
              <span className="text-xs text-foreground">支付下单</span>
            </div>
            <ArrowRight className="w-4 h-4 text-muted-foreground" />
            <div className="flex flex-col items-center text-center flex-1">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                <span className="text-sm font-medium text-primary">3</span>
              </div>
              <span className="text-xs text-foreground">分享链接</span>
            </div>
            <ArrowRight className="w-4 h-4 text-muted-foreground" />
            <div className="flex flex-col items-center text-center flex-1">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                <span className="text-sm font-medium text-primary">4</span>
              </div>
              <span className="text-xs text-foreground">TA领取定制</span>
            </div>
          </div>
        </section>

        {/* 送礼入口 */}
        <section className="px-4 pb-6">
          <h2 className="text-base font-medium text-foreground mb-4">选择送礼对象</h2>
          <div className="grid grid-cols-2 gap-4">
            <Link 
              href="/product/list?gender=female&categoryType=gift"
              className="relative overflow-hidden rounded-xl bg-gradient-to-br from-pink-50 to-rose-100 p-5 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col">
                <Heart className="w-8 h-8 text-rose-500 mb-3" />
                <span className="text-lg font-medium text-foreground mb-1">送女士</span>
                <span className="text-xs text-muted-foreground">旗袍、礼服、配饰</span>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-rose-200/30 blur-xl" />
            </Link>
            <Link 
              href="/product/list?gender=male&categoryType=gift"
              className="relative overflow-hidden rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 p-5 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col">
                <Sparkles className="w-8 h-8 text-slate-600 mb-3" />
                <span className="text-lg font-medium text-foreground mb-1">送男士</span>
                <span className="text-xs text-muted-foreground">中山装、新中式、西装</span>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-slate-200/30 blur-xl" />
            </Link>
          </div>
        </section>

        {/* 礼品特色 */}
        <section className="px-4 pb-6">
          <h2 className="text-base font-medium text-foreground mb-4">礼品特色</h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3 bg-card rounded-lg p-4">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                <Gift className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-foreground mb-1">专属定制权益</h3>
                <p className="text-xs text-muted-foreground">TA可享受完整的量体定制服务，打造专属尺寸</p>
              </div>
            </div>
            <div className="flex items-start gap-3 bg-card rounded-lg p-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Heart className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-foreground mb-1">精美礼品卡</h3>
                <p className="text-xs text-muted-foreground">附赠精美电子礼品卡，可填写祝福语</p>
              </div>
            </div>
            <div className="flex items-start gap-3 bg-card rounded-lg p-4">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-foreground" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-foreground mb-1">无忧售后</h3>
                <p className="text-xs text-muted-foreground">支持90天无理由退换，享受VIP专属服务</p>
              </div>
            </div>
          </div>
        </section>

        {/* 推荐礼品 */}
        <section className="px-4 pb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-medium text-foreground">推荐礼品</h2>
            <Link href="/product/list?categoryType=gift" className="text-xs text-primary">
              查看全部
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {(giftProducts.length > 0 ? giftProducts : mockProducts).slice(0, 4).map((product) => (
              <ProductCard key={product.productId} product={product} />
            ))}
          </div>
        </section>
      </div>

      {/* 底部操作栏 */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg bg-card border-t border-border p-4">
        <div className="flex gap-3">
          <Button 
            variant="outline" 
            className="flex-1"
            asChild
          >
            <Link href="/product/list?gender=male&categoryType=gift">
              送男士
            </Link>
          </Button>
          <Button 
            className="flex-1 bg-primary text-primary-foreground"
            asChild
          >
            <Link href="/product/list?gender=female&categoryType=gift">
              送女士
            </Link>
          </Button>
        </div>
      </div>
    </MiniAppLayout>
  )
}
