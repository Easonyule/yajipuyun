"use client"

import Link from "next/link"
import { Ruler, ChevronRight, Plus, Clock, CheckCircle2 } from "lucide-react"
import { MiniAppLayout } from "@/components/mini-app-layout"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

// 模拟量体记录
const mockMeasurements = [
  {
    id: "m_001",
    orderId: "ORD20240315001",
    orderNo: "YJ20240315001",
    createdAt: "2024-03-15 14:32",
    method: "AI智能量体",
    status: "confirmed",
    data: {
      height: 165, weight: 52,
      bust: 86, waist: 66, hip: 90,
      shoulder: 38, armLength: 54,
      frontLength: 38, backLength: 40,
      neckCircumference: 34, thighCircumference: 52, calfCircumference: 34,
    }
  },
  {
    id: "m_002",
    orderId: "ORD20231120001",
    orderNo: "YJ20231120001",
    createdAt: "2023-11-20 10:15",
    method: "AI智能量体",
    status: "confirmed",
    data: {
      height: 165, weight: 51,
      bust: 85, waist: 65, hip: 89,
      shoulder: 38, armLength: 54,
      frontLength: 38, backLength: 40,
      neckCircumference: 34, thighCircumference: 51, calfCircumference: 33,
    }
  },
]

const fieldGroups = [
  {
    label: "基础数据",
    fields: [
      { key: "height", label: "身高", unit: "cm" },
      { key: "weight", label: "体重", unit: "kg" },
    ]
  },
  {
    label: "围度数据",
    fields: [
      { key: "bust", label: "胸围", unit: "cm" },
      { key: "waist", label: "腰围", unit: "cm" },
      { key: "hip", label: "臀围", unit: "cm" },
      { key: "neckCircumference", label: "颈围", unit: "cm" },
      { key: "thighCircumference", label: "大腿围", unit: "cm" },
      { key: "calfCircumference", label: "小腿围", unit: "cm" },
    ]
  },
  {
    label: "长度数据",
    fields: [
      { key: "shoulder", label: "肩宽", unit: "cm" },
      { key: "armLength", label: "袖长", unit: "cm" },
      { key: "frontLength", label: "前腰节长", unit: "cm" },
      { key: "backLength", label: "后腰节长", unit: "cm" },
    ]
  },
]

export default function MeasurementsPage() {
  return (
    <MiniAppLayout showTabBar={false}>
      <PageHeader title="我的尺寸" backHref="/profile" />

      <div className="min-h-screen bg-[#f4f1ec] pb-8">
        {/* 说明提示 */}
        <div className="mx-4 mt-4 bg-primary/5 border border-primary/15 rounded-xl px-4 py-3 flex items-start gap-3">
          <Ruler className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-xs text-foreground font-medium">尺寸记录来自AI量体</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              每次在订单中提交尺寸后会自动保存到此处，供后续定制参考。
            </p>
          </div>
        </div>

        {/* 量体记录列表 */}
        {mockMeasurements.length > 0 ? (
          <div className="mx-4 mt-4 space-y-4">
            {mockMeasurements.map((record, idx) => (
              <div key={record.id} className="bg-white rounded-2xl overflow-hidden shadow-sm">
                {/* 记录头部 */}
                <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    <div>
                      <p className="text-sm font-medium text-foreground">{record.method}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <Clock className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{record.createdAt}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    {idx === 0 && (
                      <Badge variant="secondary" className="text-[10px] bg-primary/10 text-primary border-0 mb-1">
                        最新
                      </Badge>
                    )}
                    <p className="text-xs text-muted-foreground">订单 {record.orderNo}</p>
                  </div>
                </div>

                {/* 尺寸数据 */}
                <div className="px-4 py-3 space-y-4">
                  {fieldGroups.map((group) => (
                    <div key={group.label}>
                      <p className="text-xs text-muted-foreground font-medium mb-2">{group.label}</p>
                      <div className="grid grid-cols-3 gap-2">
                        {group.fields.map((field) => {
                          const value = record.data[field.key as keyof typeof record.data]
                          return (
                            <div key={field.key} className="bg-muted/40 rounded-lg px-3 py-2 text-center">
                              <p className="text-xs text-muted-foreground">{field.label}</p>
                              <p className="text-sm font-semibold text-foreground mt-0.5">
                                {value}
                                <span className="text-xs font-normal text-muted-foreground ml-0.5">{field.unit}</span>
                              </p>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                {/* 关联订单 */}
                <div className="px-4 pb-3">
                  <Link
                    href={`/order/${record.orderId}`}
                    className="flex items-center justify-between text-xs text-primary"
                  >
                    <span>查看关联订单</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center mt-20 px-8 text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <Ruler className="w-7 h-7 text-muted-foreground" />
            </div>
            <p className="text-foreground font-medium">暂无尺寸记录</p>
            <p className="text-sm text-muted-foreground mt-2">
              在订单中提交尺寸后，记录将自动保存到这里
            </p>
            <Link href="/order/list?status=measure" className="mt-6">
              <Button variant="outline" className="gap-2">
                <Plus className="w-4 h-4" />
                去提交尺寸
              </Button>
            </Link>
          </div>
        )}
      </div>
    </MiniAppLayout>
  )
}
