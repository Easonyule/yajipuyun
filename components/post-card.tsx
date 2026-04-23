"use client"

import Image from "next/image"
import Link from "next/link"
import type { Post } from "@/lib/types"

interface PostCardProps {
  post: Post
  variant?: "horizontal" | "vertical"
  className?: string
}

export function PostCard({ post, variant = "horizontal", className = "" }: PostCardProps) {
  const formattedDate = new Date(post.publishTime).toLocaleDateString('zh-CN', {
    month: 'short',
    day: 'numeric'
  })

  if (variant === "vertical") {
    return (
      <Link 
        href={`/community/${post.postId}`}
        className={`block bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow ${className}`}
      >
        <div className="relative aspect-[4/3] bg-muted">
          <Image
            src={post.cover}
            alt={post.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div className="p-3">
          <h3 className="font-medium text-sm text-foreground line-clamp-2">
            {post.title}
          </h3>
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
            {post.summary}
          </p>
          <p className="text-[10px] text-muted-foreground mt-2">
            {formattedDate}
          </p>
        </div>
      </Link>
    )
  }

  return (
    <Link 
      href={`/community/${post.postId}`}
      className={`flex gap-3 bg-card rounded-lg p-3 shadow-sm hover:shadow-md transition-shadow ${className}`}
    >
      <div className="relative w-24 h-20 flex-shrink-0 rounded-md overflow-hidden bg-muted">
        <Image
          src={post.cover}
          alt={post.title}
          fill
          className="object-cover"
          sizes="96px"
        />
      </div>
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <h3 className="font-medium text-sm text-foreground line-clamp-2">
            {post.title}
          </h3>
          <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
            {post.summary}
          </p>
        </div>
        <p className="text-[10px] text-muted-foreground">
          {formattedDate}
        </p>
      </div>
    </Link>
  )
}
