"use client"

import { PageLayout } from "@/components/page-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronDown, Users } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

const faqs = [
  {
    question: "如何開始遊玩？",
    answer: "首先，您需要擁有正版 GTA V 遊戲。然後下載並安裝 FiveM 客戶端，加入我們的 Discord 伺服器申請白名單，完成後即可連線到伺服器開始遊玩。詳細步驟請參考安裝指南頁面。",
  },
  {
    question: "需要什麼配備要求？",
    answer: "建議配備：Windows 10 64位元作業系統、8GB RAM 以上、72GB 可用儲存空間、穩定的網路連線。您必須擁有 Steam 或 Epic Games 正版 GTA V 遊戲。",
  },
  {
    question: "伺服器有哪些遊戲模式？",
    answer: "我們提供多種遊戲模式，包括：空投爭奪戰、地盤爭奪、毒區對戰、角色扮演等。每種模式都有獨特的玩法和獎勵機制，滿足不同玩家的需求。",
  },
  {
    question: "什麼是半 RP 伺服器？",
    answer: "半 RP（角色扮演）伺服器結合了角色扮演元素與娛樂性遊戲模式。玩家可以自由選擇參與 RP 劇情或競技對戰，享受最大的遊戲自由度，不需要完全遵守嚴格的 RP 規則。",
  },
  {
    question: "違規會受到什麼懲罰？",
    answer: "根據違規嚴重程度，懲罰包括：口頭警告、正式警告、暫時封禁、永久封禁等。具體懲罰標準請參考伺服器規則頁面。嚴重違規如使用外掛、宣傳其他伺服器等將直接永久封禁。",
  },
]

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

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
              <span className="gradient-text">常見問題</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              關於台灣之都全RP 半 RP 伺服器的常見問題解答
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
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
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <Card 
                key={index} 
                className="glass-card overflow-hidden cursor-pointer"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <div className="p-6 flex items-center justify-between">
                  <h3 className="font-semibold">{faq.question}</h3>
                  <ChevronDown 
                    className={`h-5 w-5 text-muted-foreground transition-transform ${
                      openIndex === index ? "rotate-180" : ""
                    }`} 
                  />
                </div>
                {openIndex === index && (
                  <div className="px-6 pb-6 pt-0">
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </Card>
            ))}
          </div>

          {/* Contact Section */}
          <Card className="glass-card p-8 max-w-xl mx-auto mt-12 text-center">
            <h2 className="text-2xl font-bold mb-4">還有其他問題？</h2>
            <p className="text-muted-foreground mb-6">
              加入我們的 Discord 社群，我們的團隊會盡快為您解答
            </p>
            <Button asChild className="bg-purple-600 hover:bg-purple-700">
              <Link href="https://discord.gg/icarus" target="_blank">
                <Users className="h-4 w-4 mr-2" />
                加入 Discord
              </Link>
            </Button>
          </Card>
        </div>
      </section>
    </PageLayout>
  )
}
