"use client"

import { useState, useMemo } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Gift, Heart, Check, AlertCircle, User, Phone, MapPin, Ruler } from "lucide-react"
import { MiniAppLayout } from "@/components/mini-app-layout"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { mockProducts } from "@/lib/mock-data"

// 模拟礼品数据
const mockGiftData = {
  giftToken: 'gift_abc123',
  status: 'pending', // pending | claimed | expired
  senderName: '张先生',
  message: '愿你穿上这件旗袍，如春风般优雅动人。生日快乐！',
  product: mockProducts[0],
  expiresAt: '2026-04-30',
  createdAt: '2026-03-15'
}

export default function GiftClaimPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const giftToken = searchParams.get('token') || 'gift_abc123'
  
  // 模拟获取礼品数据
  const gift = useMemo(() => mockGiftData, [])
  
  const [step, setStep] = useState<'intro' | 'form' | 'success'>('intro')
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: ''
  })
  
  const handleClaim = () => {
    setStep('form')
  }
  
  const handleSubmit = () => {
    // 模拟提交
    setStep('success')
  }
  
  // 礼品已过期
  if (gift.status === 'expired') {
    return (
      <MiniAppLayout showTabBar={false}>
        <PageHeader title="礼品领取" backHref="/" />
        <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6">
          <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-6">
            <AlertCircle className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2 className="text-lg font-medium text-foreground mb-2">礼品已过期</h2>
          <p className="text-sm text-muted-foreground text-center mb-6">
            很抱歉，该礼品链接已过期失效
          </p>
          <Button variant="outline" onClick={() => router.push('/')}>
            返回首页
          </Button>
        </div>
      </MiniAppLayout>
    )
  }
  
  // 礼品已被领取
  if (gift.status === 'claimed') {
    return (
      <MiniAppLayout showTabBar={false}>
        <PageHeader title="礼品领取" backHref="/" />
        <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6">
          <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mb-6">
            <Check className="w-10 h-10 text-accent" />
          </div>
          <h2 className="text-lg font-medium text-foreground mb-2">礼品已领取</h2>
          <p className="text-sm text-muted-foreground text-center mb-6">
            该礼品已被领取，如有疑问请联系客服
          </p>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => router.push('/')}>
              返回首页
            </Button>
            <Button onClick={() => router.push('/service')}>
              联系客服
            </Button>
          </div>
        </div>
      </MiniAppLayout>
    )
  }
  
  // 领取成功
  if (step === 'success') {
    return (
      <MiniAppLayout showTabBar={false}>
        <PageHeader title="领取成功" showBack={false} />
        <div className="min-h-screen bg-background">
          <div className="flex flex-col items-center pt-16 px-6">
            <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mb-6">
              <Check className="w-10 h-10 text-accent" />
            </div>
            <h2 className="text-xl font-medium text-foreground mb-2">恭喜您，领取成功！</h2>
            <p className="text-sm text-muted-foreground text-center mb-8">
              您可以预约量体，开始定制您的专属服装
            </p>
            
            <div className="w-full bg-card rounded-xl p-4 mb-6">
              <h3 className="text-sm font-medium text-foreground mb-3">下一步</h3>
              <div className="space-y-3">
                <Link 
                  href="/profile/measurement"
                  className="flex items-center gap-3 p-3 bg-background rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Ruler className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">预约量体</p>
                    <p className="text-xs text-muted-foreground">专业量体师上门服务</p>
                  </div>
                </Link>
                <Link 
                  href="/order/list"
                  className="flex items-center gap-3 p-3 bg-background rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                    <Gift className="w-5 h-5 text-accent" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">查看订单</p>
                    <p className="text-xs text-muted-foreground">跟踪礼品订单进度</p>
                  </div>
                </Link>
              </div>
            </div>
            
            <Button className="w-full" onClick={() => router.push('/')}>
              返回首页
            </Button>
          </div>
        </div>
      </MiniAppLayout>
    )
  }
  
  // 填写信息
  if (step === 'form') {
    return (
      <MiniAppLayout showTabBar={false}>
        <PageHeader title="填写收礼人信息" />
        <div className="min-h-screen bg-background pb-24">
          <div className="px-4 py-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  <User className="w-4 h-4 inline mr-1" />
                  收礼人姓名
                </label>
                <Input
                  placeholder="请输入姓名"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  <Phone className="w-4 h-4 inline mr-1" />
                  联系电话
                </label>
                <Input
                  placeholder="请输入手机号"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  收货地址
                </label>
                <Input
                  placeholder="请输入详细地址"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
              </div>
            </div>
            
            <p className="text-xs text-muted-foreground mt-4">
              提交后，我们将联系您预约量体时间
            </p>
          </div>
        </div>
        
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg bg-card border-t border-border p-4">
          <Button 
            className="w-full bg-primary text-primary-foreground"
            onClick={handleSubmit}
            disabled={!formData.name || !formData.phone || !formData.address}
          >
            确认领取
          </Button>
        </div>
      </MiniAppLayout>
    )
  }

  return (
    <MiniAppLayout showTabBar={false}>
      <PageHeader title="礼品领取" backHref="/" />
      
      <div className="min-h-screen bg-background pb-24">
        {/* 礼品卡展示 */}
        <div className="relative mx-4 mt-6 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 via-primary/5 to-accent/10 p-6">
          <div className="absolute top-4 right-4">
            <Gift className="w-12 h-12 text-primary/20" />
          </div>
          
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <Heart className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-lg font-serif font-medium text-foreground mb-1">
              来自 {gift.senderName} 的心意
            </h2>
            <p className="text-sm text-muted-foreground italic">
              &ldquo;{gift.message}&rdquo;
            </p>
          </div>
          
          {/* 礼品商品 */}
          <div className="bg-card rounded-xl p-4 flex gap-4">
            {gift.product.cover && (
              <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={gift.product.cover}
                  alt={gift.product.name}
                  fill
                  className="object-cover"
                />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-foreground line-clamp-1">
                {gift.product.name}
              </h3>
              <p className="text-xs text-muted-foreground line-clamp-1 mt-1">
                {gift.product.subTitle}
              </p>
              <p className="text-base font-medium text-primary mt-2">
                ¥{gift.product.price.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
        
        {/* 礼品信息 */}
        <div className="px-4 py-6">
          <div className="bg-card rounded-xl p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">礼品状态</span>
              <span className="text-sm font-medium text-accent">待领取</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">有效期至</span>
              <span className="text-sm text-foreground">{gift.expiresAt}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">赠送时间</span>
              <span className="text-sm text-foreground">{gift.createdAt}</span>
            </div>
          </div>
        </div>
        
        {/* 领取说明 */}
        <div className="px-4">
          <h3 className="text-sm font-medium text-foreground mb-3">领取说明</h3>
          <ul className="text-xs text-muted-foreground space-y-2">
            <li className="flex gap-2">
              <span className="text-primary">•</span>
              点击"立即领取"并填写收礼人信息
            </li>
            <li className="flex gap-2">
              <span className="text-primary">•</span>
              我们将联系您预约上门量体时间
            </li>
            <li className="flex gap-2">
              <span className="text-primary">•</span>
              量体完成后，即可开始专属定制
            </li>
            <li className="flex gap-2">
              <span className="text-primary">•</span>
              定制周期约15-20个工作日
            </li>
          </ul>
        </div>
      </div>
      
      {/* 底部操作栏 */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg bg-card border-t border-border p-4">
        <Button 
          className="w-full bg-primary text-primary-foreground"
          onClick={handleClaim}
        >
          <Gift className="w-4 h-4 mr-2" />
          立即领取
        </Button>
      </div>
    </MiniAppLayout>
  )
}
