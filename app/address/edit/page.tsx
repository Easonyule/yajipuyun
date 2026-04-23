"use client"

import { useState, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { MiniAppLayout } from "@/components/mini-app-layout"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { ChevronRight } from "lucide-react"

const mockAddresses: Record<string, {
  name: string; mobile: string; province: string
  city: string; district: string; detail: string; isDefault: boolean
}> = {
  addr_001: {
    name: "张女士", mobile: "13888888888", province: "上海市",
    city: "上海市", district: "静安区", detail: "南京西路xxx号xxx室", isDefault: true,
  },
  addr_002: {
    name: "张女士", mobile: "13999999999", province: "北京市",
    city: "北京市", district: "朝阳区", detail: "三里屯xxx号xxx楼", isDefault: false,
  },
}

function AddressEditContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const id = searchParams.get("id")
  const existing = id ? mockAddresses[id] : null

  const [form, setForm] = useState({
    name: existing?.name ?? "",
    mobile: existing?.mobile ?? "",
    province: existing?.province ?? "",
    city: existing?.city ?? "",
    district: existing?.district ?? "",
    detail: existing?.detail ?? "",
    isDefault: existing?.isDefault ?? false,
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const set = (key: string, value: string | boolean) =>
    setForm(prev => ({ ...prev, [key]: value }))

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = "请输入姓名"
    if (!/^1[3-9]\d{9}$/.test(form.mobile)) e.mobile = "请输入正确的手机号"
    if (!form.province.trim()) e.province = "请选择省市区"
    if (!form.detail.trim()) e.detail = "请输入详细地址"
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSave = () => {
    if (!validate()) return
    router.back()
  }

  const fields = [
    { key: "name", label: "收货人", placeholder: "请输入姓名", type: "text" },
    { key: "mobile", label: "手机号码", placeholder: "请输入手机号", type: "tel" },
  ]

  return (
    <MiniAppLayout showTabBar={false}>
      <PageHeader title={id ? "编辑地址" : "新增地址"} />

      <div className="p-4 space-y-0 pb-28">
        <div className="bg-card rounded-xl overflow-hidden divide-y divide-border">
          {/* 收货人 & 手机号 */}
          {fields.map(f => (
            <div key={f.key} className="flex items-center px-4 py-3 gap-3">
              <span className="text-sm text-foreground w-20 flex-shrink-0">{f.label}</span>
              <div className="flex-1">
                <Input
                  type={f.type}
                  placeholder={f.placeholder}
                  value={form[f.key as keyof typeof form] as string}
                  onChange={e => set(f.key, e.target.value)}
                  className="border-0 p-0 h-auto text-sm bg-transparent focus-visible:ring-0 shadow-none"
                />
                {errors[f.key] && (
                  <p className="text-xs text-destructive mt-0.5">{errors[f.key]}</p>
                )}
              </div>
            </div>
          ))}

          {/* 所在地区 */}
          <div className="flex items-center px-4 py-3 gap-3">
            <span className="text-sm text-foreground w-20 flex-shrink-0">所在地区</span>
            <div className="flex-1">
              {form.province ? (
                <p className="text-sm">
                  {form.province}
                  {form.city !== form.province ? ` ${form.city}` : ""}
                  {form.district ? ` ${form.district}` : ""}
                </p>
              ) : (
                <p className="text-sm text-muted-foreground">请选择省 / 市 / 区</p>
              )}
              {errors.province && (
                <p className="text-xs text-destructive mt-0.5">{errors.province}</p>
              )}
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
          </div>

          {/* 详细地址 */}
          <div className="flex items-start px-4 py-3 gap-3">
            <span className="text-sm text-foreground w-20 flex-shrink-0 pt-0.5">详细地址</span>
            <div className="flex-1">
              <textarea
                placeholder="街道、楼牌号等"
                value={form.detail}
                onChange={e => set("detail", e.target.value)}
                rows={3}
                className="w-full text-sm bg-transparent resize-none outline-none placeholder:text-muted-foreground"
              />
              {errors.detail && (
                <p className="text-xs text-destructive mt-0.5">{errors.detail}</p>
              )}
            </div>
          </div>
        </div>

        {/* 设为默认 */}
        <div className="flex items-center justify-between bg-card rounded-xl px-4 py-4 mt-3">
          <Label htmlFor="isDefault" className="text-sm cursor-pointer">设为默认收货地址</Label>
          <Switch
            id="isDefault"
            checked={form.isDefault}
            onCheckedChange={v => set("isDefault", v)}
          />
        </div>
      </div>

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg bg-background border-t border-border p-4">
        <Button className="w-full" onClick={handleSave}>
          保存地址
        </Button>
      </div>
    </MiniAppLayout>
  )
}

export default function AddressEditPage() {
  return (
    <Suspense fallback={
      <MiniAppLayout showTabBar={false}>
        <PageHeader title="编辑地址" />
        <div className="flex items-center justify-center py-20 text-muted-foreground text-sm">加载中...</div>
      </MiniAppLayout>
    }>
      <AddressEditContent />
    </Suspense>
  )
}
