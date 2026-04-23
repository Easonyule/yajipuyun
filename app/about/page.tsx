"use client"

import Image from "next/image"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { MiniAppLayout } from "@/components/mini-app-layout"

export default function AboutPage() {
  return (
    <MiniAppLayout showTabBar={false}>
      <div className="min-h-screen bg-[#1a3a2e]">
        {/* 返回按钮 */}
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-lg z-50 flex items-center px-4 pt-4 pb-2">
          <Link
            href="/"
            className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 backdrop-blur"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </Link>
        </div>

        {/* 封面区 - 品牌主视觉 */}
        <section className="relative h-screen flex items-center justify-center">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E5%93%81%E7%89%8C%E4%B8%BB%E8%89%B2%E8%B0%83-ar3Ioi92xZvfAHodV2t6HjRzMnoCbI.png"
            alt="雅集璞韵"
            fill
            className="object-cover"
            priority
          />
        </section>

        {/* 品牌理念区 - 参考关于我们图片内容 */}
        <section className="relative min-h-screen flex items-center justify-center">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E5%85%B3%E4%BA%8E%E6%88%91%E4%BB%AC-h4JxmMbn248hAyPeG5qASuPwiuvfDj.png"
            alt="关于雅集璞韵"
            fill
            className="object-cover"
          />
        </section>

        {/* 品牌核心价值 */}
        <section className="relative bg-[#0f2a1e] px-8 py-16">
          {/* 花卉装饰纹样 - 左上 */}
          <div className="absolute top-0 left-0 w-40 h-40 opacity-10">
            <svg viewBox="0 0 200 200" className="w-full h-full fill-[#6ba896]">
              <path d="M100,20 C80,20 60,40 60,60 C40,60 20,80 20,100 C20,120 40,140 60,140 C60,160 80,180 100,180 C120,180 140,160 140,140 C160,140 180,120 180,100 C180,80 160,60 140,60 C140,40 120,20 100,20 Z" />
            </svg>
          </div>

          <div className="relative z-10 text-center max-w-sm mx-auto">
            <div className="inline-flex items-center gap-3 mb-8">
              <div className="h-px w-12 bg-[#6ba896]" />
              <span className="text-[#6ba896] text-xs tracking-[0.3em]">BRAND STORY</span>
              <div className="h-px w-12 bg-[#6ba896]" />
            </div>

            <h2 className="text-[#c8ddd6] font-serif text-2xl tracking-widest mb-8">品牌故事</h2>

            <div className="space-y-6 text-[#8db8a8] text-sm leading-relaxed text-left">
              <p>
                雅集璞韵，诞生于对中国传统服饰文化的深厚热爱与现代审美的融合探索。我们相信，旗袍不仅仅是一件衣服，更是一种文化态度，一种生活方式。
              </p>
              <p>
                我们不为旗袍设限，不给旗袍贴标签。无论谁赋予它怎样刻板的定义，旗袍就是它本身——一条纯粹的中式连衣裙。
              </p>
              <p>
                旗袍不是任何风格的代名词，它可以成为任何风格。像所有日常的连衣裙一样，它不因身材、场合受限，也可以是女性衣柜里的必备选择。
              </p>
            </div>
          </div>
        </section>

        {/* 品牌愿景 */}
        <section className="bg-[#162b20] px-8 py-16">
          <div className="max-w-sm mx-auto text-center">
            <div className="inline-flex items-center gap-3 mb-8">
              <div className="h-px w-12 bg-[#6ba896]" />
              <span className="text-[#6ba896] text-xs tracking-[0.3em]">VISION</span>
              <div className="h-px w-12 bg-[#6ba896]" />
            </div>

            <h2 className="text-[#c8ddd6] font-serif text-2xl tracking-widest mb-8">品牌理念</h2>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { zh: "传承", en: "Heritage", desc: "传统与时兴相合" },
                { zh: "创新", en: "Innovation", desc: "古典与现代共鸣" },
                { zh: "融合", en: "Fusion", desc: "融合东方美与西方相" },
                { zh: "自由", en: "Freedom", desc: "华而不绚，贵而不娇" },
              ].map((item) => (
                <div
                  key={item.zh}
                  className="bg-white/5 rounded-xl p-4 border border-white/10"
                >
                  <p className="text-[#c8ddd6] font-serif text-xl mb-1">{item.zh}</p>
                  <p className="text-[#6ba896] text-[10px] tracking-widest mb-2">{item.en}</p>
                  <p className="text-[#8db8a8] text-[11px] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <blockquote className="border-l-2 border-[#6ba896] pl-4 text-left">
              <p className="text-[#c8ddd6] font-serif text-base leading-loose">
                雅中溯醇美
              </p>
              <p className="text-[#c8ddd6] font-serif text-base leading-loose">
                焕女性新活力
              </p>
            </blockquote>
          </div>
        </section>

        {/* 服务承诺 */}
        <section className="bg-[#0f2a1e] px-8 py-16">
          <div className="max-w-sm mx-auto">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="h-px w-12 bg-[#6ba896]" />
                <span className="text-[#6ba896] text-xs tracking-[0.3em]">SERVICE</span>
                <div className="h-px w-12 bg-[#6ba896]" />
              </div>
              <h2 className="text-[#c8ddd6] font-serif text-2xl tracking-widest">服务承诺</h2>
            </div>

            <div className="space-y-4">
              {[
                { title: "专属定制", desc: "每一件旗袍均按照您的身材数据量身定制，打造专属于您的独一无二" },
                { title: "匠心工艺", desc: "传承百年手工技艺，每道工序精益求精，从面料到细节一丝不苟" },
                { title: "优质面料", desc: "精选国内外优质丝绸、香云纱、宋锦等名贵面料，触感柔滑舒适" },
                { title: "售后无忧", desc: "专业客服全程跟踪，收货后如有不满意可申请免费修改" },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 items-start bg-white/5 rounded-xl p-4 border border-white/10"
                >
                  <div className="w-1 h-full min-h-[2.5rem] bg-[#6ba896] rounded-full flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[#c8ddd6] font-medium mb-1">{item.title}</p>
                    <p className="text-[#8db8a8] text-xs leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 底部 */}
        <section className="bg-[#0a1f16] px-8 py-12 text-center">
          <div className="text-[#6ba896] font-serif text-3xl tracking-widest mb-3">雅集璞韵</div>
          <div className="text-[#4a7a66] text-xs tracking-widest">YAJI PUYUN</div>
          <div className="mt-6 h-px bg-[#1e4030] max-w-[120px] mx-auto" />
          <p className="text-[#4a7a66] text-xs mt-4">传统与时兴相合，古典与现代共鸣</p>
        </section>
      </div>
    </MiniAppLayout>
  )
}
