"use client"

import { PageLayout } from "@/components/page-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, CheckCircle, Gamepad2, Link2, Copy, Check } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

const steps = [
  {
    number: 1,
    title: "安裝 FiveM",
    description: "前往 FiveM 官方網站下載並安裝客戶端",
    icon: Download,
    iconColor: "text-orange-400",
    iconBg: "bg-orange-500/20",
  },
  {
    number: 2,
    title: "取得白名單",
    description: "加入 Discord 完成白名單申請",
    icon: CheckCircle,
    iconColor: "text-green-400",
    iconBg: "bg-green-500/20",
  },
  {
    number: 3,
    title: "開始遊玩",
    description: "連線到伺服器開始你的 RP 之旅",
    icon: Gamepad2,
    iconColor: "text-purple-400",
    iconBg: "bg-purple-500/20",
  },
]

export default function ConnectPage() {
  const [copied, setCopied] = useState(false)
  const [copiedCommand, setCopiedCommand] = useState(false)

  const copyAddress = () => {
    navigator.clipboard.writeText("play.icarus-fivem.com")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const copyCommand = () => {
    navigator.clipboard.writeText("connect play.icarus-fivem.com")
    setCopiedCommand(true)
    setTimeout(() => setCopiedCommand(false), 2000)
  }

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative py-20">
        <div 
          className="absolute inset-0 bg-cover bg-center -z-10"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1493711662062-fa541f7f3d24?w=1920&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-background/80" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">如何連線</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              跟隨以下步驟，輕鬆加入 台灣之都全RP
            </p>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-16 relative">
        <div 
          className="absolute inset-0 bg-cover bg-center -z-10"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1493711662062-fa541f7f3d24?w=1920&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-background/85" />
        </div>

        <div className="container mx-auto px-4 relative">
          {/* Steps Grid */}
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
            {steps.map((step) => (
              <Card key={step.number} className="glass-card p-6 text-center">
                <div className={`w-16 h-16 rounded-xl ${step.iconBg} flex items-center justify-center mx-auto mb-4`}>
                  <step.icon className={`h-8 w-8 ${step.iconColor}`} />
                </div>
                <div className="text-purple-400 text-sm mb-1">步驟 {step.number}</div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </Card>
            ))}
          </div>

          {/* Connection Info */}
          <Card className="glass-card p-8 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">連線資訊</h2>

            {/* Method 1: Direct Connect */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-purple-400 mb-4">
                方法一：直接連線（推薦）
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                點擊下方按鈕直接啟動 FiveM 並連線到伺服器：
              </p>
              <Button asChild className="w-full bg-purple-600 hover:bg-purple-700">
                <Link href="fivem://connect/play.icarus-fivem.com">
                  <Gamepad2 className="h-4 w-4 mr-2" />
                  點擊直接連線到伺服器
                </Link>
              </Button>
            </div>

            {/* Method 2: F8 Console */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-purple-400 mb-4">
                方法二：使用 F8 控制台
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                啟動 FiveM 後按 F8 開啟控制台，輸入以下指令：
              </p>
              <div className="flex items-center gap-3 bg-secondary/50 rounded-lg p-4">
                <code className="flex-1 text-cyan-400 font-mono">connect play.icarus-fivem.com</code>
                <Button variant="ghost" size="icon" onClick={copyCommand}>
                  {copiedCommand ? <Check className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            {/* Method 3: Server Browser */}
            <div>
              <h3 className="text-lg font-semibold text-purple-400 mb-4">
                方法三：伺服器瀏覽器
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                在 FiveM 伺服器瀏覽器中搜尋以下地址：
              </p>
              <div className="flex items-center gap-3 bg-secondary/50 rounded-lg p-4">
                <Link2 className="h-5 w-5 text-cyan-400 shrink-0" />
                <span className="flex-1 text-cyan-400 font-mono">play.icarus-fivem.com</span>
                <Button variant="ghost" size="icon" onClick={copyAddress}>
                  {copied ? <Check className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </PageLayout>
  )
}
