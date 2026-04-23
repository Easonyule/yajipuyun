"use client"

import { useState, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { MiniAppLayout } from "@/components/mini-app-layout"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { MapPin, Plus, Check, Trash2, Pencil } from "lucide-react"
import Link from "next/link"

interface Address {
  addressId: string
  name: string
  mobile: string
  province: string
  city: string
  district: string
  detail: string
  isDefault: boolean
}

const mockAddressList: Address[] = [
  {
    addressId: "addr_001",
    name: "张女士",
    mobile: "13888888888",
    province: "上海市",
    city: "上海市",
    district: "静安区",
    detail: "南京西路xxx号xxx室",
    isDefault: true,
  },
  {
    addressId: "addr_002",
    name: "张女士",
    mobile: "13999999999",
    province: "北京市",
    city: "北京市",
    district: "朝阳区",
    detail: "三里屯xxx号xxx楼",
    isDefault: false,
  },
]

function AddressListContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const selectMode = searchParams.get("selectMode") === "true"
  const [addresses, setAddresses] = useState<Address[]>(mockAddressList)

  const handleSelect = (addr: Address) => {
    if (selectMode) {
      router.back()
    }
  }

  const handleDelete = (addressId: string) => {
    setAddresses(prev => prev.filter(a => a.addressId !== addressId))
  }

  const handleSetDefault = (addressId: string) => {
    setAddresses(prev =>
      prev.map(a => ({ ...a, isDefault: a.addressId === addressId }))
    )
  }

  return (
    <MiniAppLayout showTabBar={false}>
      <PageHeader
        title={selectMode ? "选择收货地址" : "我的地址"}
        backHref={selectMode ? undefined : "/profile"}
      />

      <div className="p-4 space-y-3 pb-28">
        {addresses.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
            <MapPin className="w-12 h-12 mb-3 opacity-30" />
            <p className="text-sm">暂无收货地址</p>
          </div>
        ) : (
          addresses.map((addr) => (
            <div
              key={addr.addressId}
              className={`bg-card rounded-xl p-4 border transition-colors ${
                selectMode ? "cursor-pointer active:bg-muted/50" : ""
              } ${addr.isDefault ? "border-primary/30" : "border-border"}`}
              onClick={() => selectMode && handleSelect(addr)}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium">{addr.name}</span>
                    <span className="text-sm text-muted-foreground">{addr.mobile}</span>
                    {addr.isDefault && (
                      <span className="text-[10px] px-1.5 py-0.5 bg-primary/10 text-primary rounded">默认</span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {addr.province}{addr.city !== addr.province ? addr.city : ""}{addr.district}{addr.detail}
                  </p>
                </div>
                {selectMode ? (
                  addr.isDefault && <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                ) : (
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <Link
                      href={`/address/edit?id=${addr.addressId}`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Pencil className="w-4 h-4 text-muted-foreground" />
                    </Link>
                    <button onClick={(e) => { e.stopPropagation(); handleDelete(addr.addressId) }}>
                      <Trash2 className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </div>
                )}
              </div>
              {!selectMode && !addr.isDefault && (
                <button
                  className="mt-2 text-xs text-muted-foreground underline-offset-2 hover:text-primary"
                  onClick={() => handleSetDefault(addr.addressId)}
                >
                  设为默认
                </button>
              )}
            </div>
          ))
        )}
      </div>

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg bg-background border-t border-border p-4">
        <Link href="/address/edit">
          <Button className="w-full gap-2">
            <Plus className="w-4 h-4" />
            新增地址
          </Button>
        </Link>
      </div>
    </MiniAppLayout>
  )
}

export default function AddressListPage() {
  return (
    <Suspense fallback={
      <MiniAppLayout showTabBar={false}>
        <PageHeader title="我的地址" />
        <div className="flex items-center justify-center py-20 text-muted-foreground text-sm">加载中...</div>
      </MiniAppLayout>
    }>
      <AddressListContent />
    </Suspense>
  )
}
