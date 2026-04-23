"use client"

import { useState, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Image from "next/image"
import { Camera, Upload, CheckCircle2, AlertCircle, Sparkles, Pencil, ChevronRight } from "lucide-react"
import { MiniAppLayout } from "@/components/mini-app-layout"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"
import { mockOrders } from "@/lib/mock-data"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"

// 尺寸字段定义
const measurementFields = [
  { key: "height", label: "身高", unit: "cm", group: "基础数据" },
  { key: "weight", label: "体重", unit: "kg", group: "基础数据" },
  { key: "bust", label: "胸围", unit: "cm", group: "围度数据" },
  { key: "waist", label: "腰围", unit: "cm", group: "围度数据" },
  { key: "hip", label: "臀围", unit: "cm", group: "围度数据" },
  { key: "shoulder", label: "肩宽", unit: "cm", group: "宽度数据" },
  { key: "armLength", label: "袖长", unit: "cm", group: "长度数据" },
  { key: "backLength", label: "背长", unit: "cm", group: "长度数据" },
  { key: "frontLength", label: "前长", unit: "cm", group: "长度数据" },
  { key: "sleeveCirc", label: "袖围", unit: "cm", group: "围度数据" },
  { key: "neckCirc", label: "颈围", unit: "cm", group: "围度数据" },
  { key: "thighCirc", label: "大腿围", unit: "cm", group: "围度数据" },
]

// 按组分类
const fieldGroups = ["基础数据", "围度数据", "宽度数据", "长度数据"]

// 模拟AI分析结果
const mockAIResult: Record<string, string> = {
  height: "165",
  weight: "52",
  bust: "86",
  waist: "66",
  hip: "90",
  shoulder: "38",
  armLength: "56",
  backLength: "38",
  frontLength: "40",
  sleeveCirc: "28",
  neckCirc: "34",
  thighCirc: "54",
}

// 照片要求说明
const photoRequirements = [
  {
    type: "正面",
    desc: "站立，双臂自然下垂，正对镜头",
    hint: "确保全身入镜，背景简洁",
    icon: "front",
  },
  {
    type: "侧面",
    desc: "站立，侧身90度对镜头",
    hint: "保持自然站姿，不要弯腰",
    icon: "side",
  },
  {
    type: "背面",
    desc: "背对镜头，双臂自然下垂",
    hint: "头发拢起，露出后颈",
    icon: "back",
  },
]

type MeasureStep = "upload" | "analyzing" | "result"

function MeasureContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const orderId = searchParams.get("orderId") || ""

  const order = mockOrders.find(o => o.orderId === orderId) || mockOrders.find(o => o.status === "pending_measure")

  const [step, setStep] = useState<MeasureStep>("upload")
  const [photos, setPhotos] = useState<(string | null)[]>([null, null, null])
  const [measurements, setMeasurements] = useState<Record<string, string>>({})
  const [editingField, setEditingField] = useState<string | null>(null)
  const [editingValue, setEditingValue] = useState("")
  const [agreedToDeclaration, setAgreedToDeclaration] = useState(false)
  const [showSuccessDialog, setShowSuccessDialog] = useState(false)
  const [analyzeProgress, setAnalyzeProgress] = useState(0)

  // 模拟照片上传
  const handlePhotoUpload = (index: number) => {
    const mockPhotos = [
      "https://images.unsplash.com/photo-1617922001439-4a2e6562f328?w=300&h=500&fit=crop",
      "https://images.unsplash.com/photo-1617922001399-d23cbf46e434?w=300&h=500&fit=crop",
      "https://images.unsplash.com/photo-1617922001358-c4d24b5e94a2?w=300&h=500&fit=crop",
    ]
    const newPhotos = [...photos]
    newPhotos[index] = mockPhotos[index]
    setPhotos(newPhotos)
  }

  const uploadedCount = photos.filter(Boolean).length
  const allUploaded = uploadedCount === 3

  // 开始AI分析
  const handleStartAnalysis = () => {
    setStep("analyzing")
    let progress = 0
    const interval = setInterval(() => {
      progress += Math.random() * 15 + 5
      if (progress >= 100) {
        progress = 100
        clearInterval(interval)
        setTimeout(() => {
          setMeasurements(mockAIResult)
          setStep("result")
        }, 500)
      }
      setAnalyzeProgress(Math.min(Math.round(progress), 100))
    }, 200)
  }

  // 开始编辑字段
  const handleEditField = (key: string) => {
    setEditingField(key)
    setEditingValue(measurements[key] || "")
  }

  // 保存编辑
  const handleSaveEdit = () => {
    if (editingField) {
      setMeasurements(prev => ({ ...prev, [editingField]: editingValue }))
      setEditingField(null)
    }
  }

  // 提交尺寸
  const handleSubmit = () => {
    if (!agreedToDeclaration) return
    setShowSuccessDialog(true)
  }

  const handleSuccessConfirm = () => {
    setShowSuccessDialog(false)
    router.push("/order/list")
  }

  return (
    <MiniAppLayout showTabBar={false}>
      <PageHeader title="AI 智能量体" backHref={`/order/${orderId}`} />

      {/* 订单信息 */}
      {order && (
        <div className="px-4 py-3 bg-card border-b border-border flex gap-3 items-center">
          <div className="relative w-12 h-14 rounded-md overflow-hidden bg-muted flex-shrink-0">
            {order.productInfo.cover && (
              <Image src={order.productInfo.cover} alt={order.productInfo.name} fill className="object-cover" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm line-clamp-1">{order.productInfo.name}</p>
            <p className="text-xs text-muted-foreground mt-0.5">订单号：{order.orderNo}</p>
          </div>
        </div>
      )}

      {/* 步骤一：上传照片 */}
      {step === "upload" && (
        <div className="p-4 pb-28">
          {/* AI量体说明 */}
          <div className="bg-primary/5 border border-primary/10 rounded-xl p-4 mb-5 flex gap-3">
            <Sparkles className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-primary mb-1">AI 智能量体</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                上传三张标准照片，AI将自动分析您的三维体型数据，精准推算胸围、腰围、臀围等12项尺寸，误差控制在1cm以内。
              </p>
            </div>
          </div>

          {/* 照片上传区 */}
          <h3 className="text-sm font-medium mb-3">请上传以下三张照片</h3>
          <div className="space-y-3">
            {photoRequirements.map((req, idx) => (
              <div
                key={req.type}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-xl border-2 transition-all",
                  photos[idx] ? "border-primary/30 bg-primary/5" : "border-border bg-card"
                )}
              >
                {/* 照片预览或上传按钮 */}
                <button
                  onClick={() => handlePhotoUpload(idx)}
                  className="relative w-16 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0 flex items-center justify-center"
                >
                  {photos[idx] ? (
                    <>
                      <Image src={photos[idx]!} alt={req.type} fill className="object-cover" />
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6 text-white" />
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center gap-1 text-muted-foreground">
                      <Camera className="w-5 h-5" />
                      <span className="text-[10px]">点击上传</span>
                    </div>
                  )}
                </button>

                {/* 说明文字 */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={cn(
                      "text-xs px-2 py-0.5 rounded-full font-medium",
                      photos[idx] ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    )}>
                      {req.type}照
                    </span>
                    {photos[idx] && <CheckCircle2 className="w-3.5 h-3.5 text-primary" />}
                  </div>
                  <p className="text-sm text-foreground">{req.desc}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{req.hint}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 上传进度 */}
          <div className="mt-4 flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-300"
                style={{ width: `${(uploadedCount / 3) * 100}%` }}
              />
            </div>
            <span className="text-xs text-muted-foreground">{uploadedCount}/3</span>
          </div>

          {/* 注意事项 */}
          <div className="mt-4 bg-amber-50 dark:bg-amber-950/20 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-4 h-4 text-amber-600" />
              <span className="text-xs font-medium text-amber-700 dark:text-amber-400">拍摄注意事项</span>
            </div>
            <ul className="text-xs text-amber-700/80 dark:text-amber-400/80 space-y-1">
              <li>• 穿着贴身衣物（紧身衣或内衣）拍摄，不要穿宽松衣物</li>
              <li>• 确保全身入镜，头顶至脚底完整</li>
              <li>• 光线充足，背景简洁（白墙最佳）</li>
              <li>• 站姿自然，保持身体垂直</li>
            </ul>
          </div>
        </div>
      )}

      {/* 步骤二：AI分析中 */}
      {step === "analyzing" && (
        <div className="flex flex-col items-center justify-center min-h-[60vh] p-8">
          <div className="relative w-24 h-24 mb-6">
            <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
            <div
              className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin"
              style={{ animationDuration: "1s" }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-primary" />
            </div>
          </div>
          <h3 className="text-lg font-medium mb-2">AI 正在分析中</h3>
          <p className="text-sm text-muted-foreground mb-6 text-center">
            正在识别体型特征，精准计算您的身体数据...
          </p>
          <div className="w-full max-w-xs">
            <div className="flex justify-between text-xs text-muted-foreground mb-1">
              <span>分析进度</span>
              <span>{analyzeProgress}%</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-200"
                style={{ width: `${analyzeProgress}%` }}
              />
            </div>
          </div>
          <div className="mt-6 space-y-1 text-xs text-muted-foreground text-center">
            {analyzeProgress < 30 && <p>正在识别人体关键点...</p>}
            {analyzeProgress >= 30 && analyzeProgress < 60 && <p>正在计算围度数据...</p>}
            {analyzeProgress >= 60 && analyzeProgress < 90 && <p>正在优化长度数据...</p>}
            {analyzeProgress >= 90 && <p>正在生成最终尺寸报告...</p>}
          </div>
        </div>
      )}

      {/* 步骤三：查看和修改结果 */}
      {step === "result" && (
        <div className="pb-32">
          {/* 分析成功提示 */}
          <div className="px-4 py-3 bg-green-50 dark:bg-green-950/20 border-b border-green-100 dark:border-green-900/20 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
            <span className="text-sm text-green-700 dark:text-green-400">
              AI 分析完成！已识别出 12 项体型数据，请确认数据是否准确。
            </span>
          </div>

          {/* 尺寸数据 */}
          <div className="p-4 space-y-4">
            {fieldGroups.map(group => {
              const fields = measurementFields.filter(f => f.group === group)
              return (
                <div key={group} className="bg-card rounded-xl overflow-hidden border border-border">
                  <div className="px-4 py-2.5 bg-muted/30 border-b border-border">
                    <span className="text-xs font-medium text-muted-foreground">{group}</span>
                  </div>
                  <div className="divide-y divide-border">
                    {fields.map(field => (
                      <div key={field.key} className="flex items-center px-4 py-3">
                        <span className="text-sm text-foreground flex-1">{field.label}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">
                            {measurements[field.key] || "--"}
                          </span>
                          <span className="text-xs text-muted-foreground">{field.unit}</span>
                          <button
                            onClick={() => handleEditField(field.key)}
                            className="p-1 rounded-md hover:bg-muted transition-colors"
                          >
                            <Pencil className="w-3.5 h-3.5 text-muted-foreground" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}

            {/* 尺寸确认声明 */}
            <div className="bg-card rounded-xl border border-border p-4">
              <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                尺寸确认声明
              </h4>
              <div className="text-xs text-muted-foreground leading-relaxed mb-4 space-y-2">
                <p>在提交尺寸前，请仔细核对以上所有数据。您的尺寸数据将直接用于定制生产，提交后将无法修改。</p>
                <p>如AI识别数据有误，请手动修改后再提交。如实际穿着后发现尺寸有偏差，以下情况属于正常公差范围（±1cm），不影响成品质量。</p>
                <p className="font-medium text-foreground">特别提示：定制商品因个人尺寸差异无法与他人共享，一经制作不支持退换货（非质量问题）。</p>
              </div>
              <div className="flex items-start gap-3">
                <Checkbox
                  id="declaration"
                  checked={agreedToDeclaration}
                  onCheckedChange={(checked) => setAgreedToDeclaration(checked as boolean)}
                  className="mt-0.5"
                />
                <label htmlFor="declaration" className="text-xs leading-relaxed cursor-pointer">
                  我已仔细核对以上所有尺寸数据，数据准确无误。我理解并同意以上声明，确认提交后将立即安排定制生产。
                </label>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 底部操作栏 */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg z-50 bg-card border-t border-border safe-area-inset-bottom">
        <div className="px-4 py-3">
          {step === "upload" && (
            <div className="flex gap-3">
              <div className="flex-1 text-sm text-muted-foreground flex items-center">
                已上传 <span className="text-primary font-semibold mx-1">{uploadedCount}</span> / 3 张
              </div>
              <Button
                onClick={handleStartAnalysis}
                disabled={!allUploaded}
                className="gap-2"
              >
                <Sparkles className="w-4 h-4" />
                开始AI分析
              </Button>
            </div>
          )}

          {step === "analyzing" && (
            <Button disabled className="w-full">
              分析中...
            </Button>
          )}

          {step === "result" && (
            <div className="space-y-2">
              <Button
                className="w-full"
                disabled={!agreedToDeclaration}
                onClick={handleSubmit}
              >
                确认提交尺寸
              </Button>
              <button
                onClick={() => setStep("upload")}
                className="w-full text-xs text-muted-foreground py-1"
              >
                重新上传照片
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 编辑尺寸弹窗 */}
      <Dialog open={!!editingField} onOpenChange={(open) => !open && setEditingField(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>
              修改{measurementFields.find(f => f.key === editingField)?.label}
            </DialogTitle>
            <DialogDescription>
              请输入正确的数值，单位：{measurementFields.find(f => f.key === editingField)?.unit}
            </DialogDescription>
          </DialogHeader>
          <div className="py-2">
            <div className="flex items-center gap-2">
              <Input
                type="number"
                value={editingValue}
                onChange={e => setEditingValue(e.target.value)}
                placeholder="请输入数值"
                className="flex-1"
                autoFocus
              />
              <span className="text-sm text-muted-foreground">
                {measurementFields.find(f => f.key === editingField)?.unit}
              </span>
            </div>
            <div className="flex gap-2 mt-4">
              <Button variant="outline" className="flex-1" onClick={() => setEditingField(null)}>
                取消
              </Button>
              <Button className="flex-1" onClick={handleSaveEdit}>
                确认
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* 提交成功弹窗 */}
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              尺寸提交成功
            </DialogTitle>
            <DialogDescription>
              您的尺寸数据已成功提交，订单已进入制作阶段。我们将在15个工作日内完成制作，届时会通知您发货。
            </DialogDescription>
          </DialogHeader>
          <Button className="w-full mt-2" onClick={handleSuccessConfirm}>
            返回订单
          </Button>
        </DialogContent>
      </Dialog>
    </MiniAppLayout>
  )
}

export default function MeasurePage() {
  return (
    <Suspense fallback={
      <MiniAppLayout showTabBar={false}>
        <PageHeader title="AI 智能量体" backHref="/order/list" />
        <div className="flex-1 flex items-center justify-center min-h-[60vh]">
          <div className="text-muted-foreground">加载中...</div>
        </div>
      </MiniAppLayout>
    }>
      <MeasureContent />
    </Suspense>
  )
}
