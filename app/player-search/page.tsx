"use client"

import { PageLayout } from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import { useState } from "react"

export default function PlayerSearchPage() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center">
        <div 
          className="absolute inset-0 bg-cover bg-center -z-10"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1920&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-background/80" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">玩家搜尋</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              搜尋伺服器中的玩家資訊
            </p>

            <div className="max-w-xl mx-auto">
              <div className="glass-card p-6 rounded-xl">
                <div className="flex gap-3">
                  <Input
                    type="text"
                    placeholder="輸入玩家名字或姓氏..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 bg-secondary/50 border-border"
                  />
                  <Button className="bg-cyan-500 hover:bg-cyan-600">
                    <Search className="h-4 w-4 mr-2" />
                    搜尋
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
