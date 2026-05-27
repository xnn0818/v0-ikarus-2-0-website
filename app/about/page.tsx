import { PageLayout } from "@/components/page-layout"
import { Card } from "@/components/ui/card"
import { Gamepad2, Users, Zap, Target, MapPin, Skull, UserCircle } from "lucide-react"

export default function AboutPage() {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative py-20">
        <div 
          className="absolute inset-0 bg-cover bg-center -z-10"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1920&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-background/80" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">關於台灣之都全RP</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              我們致力於打造台灣最有趣的半 RP FiveM 伺服器，結合角色扮演與多元遊戲模式，
              從 2023 年成立至今，已經累積了超過千名活躍玩家。
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 relative">
        <div 
          className="absolute inset-0 bg-cover bg-center -z-10"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1920&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-background/85" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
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
    </PageLayout>
  )
}
