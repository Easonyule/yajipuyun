"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronRight, Camera, User, Phone, Calendar, MapPin, Cake } from "lucide-react"
import { MiniAppLayout } from "@/components/mini-app-layout"
import { PageHeader } from "@/components/page-header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { mockUser } from "@/lib/mock-data"

// 模拟用户详细信息
const userInfo = {
  ...mockUser,
  avatar: "",
  phone: "138****8888",
  wechatId: "wx_user123",
  gender: "female" as "male" | "female",
  birthday: "1995-06-15",
  province: "上海市",
  city: "上海市",
  signature: "热爱中式美学，追求精致生活"
}

export default function ProfileInfoPage() {
  const [editField, setEditField] = useState<string | null>(null)
  const [editValue, setEditValue] = useState("")
  const [user, setUser] = useState(userInfo)

  const handleEdit = (field: string, value: string) => {
    setEditField(field)
    setEditValue(value)
  }

  const handleSave = () => {
    if (editField) {
      setUser(prev => ({ ...prev, [editField]: editValue }))
      setEditField(null)
      setEditValue("")
    }
  }

  const fieldLabels: Record<string, string> = {
    nickname: "昵称",
    signature: "个性签名",
    birthday: "生日"
  }

  const infoItems = [
    { 
      icon: User, 
      label: "昵称", 
      value: user.nickname, 
      field: "nickname",
      editable: true 
    },
    { 
      icon: User, 
      label: "性别", 
      value: user.gender === "female" ? "女" : "男", 
      field: "gender",
      editable: false 
    },
    { 
      icon: Cake, 
      label: "生日", 
      value: user.birthday ? new Date(user.birthday).toLocaleDateString("zh-CN", { year: "numeric", month: "long", day: "numeric" }) : "未设置", 
      field: "birthday",
      editable: true 
    },
    { 
      icon: Phone, 
      label: "手机号", 
      value: user.phone, 
      field: "phone",
      editable: false 
    },
    { 
      icon: MapPin, 
      label: "地区", 
      value: user.province && user.city ? `${user.province} ${user.city}` : "未设置", 
      field: "region",
      editable: false 
    },
  ]

  return (
    <MiniAppLayout showTabBar={false}>
      <PageHeader title="个人资料" backHref="/profile" />
      
      <div className="min-h-screen bg-background pt-12 pb-8">
        {/* 头像区域 */}
        <div className="flex flex-col items-center py-8 bg-card">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-primary/10 border-2 border-primary/20 overflow-hidden flex items-center justify-center">
              {user.avatar ? (
                <Image
                  src={user.avatar}
                  alt={user.nickname}
                  fill
                  className="object-cover"
                />
              ) : (
                <span className="text-4xl text-primary font-serif">
                  {user.nickname.charAt(0)}
                </span>
              )}
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">点击更换头像</p>
        </div>

        {/* 基本信息 */}
        <div className="mt-2">
          <Card className="mx-4">
            <div className="divide-y divide-border">
              {infoItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => item.editable && handleEdit(item.field, item.field === "birthday" ? user.birthday : (user as Record<string, string>)[item.field] || "")}
                  disabled={!item.editable}
                  className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors disabled:hover:bg-transparent"
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="w-5 h-5 text-muted-foreground" />
                    <span className="text-sm text-foreground">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{item.value}</span>
                    {item.editable && <ChevronRight className="w-4 h-4 text-muted-foreground" />}
                  </div>
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* 个性签名 */}
        <div className="mt-4 mx-4">
          <Card>
            <button
              onClick={() => handleEdit("signature", user.signature)}
              className="w-full p-4 text-left hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">个性签名</span>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </div>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                {user.signature || "这个人很懒，什么都没写~"}
              </p>
            </button>
          </Card>
        </div>

        {/* 微信信息提示 */}
        <div className="mt-4 mx-4">
          <Card className="p-4 bg-muted/30">
            <p className="text-xs text-muted-foreground">
              头像、性别、地区等信息来自微信授权，如需修改请在微信中更新后重新授权。
            </p>
          </Card>
        </div>
      </div>

      {/* 编辑弹窗 */}
      <Dialog open={!!editField} onOpenChange={() => setEditField(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>修改{editField ? fieldLabels[editField] || editField : ""}</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            {editField === "birthday" ? (
              <Input
                type="date"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                className="w-full"
              />
            ) : editField === "signature" ? (
              <textarea
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                placeholder="写点什么介绍一下自己..."
                className="w-full min-h-[100px] p-3 text-sm border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                maxLength={100}
              />
            ) : (
              <Input
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                placeholder={`请输入${editField ? fieldLabels[editField] || "" : ""}`}
                className="w-full"
              />
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditField(null)}>
              取消
            </Button>
            <Button onClick={handleSave}>
              保存
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </MiniAppLayout>
  )
}
