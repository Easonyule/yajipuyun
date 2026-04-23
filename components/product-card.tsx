"use client"

import Image from "next/image"
import Link from "next/link"
import type { Product } from "@/lib/types"
import { Badge } from "@/components/ui/badge"

interface ProductCardProps {
  product: Product
  className?: string
}

export function ProductCard({ product, className = "" }: ProductCardProps) {
  const priceText = product.priceMin === product.priceMax 
    ? `¥${product.priceMin}` 
    : `¥${product.priceMin} - ¥${product.priceMax}`

  return (
    <Link 
      href={`/product/${product.productId}`}
      className={`block bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow ${className}`}
    >
      <div className="relative aspect-[3/4] bg-muted">
        {product.cover && (
          <Image
            src={product.cover}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 50vw, 33vw"
          />
        )}
        {product.tags.length > 0 && (
          <div className="absolute top-2 left-2 flex flex-wrap gap-1">
            {product.tags.slice(0, 2).map((tag, idx) => (
              <Badge 
                key={idx} 
                variant="secondary" 
                className="text-[10px] px-1.5 py-0.5 bg-primary/90 text-primary-foreground"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="font-medium text-sm text-foreground line-clamp-1">
          {product.name}
        </h3>
        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
          {product.subTitle}
        </p>
        <div className="mt-2 flex items-baseline justify-between">
          <span className="text-primary font-semibold text-sm">
            {priceText}
          </span>
          <span className="text-[10px] text-muted-foreground">
            已售 {product.salesCount}
          </span>
        </div>

      </div>
    </Link>
  )
}
