"use client"

// Force rebuild - timestamp: 1712203200000
import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import { Check, ChevronDown, ChevronRight, ShoppingBag } from "lucide-react"
import { MiniAppLayout } from "@/components/mini-app-layout"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"

type Gender = "female" | "male" | null
type FemaleCategory = "qipao"
type MaleCategory = "youthWear" | "zhongshan" | "shirt" | "tangzhuang" | "suit"

const categoryConfig = {
  female: {
    qipao: { name: "旗袍", basePrice: 4999 }
  },
  male: {
    youthWear: { name: "青年装", basePrice: 3999 },
    zhongshan: { name: "中山装", basePrice: 4299 },
    shirt: { name: "衬衫", basePrice: 1999 },
    tangzhuang: { name: "唐装", basePrice: 3599 },
    suit: { name: "西装", basePrice: 5999 }
  }
}

const qipaoPatternOptions: Record<string, { label: string; required: boolean; options: string[] }> = {
  collarType: { label: "领型", required: true, options: ["港领", "普通立领", "方形立领", "凤仙领", "水滴领"] },
  sleeveType: { label: "袖型", required: true, options: ["无袖", "削肩", "落肩袖", "短袖", "中袖", "七分袖", "长袖", "倒大袖", "泡泡袖", "花苞袖"] },
  edgeTrim: { label: "线香绲", required: true, options: ["光边", "单绲", "一绲一出芽", "一绲一宕", "线香"] },
  edgeTrimContrast: { label: "线香绲是否撞色", required: true, options: ["是", "否"] },
  frontPanel: { label: "斜襟", required: true, options: ["圆襟", "方襟", "直襟", "双圆襟", "水滴领", "双边双圆襟", "琵琶襟"] },
  openingStyle: { label: "开襟方式", required: true, options: ["侧盘扣", "侧拉链", "后拉链(侧面无盘扣)", "后拉链(侧面7对盘扣装饰)"] },
  filigreeButton: { label: "掐丝花扣", required: false, options: ["不需要", "斜襟一对", "斜襟和领口各一对", "领口一对", "一个胸针"] },
  hemStyle: { label: "下摆", required: true, options: ["正常收下摆", "直筒", "大A摆", "小A摆", "鱼尾"] },
  fitType: { label: "版型", required: true, options: ["包身(腰围无松量)", "修身(腰围2CM松量)", "稍微宽松(腰围4CM松量)", "宽松(腰围6CM松量)"] },
  length: { label: "衣长", required: true, options: ["露出膝盖", "及膝", "膝下", "小腿肚", "脚踝", "及地"] }
}

const malePatternOptions: Record<MaleCategory, Record<string, { label: string; required: boolean; options: string[] }>> = {
  youthWear: {},
  zhongshan: {},
  shirt: {
    collarType: { label: "领型", required: true, options: ["中式立领", "衬衫领"] },
    fitType: { label: "版型", required: true, options: ["宽松", "修身"] },
    buttonStyle: { label: "扣子", required: true, options: ["明扣扣眼", "法式暗门襟", "中式扣头+扣环", "中式一字扣"] },
    hemStyle: { label: "下摆", required: true, options: ["直摆", "圆摆"] }
  },
  tangzhuang: {
    cuffStyle: { label: "袖口", required: true, options: ["撞色翻袖", "同色系翻袖", "无翻袖"] },
    collarType: { label: "领型", required: true, options: ["枪驳领", "平驳领", "青果领"] },
    buttonStyle: { label: "扣子", required: true, options: ["单排一粒扣", "单排二粒扣", "单排三粒扣", "单排四粒扣", "双排四粒扣", "双排六粒扣"] }
  },
  suit: {
    ventStyle: { label: "开叉", required: true, options: ["后中开叉", "后双开叉"] },
    cuffStyle: { label: "袖口", required: true, options: ["四粒扣", "三粒扣"] },
    pocketStyle: { label: "口袋", required: true, options: ["双开线", "明贴袋", "盖袋"] },
    chestPocket: { label: "胸口袋", required: true, options: ["需要", "不需要"] },
    canvasType: { label: "麻衬", required: true, options: ["全麻衬", "半麻衬", "无麻衬"] },
    liningType: { label: "内衬", required: true, options: ["全里", "半里", "无里"] },
    needPants: { label: "是否需要配套裤子", required: true, options: ["是", "否"] }
  }
}

const fabricOptions: Record<string, { name: string; price: number; colors: string[] }[]> = {
  qipao_ruffo: [
    { name: "RC-001 真丝素绉缎", price: 0, colors: ["墨绿", "酒红", "藏蓝", "香槟", "米白", "黑色"] },
    { name: "RC-002 真丝重磅缎", price: 800, colors: ["正红", "宝蓝", "墨绿", "黑色", "米白"] },
    { name: "RC-003 真丝织锦缎", price: 1500, colors: ["金色", "银色", "红色", "蓝色"] },
    { name: "RC-004 真丝香云纱", price: 2000, colors: ["棕色", "黑色", "墨绿"] }
  ],
  qipao_other: [
    { name: "杭州丝绸-双绉", price: 0, colors: ["白色", "米白", "粉色", "蓝色", "绿色", "紫色"] },
    { name: "杭州丝绸-素绉缎", price: 300, colors: ["红色", "蓝色", "绿色", "紫色", "黑色"] },
    { name: "苏州丝绸-织锦", price: 600, colors: ["金红", "蓝金", "绿金"] },
    { name: "苏州丝绸-宋锦", price: 1000, colors: ["红色", "蓝色", "绿色"] }
  ],
  male_common: [
    { name: "香云纱", price: 1500, colors: ["棕色", "黑色", "墨绿", "深蓝"] },
    { name: "意大利提花羊毛", price: 2000, colors: ["黑色", "藏蓝", "深灰", "酒红", "墨绿"] },
    { name: "意大利纯色羊毛", price: 1800, colors: ["黑色", "藏蓝", "深灰", "驼色", "米白"] }
  ],
  shirt: [
    { name: "纯色衬衫面料", price: 0, colors: ["白色", "浅蓝", "粉色", "米白", "浅灰"] },
    { name: "香云纱", price: 800, colors: ["棕色", "黑色", "墨绿"] },
    { name: "棉麻", price: 300, colors: ["白色", "米白", "浅蓝", "浅灰", "浅棕"] }
  ],
  tangzhuang: [
    { name: "香云纱", price: 1200, colors: ["棕色", "黑色", "墨绿", "深蓝"] },
    { name: "意大利提花羊毛", price: 1800, colors: ["黑色", "藏蓝", "深灰", "酒红"] }
  ]
}

const colorMap: Record<string, string> = {
  "墨绿": "#2d4a3e", "酒红": "#722f37", "藏蓝": "#1a2a4a", "香槟": "#f7e7ce",
  "米白": "#fffff0", "黑色": "#1a1a1a", "正红": "#c41e3a", "宝蓝": "#0047ab",
  "金色": "#d4af37", "银色": "#c0c0c0", "红色": "#c41e3a", "蓝色": "#2563eb",
  "棕色": "#8b4513", "白色": "#ffffff", "粉色": "#ffc0cb", "绿色": "#228b22",
  "紫色": "#8b008b", "金红": "#b22222", "蓝金": "#1e3a5f", "绿金": "#2e5a3e",
  "深蓝": "#1e3a5f", "深灰": "#4a4a4a", "驼色": "#c19a6b", "浅蓝": "#add8e6",
  "浅灰": "#d3d3d3", "浅棕": "#d2b48c"
}

export default function CustomPage() {
  const router = useRouter()
  
  const [gender, setGender] = useState<Gender>(null)
  const [femaleCategory, setFemaleCategory] = useState<FemaleCategory | null>(null)
  const [maleCategory, setMaleCategory] = useState<MaleCategory | null>(null)
  const [expandedCategory, setExpandedCategory] = useState<"pattern" | "fabric" | null>("pattern")
  const [patternSelections, setPatternSelections] = useState<Record<string, string>>({})
  const [selectedFabricBrand, setSelectedFabricBrand] = useState<string>("")
  const [selectedFabric, setSelectedFabric] = useState<string>("")
  const [selectedColor, setSelectedColor] = useState<string>("")
  const [agreedToTerms, setAgreedToTerms] = useState(false)

  const currentCategory = gender === "female" ? femaleCategory : maleCategory
  const currentCategoryConfig = gender === "female" 
    ? (femaleCategory ? categoryConfig.female[femaleCategory] : null)
    : (maleCategory ? categoryConfig.male[maleCategory] : null)

  const currentPatternOptions = useMemo(() => {
    if (gender === "female" && femaleCategory === "qipao") {
      return qipaoPatternOptions
    }
    if (gender === "male" && maleCategory) {
      return malePatternOptions[maleCategory]
    }
    return {}
  }, [gender, femaleCategory, maleCategory])

  const currentFabricOptions = useMemo(() => {
    if (gender === "female" && femaleCategory === "qipao") {
      return {
        "Ruffo Coli品牌": fabricOptions.qipao_ruffo,
        "其他品牌": fabricOptions.qipao_other
      }
    }
    if (gender === "male" && maleCategory) {
      if (maleCategory === "shirt") {
        return { "面料选择": fabricOptions.shirt }
      }
      if (maleCategory === "tangzhuang") {
        return { "面料选择": fabricOptions.tangzhuang }
      }
      return { "面料选择": fabricOptions.male_common }
    }
    return {}
  }, [gender, femaleCategory, maleCategory])

  const selectedFabricInfo = useMemo(() => {
    if (!selectedFabricBrand || !selectedFabric) return null
    const fabrics = currentFabricOptions[selectedFabricBrand]
    return fabrics?.find(f => f.name === selectedFabric)
  }, [selectedFabricBrand, selectedFabric, currentFabricOptions])

  const basePrice = currentCategoryConfig?.basePrice || 0
  const fabricPriceDiff = selectedFabricInfo?.price || 0
  const totalPrice = basePrice + fabricPriceDiff

  const hasPatternOptions = Object.keys(currentPatternOptions).length > 0
  const isPatternComplete = useMemo(() => {
    if (!hasPatternOptions) return true
    return Object.entries(currentPatternOptions)
      .filter(([, opt]) => opt.required)
      .every(([key]) => patternSelections[key])
  }, [patternSelections, currentPatternOptions, hasPatternOptions])

  const isFabricComplete = selectedFabric && selectedColor
  const canSubmit = isPatternComplete && isFabricComplete && currentCategory && agreedToTerms

  const resetSelections = () => {
    setPatternSelections({})
    setSelectedFabricBrand("")
    setSelectedFabric("")
    setSelectedColor("")
  }

  const handleGenderSelect = (g: Gender) => {
    setGender(g)
    setFemaleCategory(null)
    setMaleCategory(null)
    resetSelections()
  }

  const handleCategorySelect = (cat: string) => {
    resetSelections()
    if (gender === "female") {
      setFemaleCategory(cat as FemaleCategory)
    } else {
      setMaleCategory(cat as MaleCategory)
    }
  }

  const handlePatternSelect = (key: string, value: string) => {
    setPatternSelections(prev => ({ ...prev, [key]: value }))
  }

  const handleSubmit = () => {
    if (!canSubmit) return
    router.push("/order/confirm?sourceType=full_custom")
  }

  const patternSelectedCount = Object.keys(patternSelections).length
  const patternRequiredCount = Object.entries(currentPatternOptions).filter(([, opt]) => opt.required).length

  // 当前步骤：0=选类型，1=选品类，2=配置选项
  const currentStep = !gender ? 0 : !currentCategory ? 1 : 2

  const steps = [
    { label: "选择类型" },
    { label: "选择品类" },
    { label: "配置定制" },
    { label: "确认下单" },
  ]

  return (
    <MiniAppLayout>
      <div className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="px-4 pt-3 pb-0">
          <h1 className="text-base font-serif font-semibold text-center text-foreground mb-3">自主定制</h1>
          {/* 流程步骤引导 */}
          <div className="flex items-center justify-between px-2 pb-3">
            {steps.map((step, idx) => (
              <div key={step.label} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium transition-colors",
                    idx < currentStep
                      ? "bg-primary text-primary-foreground"
                      : idx === currentStep
                        ? "bg-primary text-primary-foreground ring-4 ring-primary/20"
                        : "bg-muted text-muted-foreground"
                  )}>
                    {idx < currentStep ? <Check className="w-3 h-3" /> : idx + 1}
                  </div>
                  <span className={cn(
                    "text-[10px] mt-1 whitespace-nowrap",
                    idx === currentStep ? "text-primary font-medium" : "text-muted-foreground"
                  )}>
                    {step.label}
                  </span>
                </div>
                {idx < steps.length - 1 && (
                  <div className={cn(
                    "h-px flex-1 mx-1 mb-4 transition-colors",
                    idx < currentStep ? "bg-primary" : "bg-border"
                  )} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {!gender && (
        <div className="p-6">
          <h2 className="text-center text-lg font-medium mb-6">请选择定制类型</h2>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => handleGenderSelect("female")}
              className="p-6 border-2 border-border rounded-xl hover:border-primary hover:bg-primary/5 transition-all flex flex-col items-center gap-3"
            >
              <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center text-2xl">
                👗
              </div>
              <span className="font-medium">女士定制</span>
              <span className="text-xs text-muted-foreground">旗袍</span>
            </button>
            <button
              onClick={() => handleGenderSelect("male")}
              className="p-6 border-2 border-border rounded-xl hover:border-primary hover:bg-primary/5 transition-all flex flex-col items-center gap-3"
            >
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-2xl">
                🎩
              </div>
              <span className="font-medium">男士定制</span>
              <span className="text-xs text-muted-foreground">青年装、中山装、衬衫、唐装、西装</span>
            </button>
          </div>
        </div>
      )}

      {gender && !currentCategory && (
        <div className="p-6">
          <div className="flex items-center gap-2 mb-6">
            <button onClick={() => setGender(null)} className="text-muted-foreground hover:text-foreground">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h2 className="text-lg font-medium">
              {gender === "female" ? "女士定制" : "男士定制"} - 选择品类
            </h2>
          </div>
          
          {gender === "female" ? (
            <div className="grid grid-cols-1 gap-4">
              <button
                onClick={() => handleCategorySelect("qipao")}
                className="p-6 border-2 border-border rounded-xl hover:border-primary hover:bg-primary/5 transition-all flex items-center gap-4"
              >
                <div className="w-20 h-24 bg-secondary rounded-lg flex items-center justify-center text-3xl">
                  👘
                </div>
                <div className="text-left">
                  <span className="font-medium text-lg">旗袍</span>
                  <p className="text-sm text-muted-foreground mt-1">10项版型选择 + 面料定制</p>
                  <p className="text-sm text-primary mt-1">起价 ¥4,999</p>
                </div>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3">
              {Object.entries(categoryConfig.male).map(([key, config]) => (
                <button
                  key={key}
                  onClick={() => handleCategorySelect(key)}
                  className="p-4 border-2 border-border rounded-xl hover:border-primary hover:bg-primary/5 transition-all flex items-center gap-4"
                >
                  <div className="w-16 h-20 bg-secondary rounded-lg flex items-center justify-center text-2xl">
                    {key === "youthWear" && "🧥"}
                    {key === "zhongshan" && "🎖️"}
                    {key === "shirt" && "👔"}
                    {key === "tangzhuang" && "🥋"}
                    {key === "suit" && "🤵"}
                  </div>
                  <div className="text-left flex-1">
                    <span className="font-medium">{config.name}</span>
                    <p className="text-sm text-primary mt-1">起价 ¥{config.basePrice.toLocaleString()}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {currentCategory && (
        <div>
          <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
            <button 
              onClick={() => {
                if (gender === "female") setFemaleCategory(null)
                else setMaleCategory(null)
                resetSelections()
              }} 
              className="text-muted-foreground hover:text-foreground"
            >
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h2 className="font-medium">{currentCategoryConfig?.name}定制</h2>
          </div>

          <div className="px-4 pb-48">
            {hasPatternOptions && (
              <div className="mt-4 border border-border rounded-xl overflow-hidden">
                <button
                  onClick={() => setExpandedCategory(expandedCategory === "pattern" ? null : "pattern")}
                  className="w-full px-4 py-3 flex items-center justify-between bg-card hover:bg-muted/30 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-medium">版型选择</span>
                    <span className="text-xs text-muted-foreground">
                      ({patternSelectedCount}/{patternRequiredCount})
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {isPatternComplete && <Check className="w-4 h-4 text-green-500" />}
                    <ChevronDown className={cn("w-5 h-5 transition-transform", expandedCategory === "pattern" && "rotate-180")} />
                  </div>
                </button>
                
                {expandedCategory === "pattern" && (
                  <div className="px-4 py-4 border-t border-border space-y-4">
                    {Object.entries(currentPatternOptions).map(([key, option]) => (
                      <div key={key}>
                        <div className="flex items-center gap-1 mb-2">
                          <span className="text-sm font-medium">{option.label}</span>
                          {option.required && <span className="text-xs text-destructive">*</span>}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {option.options.map((opt) => (
                            <button
                              key={opt}
                              onClick={() => handlePatternSelect(key, opt)}
                              className={cn(
                                "px-3 py-1.5 text-xs rounded-md border transition-all",
                                patternSelections[key] === opt
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-border hover:border-primary"
                              )}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="mt-4 border border-border rounded-xl overflow-hidden">
              <button
                onClick={() => setExpandedCategory(expandedCategory === "fabric" ? null : "fabric")}
                className="w-full px-4 py-3 flex items-center justify-between bg-card hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="font-medium">面料选择</span>
                </div>
                <div className="flex items-center gap-2">
                  {isFabricComplete && <Check className="w-4 h-4 text-green-500" />}
                  <ChevronDown className={cn("w-5 h-5 transition-transform", expandedCategory === "fabric" && "rotate-180")} />
                </div>
              </button>
              
              {expandedCategory === "fabric" && (
                <div className="px-4 py-4 border-t border-border space-y-4">
                  {Object.entries(currentFabricOptions).map(([brand, fabrics]) => (
                    <div key={brand}>
                      <h4 className="text-sm font-medium mb-2">{brand}</h4>
                      <div className="space-y-2">
                        {fabrics.map((fabric) => (
                          <button
                            key={fabric.name}
                            onClick={() => {
                              setSelectedFabricBrand(brand)
                              setSelectedFabric(fabric.name)
                              setSelectedColor("")
                            }}
                            className={cn(
                              "w-full p-3 rounded-lg border text-left transition-all",
                              selectedFabric === fabric.name
                                ? "border-primary bg-primary/5"
                                : "border-border hover:border-primary/50"
                            )}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm">{fabric.name}</span>
                              {fabric.price > 0 && (
                                <span className="text-xs text-primary">+¥{fabric.price}</span>
                              )}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}

                  {selectedFabricInfo && (
                    <div>
                      <h4 className="text-sm font-medium mb-2">颜色选择</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedFabricInfo.colors.map((color) => (
                          <button
                            key={color}
                            onClick={() => setSelectedColor(color)}
                            className={cn(
                              "flex items-center gap-2 px-3 py-2 rounded-lg border transition-all",
                              selectedColor === color
                                ? "border-primary bg-primary/5"
                                : "border-border hover:border-primary/50"
                            )}
                          >
                            <span 
                              className="w-4 h-4 rounded-full border border-border/50"
                              style={{ backgroundColor: colorMap[color] || "#888" }}
                            />
                            <span className="text-xs">{color}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

          </div>

          <div className="fixed bottom-16 left-1/2 -translate-x-1/2 w-full max-w-lg z-50 bg-card border-t border-border shadow-lg">
            {/* 协议勾选行 */}
            <div className="flex items-center gap-2 px-4 py-2 border-b border-border/50">
              <Checkbox
                id="terms"
                checked={agreedToTerms}
                onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
              />
              <label htmlFor="terms" className="text-xs text-muted-foreground leading-relaxed cursor-pointer">
                我已阅读并同意<span className="text-primary">《定制服务协议》</span>，了解定制商品不支持无理由退换
              </label>
            </div>
            {/* 价格与按钮行 */}
            <div className="flex items-center justify-between h-14 px-4">
              <div>
                <p className="text-xs text-muted-foreground">预估价格</p>
                <p className="text-xl font-bold text-primary">¥{totalPrice.toLocaleString()}</p>
              </div>
              <Button
                size="lg"
                disabled={!canSubmit}
                onClick={handleSubmit}
                className="px-8 gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                去定制
              </Button>
            </div>
          </div>
        </div>
      )}
    </MiniAppLayout>
  )
}
