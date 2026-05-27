import { PageLayout } from "@/components/page-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, Link2, Monitor, Check, AlertTriangle, ChevronDown, HardDrive, Wifi, MemoryStick } from "lucide-react"
import Link from "next/link"

const systemRequirements = [
  { label: "作業系統", value: "Windows 10 (64-bit) 或更新版本", icon: Monitor },
  { label: "GTA V 版本", value: "Steam 或 Epic Games 正版", icon: Check },
  { label: "記憶體", value: "建議 8GB RAM 以上", icon: MemoryStick },
  { label: "儲存空間", value: "至少 72GB 可用空間", icon: HardDrive },
  { label: "網路", value: "穩定的網際網路連線", icon: Wifi },
]

export default function InstallPage() {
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
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">遊戲安裝指南</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              完整的 FiveM 安裝教學與伺服器連線指南
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Button asChild className="bg-orange-500 hover:bg-orange-600">
              <Link href="https://fivem.net/" target="_blank">
                <Download className="h-4 w-4 mr-2" />
                安裝 FiveM
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/connect">
                <Link2 className="h-4 w-4 mr-2" />
                連接伺服器
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* System Requirements */}
      <section className="py-16 relative">
        <div 
          className="absolute inset-0 bg-cover bg-center -z-10"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1920&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-background/85" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto">
            <Card className="glass-card p-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center shrink-0">
                  <Monitor className="h-6 w-6 text-cyan-400" />
                </div>
                <div>
                  <div className="text-purple-400 text-sm mb-1">步驟 1</div>
                  <h2 className="text-xl font-semibold text-orange-400">確認系統需求</h2>
                </div>
              </div>

              <div className="space-y-3">
                {systemRequirements.map((req) => (
                  <div key={req.label} className="flex items-center gap-3 bg-secondary/30 rounded-lg p-4">
                    <Check className="h-5 w-5 text-green-400 shrink-0" />
                    <span className="text-cyan-400 font-medium">{req.label}:</span>
                    <span className="text-muted-foreground">{req.value}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-3 bg-yellow-500/10 rounded-lg p-4 border border-yellow-500/30">
                <AlertTriangle className="h-5 w-5 text-yellow-400 shrink-0" />
                <span className="text-yellow-400 text-sm">請確保您擁有 GTA V 正版遊戲才能遊玩</span>
              </div>
            </Card>

            <div className="flex justify-center my-6">
              <ChevronDown className="h-8 w-8 text-cyan-400 animate-bounce" />
            </div>

            {/* Step 2: Download FiveM */}
            <Card className="glass-card p-6 mb-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center shrink-0">
                  <Download className="h-6 w-6 text-orange-400" />
                </div>
                <div>
                  <div className="text-purple-400 text-sm mb-1">步驟 2</div>
                  <h2 className="text-xl font-semibold text-orange-400">下載 FiveM</h2>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 bg-secondary/30 rounded-lg p-4">
                  <span className="text-muted-foreground">前往 FiveM 官方網站下載客戶端</span>
                </div>
                <div className="flex items-center gap-3 bg-secondary/30 rounded-lg p-4">
                  <span className="text-muted-foreground">執行安裝程式並選擇安裝位置</span>
                </div>
                <div className="flex items-center gap-3 bg-secondary/30 rounded-lg p-4">
                  <span className="text-muted-foreground">等待安裝完成並啟動 FiveM</span>
                </div>
              </div>

              <div className="mt-6">
                <Button asChild className="w-full bg-orange-500 hover:bg-orange-600">
                  <Link href="https://fivem.net/" target="_blank">
                    <Download className="h-4 w-4 mr-2" />
                    前往 FiveM 官網下載
                  </Link>
                </Button>
              </div>
            </Card>

            {/* Step 3: Connect to Server */}
            <Card className="glass-card p-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center shrink-0">
                  <Link2 className="h-6 w-6 text-green-400" />
                </div>
                <div>
                  <div className="text-purple-400 text-sm mb-1">步驟 3</div>
                  <h2 className="text-xl font-semibold text-orange-400">連接伺服器</h2>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 bg-secondary/30 rounded-lg p-4">
                  <span className="text-muted-foreground">啟動 FiveM 後，按下 F8 開啟控制台</span>
                </div>
                <div className="flex items-center gap-3 bg-secondary/30 rounded-lg p-4">
                  <span className="text-muted-foreground">
                    輸入 <code className="text-cyan-400 bg-secondary/50 px-2 py-1 rounded">connect play.icarus-fivem.com</code>
                  </span>
                </div>
                <div className="flex items-center gap-3 bg-secondary/30 rounded-lg p-4">
                  <span className="text-muted-foreground">等待連接並開始遊玩！</span>
                </div>
              </div>

              <div className="mt-6">
                <Button asChild className="w-full bg-green-500 hover:bg-green-600">
                  <Link href="/connect">
                    <Link2 className="h-4 w-4 mr-2" />
                    查看詳細連線方式
                  </Link>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
