"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useCallback } from "react"
import { ArrowLeft, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PageHeaderProps {
  title?: string
  showBack?: boolean
  showShare?: boolean
  transparent?: boolean
  className?: string
  rightContent?: React.ReactNode
  backHref?: string
}

export function PageHeader({ 
  title, 
  showBack = true, 
  showShare = false,
  transparent = false,
  className = "",
  rightContent,
  backHref
}: PageHeaderProps) {
  const router = useRouter()

  const handleBack = useCallback(() => {
    // 使用浏览器原生的 history.back，更快速
    if (typeof window !== 'undefined' && window.history.length > 1) {
      window.history.back()
    } else {
      router.push('/')
    }
  }, [router])

  return (
    <header 
      className={`
        sticky top-0 z-40 h-12 flex items-center justify-between px-4
        ${transparent 
          ? "bg-transparent" 
          : "bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border"
        }
        ${className}
      `}
    >
      <div className="flex items-center gap-2">
        {showBack && (
          backHref ? (
            <Link 
              href={backHref}
              className="h-8 w-8 -ml-2 inline-flex items-center justify-center rounded-md hover:bg-accent hover:text-accent-foreground"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
          ) : (
            <button 
              type="button"
              className="h-8 w-8 -ml-2 inline-flex items-center justify-center rounded-md hover:bg-accent hover:text-accent-foreground"
              onClick={handleBack}
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
          )
        )}
      </div>
      
      {title && (
        <h1 className="absolute left-1/2 -translate-x-1/2 font-medium text-foreground truncate max-w-[60%]">
          {title}
        </h1>
      )}

      <div className="flex items-center gap-2">
        {showShare && (
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Share2 className="h-5 w-5" />
          </Button>
        )}
        {rightContent}
      </div>
    </header>
  )
}
