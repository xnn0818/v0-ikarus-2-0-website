import { PageLayout } from "@/components/page-layout"
import { Card } from "@/components/ui/card"
import { Ban, MessageSquareWarning, Code, Bug, Users2, Theater, FileText, ShieldAlert, AlertTriangle } from "lucide-react"

const rules = [
  {
    id: 1,
    title: "禁止宣傳其他伺服器",
    description: "不得以任何方式（包括私下形式）宣傳其他伺服器/直播其他伺服器畫面/宣傳自己群組，工作室，拉人離開等等（FIVEM 以外遊戲除外）",
    penalty: "永久封禁",
    penaltyColor: "bg-red-500/20 text-red-400",
    icon: Ban,
    iconColor: "text-red-400",
    iconBg: "bg-red-500/20",
  },
  {
    id: 2,
    title: "禁止歧視與人身攻擊",
    description: "遊戲公頻及麥克風語言言詞不得帶有歧視、人身攻擊。",
    penalty: "警告 x1",
    penaltyColor: "bg-yellow-500/20 text-yellow-400",
    icon: MessageSquareWarning,
    iconColor: "text-yellow-400",
    iconBg: "bg-yellow-500/20",
  },
  {
    id: 3,
    title: "禁止使用外掛腳本",
    description: "禁止非正當途徑進行遊玩！（例如：腳本、外掛、bug 等等）",
    penalty: "警告 x1 或永久封禁",
    penaltyColor: "bg-red-500/20 text-red-400",
    icon: Code,
    iconColor: "text-red-400",
    iconBg: "bg-red-500/20",
  },
  {
    id: 4,
    title: "禁止利用漏洞",
    description: "禁止利用任何漏洞刷任何物品。",
    penalty: "洗白 + 警告 1-3 支",
    penaltyColor: "bg-orange-500/20 text-orange-400",
    icon: Bug,
    iconColor: "text-orange-400",
    iconBg: "bg-orange-500/20",
  },
  {
    id: 5,
    title: "禁止多重帳號",
    description: "禁止創建多個身分進行遊玩。",
    penalty: "大小號洗白 + 警告 x1",
    penaltyColor: "bg-yellow-500/20 text-yellow-400",
    icon: Users2,
    iconColor: "text-yellow-400",
    iconBg: "bg-yellow-500/20",
  },
  {
    id: 6,
    title: "劇情需告知目的",
    description: "任何劇情都須[告知]，或有[明確目的]，若無目的或對話就算是無劇情。",
    penalty: "警告 x1",
    penaltyColor: "bg-yellow-500/20 text-yellow-400",
    icon: Theater,
    iconColor: "text-purple-400",
    iconBg: "bg-purple-500/20",
  },
  {
    id: 7,
    title: "名稱必須一致",
    description: "玩家名稱 DC & Steam & 遊戲身分證 & Fivem 設定名字必須一致。",
    penalty: "警告 x1",
    penaltyColor: "bg-yellow-500/20 text-yellow-400",
    icon: FileText,
    iconColor: "text-cyan-400",
    iconBg: "bg-cyan-500/20",
  },
  {
    id: 8,
    title: "禁止性騷擾",
    description: "禁止性騷擾男性/女性玩家，如玩家覺得其他玩家遭遇該情況，感到不舒服時請聯繫管理員處理。",
    penalty: "警告 x1 或永久封禁",
    penaltyColor: "bg-red-500/20 text-red-400",
    icon: ShieldAlert,
    iconColor: "text-pink-400",
    iconBg: "bg-pink-500/20",
  },
]

export default function RulesPage() {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative py-20">
        <div 
          className="absolute inset-0 bg-cover bg-center -z-10"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?w=1920&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-background/80" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">伺服器規則</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              請仔細閱讀並遵守以下規則，違規者將受到相應處罰
            </p>
          </div>
        </div>
      </section>

      {/* Rules Section */}
      <section className="py-16 relative">
        <div 
          className="absolute inset-0 bg-cover bg-center -z-10"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?w=1920&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-background/85" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {rules.map((rule) => (
              <Card key={rule.id} className="glass-card p-6">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl ${rule.iconBg} flex items-center justify-center shrink-0`}>
                    <rule.icon className={`h-6 w-6 ${rule.iconColor}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-purple-400 mb-2">
                      #{rule.id} {rule.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-3">
                      {rule.description}
                    </p>
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${rule.penaltyColor}`}>
                      <AlertTriangle className="h-3 w-3" />
                      {rule.penalty}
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
