"use client"

import { PageLayout } from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Link2, Users, Zap, Gamepad2, Target, MapPin, Skull, UserCircle, RefreshCw, Copy, Check } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function HomePage() {
  const [copied, setCopied] = useState(false)

  const copyAddress = () => {
    navigator.clipboard.writeText("play.icarus-fivem.com")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1920&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>

        <div className="container mx-auto px-4 relative z-10 py-20">
          <div className="text-center max-w-4xl mx-auto mb-12">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="gradient-text">歡迎來到台灣之都全RP</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              台灣半 RP FiveM 伺服器 • 多元遊戲模式
              <br />
              專業團隊 • 活躍社群
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-purple-600 hover:bg-purple-700">
                <Link href="/connect">
                  <Link2 className="mr-2 h-5 w-5" />
                  立即加入遊戲
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="https://discord.gg/icarus" target="_blank">
                  <Users className="mr-2 h-5 w-5" />
                  加入 Discord
                </Link>
              </Button>
            </div>
          </div>

          {/* Server Status Card */}
          <Card className="max-w-4xl mx-auto glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                  <Gamepad2 className="h-5 w-5 text-cyan-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">台灣之都全RP</span>
                    <span className="text-xs bg-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded">FiveM 伺服器</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-green-400">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    上線中
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <span>0 秒 更新</span>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <RefreshCw className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-secondary/50 rounded-lg p-4">
                <div className="flex items-center gap-2 text-muted-foreground text-xs mb-1">
                  <Users className="h-3 w-3" />
                  線上人數
                </div>
                <div className="text-2xl font-bold">
                  0<span className="text-muted-foreground text-sm font-normal"> / 48</span>
                </div>
              </div>
              <div className="bg-secondary/50 rounded-lg p-4">
                <div className="flex items-center gap-2 text-muted-foreground text-xs mb-1">
                  <Users className="h-3 w-3" />
                  入座容量
                </div>
                <div className="text-2xl font-bold">0%</div>
                <div className="text-muted-foreground text-xs">--</div>
              </div>
              <div className="bg-secondary/50 rounded-lg p-4">
                <div className="flex items-center gap-2 text-muted-foreground text-xs mb-1">
                  <Zap className="h-3 w-3 text-orange-400" />
                  延遲回應
                </div>
                <div className="text-2xl font-bold">15<span className="text-sm">ms</span></div>
                <div className="text-green-400 text-xs">極低延遲</div>
              </div>
              <div className="bg-secondary/50 rounded-lg p-4">
                <div className="flex items-center gap-2 text-muted-foreground text-xs mb-1">
                  <Target className="h-3 w-3" />
                  伺服器穩定度
                </div>
                <div className="text-2xl font-bold">99.9%</div>
                <div className="text-green-400 text-xs">持續運行</div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 w-0" />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>0</span>
                <span>0 / 48 玩家在線</span>
                <span>48</span>
              </div>
            </div>

            {/* Connect Section */}
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <div className="flex-1 bg-secondary/50 rounded-lg p-4 w-full">
                <div className="text-xs text-muted-foreground mb-1">連線位址</div>
                <div className="flex items-center justify-between">
                  <span className="text-cyan-400 font-mono">play.icarus-fivem.com</span>
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={copyAddress}>
                    {copied ? <Check className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
              <Button className="bg-cyan-500 hover:bg-cyan-600 whitespace-nowrap">
                <Link2 className="mr-2 h-4 w-4" />
                加入遊戲
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold gradient-text-cyan mb-4">為什麼選擇我們？</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              台灣之都全RP 提供最佳的遊戲體驗，讓你享受多元玩法與穩定環境
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="glass-card p-6">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-4">
                <Gamepad2 className="h-6 w-6 text-cyan-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">半 RP 模式</h3>
              <p className="text-muted-foreground text-sm">
                結合角色扮演元素與娛樂性遊戲模式，玩家可以自由選擇參與 RP 劇情或是競技對戰，享受最大的遊戲自由度。
              </p>
            </Card>

            <Card className="glass-card p-6">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-cyan-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">多元玩法</h3>
              <p className="text-muted-foreground text-sm">
                空投爭奪、地盤戰、毒區對戰等多種遊戲模式，無論你喜歡哪種玩法，都能在這裡找到樂趣。
              </p>
            </Card>

            <Card className="glass-card p-6">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-cyan-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">穩定運行</h3>
              <p className="text-muted-foreground text-sm">
                高效能伺服器，24/7 穩定運行，採用最新技術，確保流暢的遊戲體驗和最低延遲。
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Game Modes Section */}
      <section className="py-20 relative">
        <div 
          className="absolute inset-0 bg-cover bg-center -z-10"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1920&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-background/80" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold gradient-text-cyan mb-4">遊戲模式</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Card className="glass-card p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center shrink-0">
                  <Target className="h-6 w-6 text-orange-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-orange-400 mb-2">空投爭奪戰</h3>
                  <p className="text-muted-foreground text-sm">
                    定時空投降落，玩家可以組隊或單人爭奪稀有物資和裝備。考驗團隊合作與戰術策略。
                  </p>
                </div>
              </div>
            </Card>

            <Card className="glass-card p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center shrink-0">
                  <MapPin className="h-6 w-6 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-purple-400 mb-2">地盤爭奪</h3>
                  <p className="text-muted-foreground text-sm">
                    幫派可以佔領地盤，爭奪地盤控制權。成功佔領後獲得豐富獎勵和收入來源。
                  </p>
                </div>
              </div>
            </Card>

            <Card className="glass-card p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center shrink-0">
                  <Skull className="h-6 w-6 text-green-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-green-400 mb-2">毒區對戰</h3>
                  <p className="text-muted-foreground text-sm">
                    在危險毒區中生存與戰鬥，收集稀有資源，挑戰極限生存能力。
                  </p>
                </div>
              </div>
            </Card>

            <Card className="glass-card p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center shrink-0">
                  <UserCircle className="h-6 w-6 text-pink-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-pink-400 mb-2">角色扮演</h3>
                  <p className="text-muted-foreground text-sm">
                    創建獨特角色，體驗多種職業生涯，從合法工作到地下活動，打造專屬故事線。
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-background to-secondary/20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-6">準備好加入了嗎？</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            立即加入台灣之都全RP，與數百位玩家一起體驗最精彩的 FiveM 遊戲世界
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-purple-600 hover:bg-purple-700">
              <Link href="/install">
                查看安裝指南
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/connect">
                如何連線
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
