"use client"

import { useState } from "react"
import Image from "next/image"
import { MiniAppLayout } from "@/components/mini-app-layout"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Users, 
  Coins, 
  Gift, 
  Share2, 
  Copy, 
  ChevronRight,
  Crown,
  Target,
  TrendingUp
} from "lucide-react"
import { cn } from "@/lib/utils"

// 模拟邀请数据
const mockInviteData = {
  totalInvites: 12,
  totalCoins: 3680,
  targetInvites: 20, // 成为主理人需要的邀请人数
  inviteCode: "YAJI2026",
  inviteLink: "https://yajipuyun.com/invite/YAJI2026",
  invitedUsers: [
    { 
      id: 1, 
      nickname: "李女士", 
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      joinDate: "2026-03-15",
      totalSpent: 5800,
      coinsEarned: 580
    },
    { 
      id: 2, 
      nickname: "王小姐", 
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      joinDate: "2026-03-10",
      totalSpent: 12600,
      coinsEarned: 1260
    },
    { 
      id: 3, 
      nickname: "张女士", 
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
      joinDate: "2026-02-28",
      totalSpent: 8400,
      coinsEarned: 840
    },
    { 
      id: 4, 
      nickname: "陈小姐", 
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
      joinDate: "2026-02-20",
      totalSpent: 3200,
      coinsEarned: 320
    },
    { 
      id: 5, 
      nickname: "刘女士", 
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop",
      joinDate: "2026-02-15",
      totalSpent: 6800,
      coinsEarned: 680
    },
  ]
}

export default function PartnerPage() {
  const [activeTab, setActiveTab] = useState<"intro" | "invites">("intro")
  const [copied, setCopied] = useState(false)
  
  const data = mockInviteData
  const progress = (data.totalInvites / data.targetInvites) * 100
  const remaining = data.targetInvites - data.totalInvites

  const handleCopyCode = () => {
    navigator.clipboard.writeText(data.inviteCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: '雅集璞韵 - 邀请您成为尊贵会员',
        text: `使用我的邀请码 ${data.inviteCode} 注册雅集璞韵，即可获得专属优惠！`,
        url: data.inviteLink,
      })
    } else {
      navigator.clipboard.writeText(data.inviteLink)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <MiniAppLayout showTabBar={false}>
      <PageHeader title="成为雅集主理人" backHref="/profile" />
      
      <div className="min-h-screen bg-background pb-24">
        {/* 顶部统计 */}
        <div className="bg-gradient-to-br from-primary/90 to-primary px-4 pt-4 pb-6">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 p-4 text-center">
              <Users className="w-6 h-6 text-primary-foreground mx-auto mb-2" />
              <p className="text-2xl font-bold text-primary-foreground">{data.totalInvites}</p>
              <p className="text-xs text-primary-foreground/80">邀请人数</p>
            </Card>
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 p-4 text-center">
              <Coins className="w-6 h-6 text-primary-foreground mx-auto mb-2" />
              <p className="text-2xl font-bold text-primary-foreground">{data.totalCoins}</p>
              <p className="text-xs text-primary-foreground/80">累计雅币奖励</p>
            </Card>
          </div>

          {/* 主理人进度 */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 p-4">
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-5 h-5 text-primary-foreground" />
              <span className="text-sm font-medium text-primary-foreground">主理人申请进度</span>
            </div>
            <Progress value={progress} className="h-2 bg-white/20" />
            <div className="flex justify-between mt-2 text-xs text-primary-foreground/80">
              <span>已邀请 {data.totalInvites} 人</span>
              <span>目标 {data.targetInvites} 人</span>
            </div>
            {remaining > 0 ? (
              <p className="text-center mt-3 text-sm text-primary-foreground">
                还差 <span className="font-bold text-lg">{remaining}</span> 人即可申请成为主理人
              </p>
            ) : (
              <Button className="w-full mt-3 bg-white text-primary hover:bg-white/90">
                <Crown className="w-4 h-4 mr-2" />
                立即申请成为主理人
              </Button>
            )}
          </Card>
        </div>

        {/* Tab 切换 */}
        <div className="flex border-b border-border sticky top-12 bg-background z-10">
          <button
            onClick={() => setActiveTab("intro")}
            className={cn(
              "flex-1 py-3 text-sm font-medium transition-colors relative",
              activeTab === "intro" ? "text-primary" : "text-muted-foreground"
            )}
          >
            活动说明
            {activeTab === "intro" && (
              <span className="absolute bottom-0 left-1/4 right-1/4 h-0.5 bg-primary rounded-full" />
            )}
          </button>
          <button
            onClick={() => setActiveTab("invites")}
            className={cn(
              "flex-1 py-3 text-sm font-medium transition-colors relative",
              activeTab === "invites" ? "text-primary" : "text-muted-foreground"
            )}
          >
            邀请记录
            {activeTab === "invites" && (
              <span className="absolute bottom-0 left-1/4 right-1/4 h-0.5 bg-primary rounded-full" />
            )}
          </button>
        </div>

        {activeTab === "intro" ? (
          // 活动说明
          <div className="p-4 space-y-4">
            <Card className="p-4">
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <Crown className="w-5 h-5 text-primary" />
                什么是雅集主理人
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                雅集主理人是雅集璞韵的品牌推广大使，通过邀请好友加入雅集璞韵，
                不仅可以获得丰厚的雅币奖励，还能享受专属的主理人权益，
                与志同道合的东方美学爱好者一起传承中华服饰文化。
              </p>
            </Card>

            <Card className="p-4">
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <Gift className="w-5 h-5 text-primary" />
                邀请奖励规则
              </h3>
              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center shrink-0 mt-0.5">1</span>
                  <p>每成功邀请一位好友注册，即可获得 <span className="text-primary font-medium">50 雅币</span></p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center shrink-0 mt-0.5">2</span>
                  <p>好友每次消费，您可获得消费金额 <span className="text-primary font-medium">10%</span> 的雅币返还</p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center shrink-0 mt-0.5">3</span>
                  <p>雅币可在雅币商城兑换精美礼品或抵扣订单金额</p>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                主理人专属权益
              </h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs">权益1</Badge>
                  <span>消费返还比例提升至 15%</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs">权益2</Badge>
                  <span>每月专属主理人礼盒</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs">权益3</Badge>
                  <span>新品优先体验资格</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs">权益4</Badge>
                  <span>专属主理人线下活动</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs">权益5</Badge>
                  <span>定制服务专属折扣</span>
                </div>
              </div>
            </Card>

            {/* 邀请码 */}
            <Card className="p-4 bg-primary/5 border-primary/20">
              <h3 className="font-semibold text-foreground mb-3">我的邀请码</h3>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-background rounded-lg px-4 py-3 text-center">
                  <span className="text-xl font-bold text-primary tracking-widest">{data.inviteCode}</span>
                </div>
                <Button 
                  variant="outline" 
                  size="icon"
                  onClick={handleCopyCode}
                  className="shrink-0"
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
              {copied && (
                <p className="text-xs text-primary text-center mt-2">已复制到剪贴板</p>
              )}
            </Card>
          </div>
        ) : (
          // 邀请记录
          <div className="p-4">
            {data.invitedUsers.length > 0 ? (
              <div className="space-y-3">
                {data.invitedUsers.map((user) => (
                  <Card key={user.id} className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0">
                        <Image
                          src={user.avatar}
                          alt={user.nickname}
                          fill
                          className="object-cover"
                          loading="eager"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-foreground">{user.nickname}</p>
                          <Badge variant="secondary" className="text-xs">
                            +{user.coinsEarned} 雅币
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          {user.joinDate} 加入
                        </p>
                        <p className="text-xs text-muted-foreground">
                          累计消费 ¥{user.totalSpent.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Users className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
                <p className="text-muted-foreground">暂无邀请记录</p>
                <p className="text-sm text-muted-foreground mt-1">快去邀请好友吧</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 底部邀请按钮 */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg z-50 bg-card border-t border-border p-4">
        <Button 
          className="w-full"
          size="lg"
          onClick={handleShare}
        >
          <Share2 className="w-4 h-4 mr-2" />
          立即邀请好友
        </Button>
      </div>
    </MiniAppLayout>
  )
}
