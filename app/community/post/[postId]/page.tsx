"use client"

import { useState, useMemo } from "react"
import { useParams, useRouter } from "next/navigation"
import Image from "next/image"
import { Heart, MessageCircle, Bookmark, Share2, Send } from "lucide-react"
import { MiniAppLayout } from "@/components/mini-app-layout"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { mockPosts } from "@/lib/mock-data"

export default function PostDetailPage() {
  const params = useParams()
  const router = useRouter()
  const postId = params.postId as string
  
  // 使用 useMemo 确保客户端和服务端获取相同的数据
  const post = useMemo(() => mockPosts.find(p => p.postId === postId), [postId])
  
  const [liked, setLiked] = useState(post?.liked ?? false)
  const [likeCount, setLikeCount] = useState(post?.likeCount ?? 0)
  const [collected, setCollected] = useState(post?.collected ?? false)
  const [comment, setComment] = useState("")
  
  // Mock 评论数据
  const comments = [
    {
      id: 'c_001',
      author: { nickname: '东方韵味', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop' },
      content: '太美了！请问这是哪款旗袍？',
      time: '2小时前',
      likes: 12
    },
    {
      id: 'c_002',
      author: { nickname: '雅致生活', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
      content: '颜色好优雅，适合什么场合穿呢？',
      time: '5小时前',
      likes: 8
    },
    {
      id: 'c_003',
      author: { nickname: '璞韵匠心', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop' },
      content: '这个版型很显身材，已种草',
      time: '1天前',
      likes: 5
    }
  ]

  const handleLike = () => {
    setLiked(!liked)
    setLikeCount(prev => liked ? prev - 1 : prev + 1)
  }

  const handleCollect = () => {
    setCollected(!collected)
  }

  const handleSendComment = () => {
    if (comment.trim()) {
      // 实际应用中会发送到服务器
      setComment("")
    }
  }

  if (!post) {
    return (
      <MiniAppLayout showTabBar={false}>
        <PageHeader title="内容详情" backHref="/community" />
        <div className="flex-1 flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <p className="text-muted-foreground">内容不存在</p>
            <Button 
              variant="link" 
              onClick={() => router.push('/community')}
              className="mt-2"
            >
              返回社区
            </Button>
          </div>
        </div>
      </MiniAppLayout>
    )
  }

  return (
    <MiniAppLayout showTabBar={false} className="pb-16">
      <PageHeader 
        title="内容详情" 
        backHref="/community"
        rightContent={
          <button className="p-2">
            <Share2 className="w-5 h-5 text-foreground" />
          </button>
        }
      />

      {/* 主图 */}
      {post.images?.[0] && (
        <div className="relative aspect-square">
          <Image
            src={post.images[0]}
            alt={post.title}
            fill
            className="object-cover"
            loading="eager"
          />
        </div>
      )}

      {/* 作者信息 */}
      <div className="px-4 py-3 flex items-center gap-3 border-b border-border">
        {post.author?.avatar && (
          <div className="relative w-10 h-10 rounded-full overflow-hidden">
            <Image
              src={post.author.avatar}
              alt={post.author.nickname}
              fill
              className="object-cover"
            />
          </div>
        )}
        <div className="flex-1">
          <p className="font-medium text-foreground">{post.author.nickname}</p>
          <p className="text-xs text-muted-foreground">{post.publishTime}</p>
        </div>
        <Button variant="outline" size="sm" className="text-xs">
          关注
        </Button>
      </div>

      {/* 内容 */}
      <div className="px-4 py-4">
        <h1 className="text-lg font-medium text-foreground mb-2">{post.title}</h1>
        <p className="text-foreground leading-relaxed">{post.content}</p>
        
        {/* 话题标签 */}
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs">
            #{post.topic === 'outfit' ? '穿搭分享' : post.topic === 'culture' ? '旗袍文化' : '活动记录'}
          </span>
          <span className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs">
            #她力量
          </span>
        </div>
      </div>

      {/* 互动栏 */}
      <div className="px-4 py-3 flex items-center justify-between border-t border-b border-border">
        <div className="flex items-center gap-6">
          <button 
            onClick={handleLike}
            className="flex items-center gap-1.5"
          >
            <Heart 
              className={`w-5 h-5 ${liked ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`} 
            />
            <span className={`text-sm ${liked ? 'text-red-500' : 'text-muted-foreground'}`}>
              {likeCount}
            </span>
          </button>
          <button className="flex items-center gap-1.5">
            <MessageCircle className="w-5 h-5 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{post.commentCount}</span>
          </button>
        </div>
        <button 
          onClick={handleCollect}
          className="flex items-center gap-1.5"
        >
          <Bookmark 
            className={`w-5 h-5 ${collected ? 'fill-primary text-primary' : 'text-muted-foreground'}`} 
          />
          <span className={`text-sm ${collected ? 'text-primary' : 'text-muted-foreground'}`}>
            {collected ? '已收藏' : '收藏'}
          </span>
        </button>
      </div>

      {/* 评论区 */}
      <div className="px-4 py-4">
        <h3 className="font-medium text-foreground mb-4">评论 ({comments.length})</h3>
        <div className="space-y-4">
          {comments.map((c) => (
            <div key={c.id} className="flex gap-3">
              {c.author.avatar && (
                <div className="relative w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={c.author.avatar}
                    alt={c.author.nickname}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-foreground">{c.author.nickname}</span>
                  <span className="text-xs text-muted-foreground">{c.time}</span>
                </div>
                <p className="text-sm text-foreground mt-1">{c.content}</p>
                <div className="mt-2 flex items-center gap-4">
                  <button className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Heart className="w-3.5 h-3.5" />
                    {c.likes}
                  </button>
                  <button className="text-xs text-muted-foreground">回复</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 底部评论输入栏 */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg bg-card border-t border-border px-4 py-3">
        <div className="flex items-center gap-3">
          <Input
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="写下你的评论..."
            className="flex-1"
          />
          <Button 
            size="icon" 
            onClick={handleSendComment}
            disabled={!comment.trim()}
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </MiniAppLayout>
  )
}
