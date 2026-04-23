"use client"

// v2 - Fixed duplicate key issue with stable productId-based keys
import { useState, useEffect, useRef, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Send, Image as ImageIcon, Plus, ChevronRight } from "lucide-react"
import { MiniAppLayout } from "@/components/mini-app-layout"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { mockProducts } from "@/lib/mock-data"

// 消息类型
interface Message {
  id: string
  type: "user" | "service" | "system"
  content: string
  time: string
  productCard?: {
    productId: string
    name: string
    cover: string
    price: number
  }
}

// 初始欢迎消息 - 使用固定时间避免服务端/客户端不一致
const welcomeMessage: Message = {
  id: "welcome",
  type: "service",
  content: "您好，欢迎咨询雅集品韵客服。请问有什么可以帮您的？",
  time: "09:00"
}

// 自动回复
const autoReplies = [
  "好的，我已收到您的消息，正在为您查询中...",
  "感谢您的咨询，请问还有其他问题吗？",
  "关于这款商品，我可以为您详细介绍。",
  "您的问题我已记录，稍后会有专属顾问联系您。"
]

function ServiceContent() {
  const searchParams = useSearchParams()
  const productId = searchParams.get("productId")
  
  const [messages, setMessages] = useState<Message[]>([welcomeMessage])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const productMessageSentRef = useRef(false)

  // 滚动到底部
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // 如果有商品ID，自动发送商品卡片（仅一次）
  useEffect(() => {
    if (productId && !productMessageSentRef.current) {
      productMessageSentRef.current = true
      const product = mockProducts.find(p => p.productId === productId)
      if (product) {
        // 使用 productId 作为稳定的 key，避免重复
        const messageId = `product-${product.productId}`
        
        setMessages(prev => {
          // 检查是否已存在该商品消息
          if (prev.some(m => m.id === messageId)) {
            return prev
          }
          const productMessage: Message = {
            id: messageId,
            type: "user",
            content: "我想咨询这款商品：",
            time: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }),
            productCard: {
              productId: product.productId,
              name: product.name,
              cover: product.cover,
              price: product.basePrice
            }
          }
          return [...prev, productMessage]
        })

        // 模拟客服回复
        setTimeout(() => {
          setIsTyping(true)
          setTimeout(() => {
            setIsTyping(false)
            const replyId = `reply-${product.productId}`
            setMessages(prev => {
              // 检查是否已存在该回复
              if (prev.some(m => m.id === replyId)) {
                return prev
              }
              const replyMessage: Message = {
                id: replyId,
                type: "service",
                content: `您好，这款「${product.name}」是我们的热门款式。这款采用优质面料，手工精制，非常适合日常穿着。请问您想了解哪方面的信息呢？比如尺码、面料、定制服务等。`,
                time: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })
              }
              return [...prev, replyMessage]
            })
          }, 1500)
        }, 500)
      }
    }
  }, [productId])

  // 发送消息
  const handleSend = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      type: "user",
      content: inputValue,
      time: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })
    }
    setMessages(prev => [...prev, userMessage])
    setInputValue("")

    // 模拟客服回复
    setTimeout(() => {
      setIsTyping(true)
      setTimeout(() => {
        setIsTyping(false)
        const randomReply = autoReplies[Math.floor(Math.random() * autoReplies.length)]
        const replyMessage: Message = {
          id: `reply-${Date.now()}`,
          type: "service",
          content: randomReply,
          time: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })
        }
        setMessages(prev => [...prev, replyMessage])
      }, 1000 + Math.random() * 1000)
    }, 300)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <MiniAppLayout hideTabBar>
      <PageHeader title="在线客服" showBack />

      {/* 聊天消息区域 */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 pb-20">
        {/* 服务时间提示 */}
        <div className="flex justify-center">
          <span className="text-[10px] text-muted-foreground bg-muted px-3 py-1 rounded-full">
            服务时间: 9:00-22:00
          </span>
        </div>

        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
          >
            {message.type === "service" && (
              <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold mr-2 flex-shrink-0">
                雅
              </div>
            )}
            <div className={`max-w-[75%] ${message.type === "user" ? "order-first mr-2" : ""}`}>
              <div
                className={`px-3 py-2 rounded-2xl ${
                  message.type === "user"
                    ? "bg-primary text-primary-foreground rounded-tr-sm"
                    : "bg-muted text-foreground rounded-tl-sm"
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              </div>
              
              {/* 商品卡片 */}
              {message.productCard && (
                <Link
                  href={`/product/${message.productCard.productId}`}
                  className="mt-2 block bg-card border border-border rounded-lg overflow-hidden"
                >
                  <div className="flex p-2 gap-2">
                    <div className="relative w-16 h-16 rounded overflow-hidden flex-shrink-0">
                      <Image
                        src={message.productCard.cover}
                        alt={message.productCard.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium line-clamp-2">{message.productCard.name}</p>
                      <p className="text-sm text-primary mt-1">¥{message.productCard.price}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground self-center flex-shrink-0" />
                  </div>
                </Link>
              )}
              
              <p className={`text-[10px] text-muted-foreground mt-1 ${
                message.type === "user" ? "text-right" : "text-left"
              }`}>
                {message.time}
              </p>
            </div>
            {message.type === "user" && (
              <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-foreground text-sm flex-shrink-0">
                我
              </div>
            )}
          </div>
        ))}

        {/* 正在输入提示 */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold mr-2 flex-shrink-0">
              雅
            </div>
            <div className="px-3 py-2 bg-muted rounded-2xl rounded-tl-sm">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 快捷问题 */}
      <div className="px-4 py-2 border-t border-border bg-background">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {["尺码怎么选？", "可以定制吗？", "多久能发货？", "支持退换吗？"].map((q) => (
            <button
              key={q}
              onClick={() => setInputValue(q)}
              className="px-3 py-1.5 text-xs bg-muted text-foreground rounded-full whitespace-nowrap hover:bg-muted/80 transition-colors"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* 输入区域 */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg bg-background border-t border-border safe-area-inset-bottom">
        <div className="flex items-center gap-2 p-3">
          <Button variant="ghost" size="icon" className="flex-shrink-0">
            <Plus className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="flex-shrink-0">
            <ImageIcon className="w-5 h-5" />
          </Button>
          <Input
            ref={inputRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="请输入您的问题..."
            className="flex-1"
          />
          <Button
            onClick={handleSend}
            disabled={!inputValue.trim()}
            size="icon"
            className="flex-shrink-0"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </MiniAppLayout>
  )
}

export default function ServicePage() {
  return (
    <Suspense fallback={
      <MiniAppLayout hideTabBar>
        <PageHeader title="在线客服" showBack />
        <div className="flex-1 flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      </MiniAppLayout>
    }>
      <ServiceContent />
    </Suspense>
  )
}
