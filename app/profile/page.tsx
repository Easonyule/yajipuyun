"use client"

import { MiniAppLayout } from "@/components/mini-app-layout"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ChevronRight,
  Package,
  Clock,
  Truck,
  CheckCircle,
  CreditCard,
  Gift,
  Coins,
  Users,
  Headphones,
  Heart,
  UserCircle,
  Crown,
  Ruler,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { mockUser } from "@/lib/mock-data"

const orderStatus = [
  { icon: CreditCard, label: "待付款", count: 2, href: "/order/list?status=pending" },
  { icon: Clock, label: "待量体", count: 1, href: "/order/list?status=measure" },
  { icon: Package, label: "制作中", count: 3, href: "/order/list?status=making" },
  { icon: Truck, label: "待收货", count: 1, href: "/order/list?status=shipping" },
  { icon: CheckCircle, label: "已完成", count: 0, href: "/order/list?status=completed" },
]

const memberLevelInfo: Record<string, { color: string; bg: string; label: string }> = {
  "L1": { color: "text-slate-600", bg: "bg-slate-100", label: "初心" },
  "L2": { color: "text-slate-500", bg: "bg-slate-200", label: "知音" },
  "L3": { color: "text-amber-700", bg: "bg-amber-100", label: "雅士" },
  "L4": { color: "text-amber-400", bg: "bg-slate-800", label: "宗师" },
}

export default function ProfilePage() {
  const user = mockUser
  const levelInfo = memberLevelInfo[user.memberLevel] || memberLevelInfo["L1"]

  return (
    <MiniAppLayout>
      <div className="min-h-screen bg-[#f4f1ec] pb-20">

        {/* 顶部品牌色块头部 */}
        <div
          className="relative px-4 pt-8 pb-16 overflow-hidden"
          style={{ background: "linear-gradient(135deg, #1a3a2e 0%, #2d5a42 60%, #1e4a36 100%)" }}
        >
          {/* 装饰纹样 */}
          <div className="absolute top-0 right-0 w-48 h-48 opacity-[0.06]">
            <svg viewBox="0 0 200 200" className="w-full h-full fill-white">
              <path d="M100,10 C70,10 45,35 45,65 C15,65 -5,90 5,115 C15,140 45,150 65,140 C75,160 90,175 100,175 C110,175 125,160 135,140 C155,150 185,140 195,115 C205,90 185,65 155,65 C155,35 130,10 100,10 Z" />
              <circle cx="100" cy="100" r="25" fill="none" stroke="white" strokeWidth="3" />
              <path d="M50,100 Q100,60 150,100 Q100,140 50,100" fill="none" stroke="white" strokeWidth="2" />
            </svg>
          </div>

          {/* 右上角操作按钮 */}
          <div className="flex justify-end gap-1 mb-6">
            <Link href="/profile/info">
              <Button variant="ghost" size="icon" className="text-white/80 hover:text-white hover:bg-white/10 w-9 h-9">
                <UserCircle className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/service">
              <Button variant="ghost" size="icon" className="text-white/80 hover:text-white hover:bg-white/10 w-9 h-9">
                <Headphones className="w-5 h-5" />
              </Button>
            </Link>
          </div>

          {/* 用户信息 */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-white/10 border-2 border-white/20 overflow-hidden flex items-center justify-center flex-shrink-0">
              <span className="text-2xl text-white font-serif">
                {user.nickname.charAt(0)}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-semibold text-white">{user.nickname}</h2>
              <div className="flex items-center gap-2 mt-1.5">
                <span className={`inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full font-medium ${levelInfo.bg} ${levelInfo.color}`}>
                  <Crown className="w-3 h-3" />
                  {user.memberName || levelInfo.label}
                </span>
                <span className="text-white/50 text-xs">·</span>
                <span className="text-white/70 text-xs flex items-center gap-1">
                  <Coins className="w-3 h-3" />
                  {user.coinBalance} 雅币
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 悬浮订单卡片 */}
        <div className="mx-4 -mt-8 relative z-10">
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-4 pt-4 pb-3">
              <span className="font-semibold text-sm text-foreground">我的订单</span>
              <Link href="/order/list" className="text-xs text-primary flex items-center gap-0.5">
                全部订单
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-5 pb-4">
              {orderStatus.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex flex-col items-center gap-1.5 py-1 hover:bg-muted/30 transition-colors"
                >
                  <div className="relative">
                    <item.icon className="w-6 h-6 text-[#2d5a42]" />
                    {item.count > 0 && (
                      <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center font-medium">
                        {item.count}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-muted-foreground">{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* 快捷工具 */}
        <div className="mx-4 mt-3">
          <div className="bg-white rounded-2xl overflow-hidden">
            <div className="grid grid-cols-4">
              {[
                { icon: Heart, label: "我的收藏", href: "/profile/favorites", color: "text-rose-500" },
                { icon: Gift, label: "礼品订单", href: "/gift/orders", color: "text-amber-500" },
                { icon: Coins, label: "雅币商城", href: "/profile/coins", color: "text-[#2d5a42]" },
                { icon: Users, label: "成为主理人", href: "/profile/partner", color: "text-sky-500" },
              ].map((tool, idx) => (
                <Link
                  key={tool.label}
                  href={tool.href}
                  className={`flex flex-col items-center gap-2 py-5 hover:bg-muted/30 transition-colors ${idx < 3 ? "border-r border-border" : ""}`}
                >
                  <tool.icon className={`w-6 h-6 ${tool.color}`} />
                  <span className="text-[11px] text-muted-foreground text-center leading-tight">{tool.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* 会员权益入口 */}
        <div className="mx-4 mt-3">
          <Link href="/profile/member">
            <div
              className="rounded-2xl p-4 flex items-center gap-3"
              style={{ background: "linear-gradient(135deg, #1a3a2e 0%, #2d5a42 100%)" }}
            >
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                <Crown className="w-5 h-5 text-amber-300" />
              </div>
              <div className="flex-1">
                <p className="text-white font-medium text-sm">会员权益</p>
                <p className="text-white/60 text-xs mt-0.5">查看专属会员特权与等级说明</p>
              </div>
              <ChevronRight className="w-4 h-4 text-white/50" />
            </div>
          </Link>
        </div>

        {/* 更多服务 */}
        <div className="mx-4 mt-3 mb-6">
          <div className="bg-white rounded-2xl overflow-hidden divide-y divide-border">
            {[
              { label: "我的尺寸", href: "/profile/measurements", icon: Ruler },
              { label: "联系客服", href: "/service", icon: Headphones },
              { label: "关于我们", href: "/about", icon: Crown },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-3 px-4 py-3.5 hover:bg-muted/30 transition-colors"
              >
                <item.icon className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-foreground flex-1">{item.label}</span>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </MiniAppLayout>
  )
}
