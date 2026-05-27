import { PageLayout } from "@/components/page-layout"
import { Card } from "@/components/ui/card"
import { FileText, Calendar } from "lucide-react"

const updates = [
  {
    id: 1,
    title: "v2.5.0 更新公告",
    date: "2025-05-25",
    type: "更新",
    content: "新增空投爭奪戰模式、優化伺服器效能、修復多項已知問題。",
  },
  {
    id: 2,
    title: "v2.4.0 更新公告",
    date: "2025-05-18",
    type: "更新",
    content: "新增地盤爭奪系統、調整經濟平衡、新增多款載具。",
  },
  {
    id: 3,
    title: "伺服器維護通知",
    date: "2025-05-15",
    type: "公告",
    content: "伺服器將於 2025/05/16 凌晨 3:00-5:00 進行例行維護，届時將暫時無法連線。",
  },
]

export default function UpdatesPage() {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative py-20">
        <div 
          className="absolute inset-0 bg-cover bg-center -z-10"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-background/80" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center">
              <FileText className="h-6 w-6 text-cyan-400" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
              <span className="gradient-text">伺服器更新與公告</span>
            </h1>
          </div>
          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto">
            查看最新的伺服器更新、活動公告和重要消息
          </p>
        </div>
      </section>

      {/* Updates Section */}
      <section className="py-16 relative">
        <div 
          className="absolute inset-0 bg-cover bg-center -z-10"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-background/85" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto space-y-6">
            {updates.map((update) => (
              <Card key={update.id} className="glass-card p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-2 ${
                      update.type === "更新" 
                        ? "bg-cyan-500/20 text-cyan-400" 
                        : "bg-yellow-500/20 text-yellow-400"
                    }`}>
                      {update.type}
                    </span>
                    <h3 className="text-xl font-semibold">{update.title}</h3>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <Calendar className="h-4 w-4" />
                    {update.date}
                  </div>
                </div>
                <p className="text-muted-foreground">{update.content}</p>
              </Card>
            ))}

            {updates.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">目前沒有更新公告</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
