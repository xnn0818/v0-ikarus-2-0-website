"use client"

import { PageLayout } from "@/components/page-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { HardHat, Droplets, ArrowRight } from "lucide-react"
import { useState } from "react"

const jobGuides = {
  miner: {
    title: "礦工工作指南",
    description: "完整的礦工工作流程說明",
    icon: HardHat,
    iconColor: "text-yellow-400",
    iconBg: "bg-yellow-500/20",
    steps: [
      {
        title: "開始工作",
        items: [
          "歡迎來到礦工工作",
          { text: "您的任務是在 ", highlight: "-1 層", suffix: " 挖掘隧道" },
          { text: "前往", highlight: "更衣室", suffix: "穿上公司制服" },
          { text: "前往", highlight: "儲藏室", suffix: "領取裝備" },
        ],
      },
      {
        title: "工作流程",
        items: [
          "使用鎬子開始挖掘礦石",
          "將礦石放入礦車運送",
          "定期休息避免過度疲勞",
          "完成任務後回報工頭",
        ],
      },
      {
        title: "注意事項",
        items: [
          "請遵守安全規範",
          "發現危險立即撤離",
          "不要獨自進入深層區域",
          "保持與其他礦工的聯繫",
        ],
      },
    ],
  },
  oilrig: {
    title: "鑽油平台工作指南",
    description: "完整的鑽油平台工作流程說明",
    icon: Droplets,
    iconColor: "text-cyan-400",
    iconBg: "bg-cyan-500/20",
    steps: [
      {
        title: "開始工作",
        items: [
          "歡迎來到鑽油平台",
          "前往更衣室更換工作服",
          "領取安全帽和工具包",
          "參加每日安全會議",
        ],
      },
      {
        title: "工作流程",
        items: [
          "檢查鑽井設備狀態",
          "監控油壓和溫度",
          "處理緊急情況",
          "記錄每日生產數據",
        ],
      },
      {
        title: "注意事項",
        items: [
          "遵守海上作業安全規範",
          "注意天氣變化",
          "定期檢查安全設備",
          "保持通訊暢通",
        ],
      },
    ],
  },
}

type JobType = keyof typeof jobGuides

export default function JobGuidePage() {
  const [selectedJob, setSelectedJob] = useState<JobType>("miner")
  const currentGuide = jobGuides[selectedJob]

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative py-20">
        <div 
          className="absolute inset-0 bg-cover bg-center -z-10"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=1920&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-background/80" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">工作指南</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              詳細的職業工作指南，幫助您快速上手各種工作
            </p>
          </div>

          {/* Job Selection */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Button
              variant={selectedJob === "miner" ? "default" : "outline"}
              onClick={() => setSelectedJob("miner")}
              className={selectedJob === "miner" ? "bg-yellow-500 hover:bg-yellow-600" : ""}
            >
              <HardHat className="h-4 w-4 mr-2" />
              礦工工作指南
            </Button>
            <Button
              variant={selectedJob === "oilrig" ? "default" : "outline"}
              onClick={() => setSelectedJob("oilrig")}
              className={selectedJob === "oilrig" ? "bg-cyan-500 hover:bg-cyan-600" : ""}
            >
              <Droplets className="h-4 w-4 mr-2" />
              鑽油平台工作指南
            </Button>
          </div>
        </div>
      </section>

      {/* Guide Content */}
      <section className="py-16 relative">
        <div 
          className="absolute inset-0 bg-cover bg-center -z-10"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=1920&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-background/85" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto space-y-6">
            {/* Guide Header */}
            <Card className="glass-card p-6">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl ${currentGuide.iconBg} flex items-center justify-center`}>
                  <currentGuide.icon className={`h-6 w-6 ${currentGuide.iconColor}`} />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-orange-400">{currentGuide.title}</h2>
                  <p className="text-muted-foreground text-sm">{currentGuide.description}</p>
                </div>
              </div>
            </Card>

            {/* Steps */}
            {currentGuide.steps.map((step, stepIndex) => (
              <Card key={stepIndex} className="glass-card p-6">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl ${currentGuide.iconBg} flex items-center justify-center shrink-0`}>
                    <currentGuide.icon className={`h-6 w-6 ${currentGuide.iconColor}`} />
                  </div>
                  <div className="flex-1">
                    <div className="text-purple-400 text-sm mb-1">步驟 {stepIndex + 1}</div>
                    <h3 className="text-lg font-semibold text-orange-400 mb-4">{step.title}</h3>
                    <div className="space-y-3">
                      {step.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex items-center gap-3 bg-secondary/30 rounded-lg p-3">
                          <ArrowRight className="h-4 w-4 text-cyan-400 shrink-0" />
                          <span className="text-muted-foreground text-sm">
                            {typeof item === "string" ? (
                              item
                            ) : (
                              <>
                                {item.text}
                                <span className="text-cyan-400">{item.highlight}</span>
                                {item.suffix}
                              </>
                            )}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
