"use client"

import { PageLayout } from "@/components/page-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Car, Crosshair, Package, CreditCard, Truck, RefreshCw, HelpCircle, MessageCircle } from "lucide-react"
import { useState } from "react"

const categories = [
  { id: "all", name: "全部商品", icon: Package },
  { id: "vehicles", name: "載具", icon: Car },
  { id: "weapons", name: "武器", icon: Crosshair },
  { id: "items", name: "道具", icon: Package },
]

const products = [
  {
    id: 1,
    name: "豪華跑車套裝",
    category: "vehicles",
    price: 2500,
    description: "包含多款高級跑車",
  },
  {
    id: 2,
    name: "武器進階包",
    category: "weapons",
    price: 1500,
    description: "解鎖多種進階武器",
  },
  {
    id: 3,
    name: "VIP 會員資格",
    category: "items",
    price: 500,
    description: "享受專屬 VIP 福利",
  },
  {
    id: 4,
    name: "改裝車套裝",
    category: "vehicles",
    price: 1800,
    description: "經典改裝車款",
  },
  {
    id: 5,
    name: "特殊道具包",
    category: "items",
    price: 800,
    description: "稀有道具組合",
  },
  {
    id: 6,
    name: "近戰武器包",
    category: "weapons",
    price: 600,
    description: "各種近戰武器",
  },
]

const shopInfo = {
  payment: [
    "支援多種付款方式",
    "完成訂單後將透過 Discord 私訊通知",
    "請按照指示完成付款",
  ],
  delivery: [
    "確認付款後 24 小時內發貨",
    "遊戲內商品將自動配送至帳號",
    "如有問題請聯繫管理員",
  ],
  refund: [
    "虛擬商品一經發送不接受退款",
    "如有特殊情況請聯繫客服",
  ],
  help: [
    "加入我們的 Discord 伺服器",
    "點擊線上管理員",
  ],
}

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const filteredProducts = selectedCategory === "all" 
    ? products 
    : products.filter(p => p.category === selectedCategory)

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
              <span className="gradient-text">商店</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              購買遊戲商品，提升您的遊戲體驗
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <Button
                key={cat.id}
                variant={selectedCategory === cat.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(cat.id)}
                className={selectedCategory === cat.id ? "bg-cyan-500 hover:bg-cyan-600" : ""}
              >
                <cat.icon className="h-4 w-4 mr-2" />
                {cat.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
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
          {/* Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="glass-card p-6">
                <div className="aspect-video bg-secondary/50 rounded-lg mb-4 flex items-center justify-center">
                  <Package className="h-12 w-12 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-cyan-400">${product.price}</span>
                  <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                    購買
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Shop Info */}
          <Card className="glass-card p-8 max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <Package className="h-6 w-6 text-cyan-400" />
              <h2 className="text-xl font-semibold text-cyan-400">購物須知</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <CreditCard className="h-5 w-5 text-cyan-400" />
                  <h3 className="font-semibold text-cyan-400">付款方式</h3>
                </div>
                <ul className="space-y-2">
                  {shopInfo.payment.map((item, i) => (
                    <li key={i} className="text-muted-foreground text-sm flex items-start gap-2">
                      <span className="text-muted-foreground">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Truck className="h-5 w-5 text-yellow-400" />
                  <h3 className="font-semibold text-yellow-400">商品配送</h3>
                </div>
                <ul className="space-y-2">
                  {shopInfo.delivery.map((item, i) => (
                    <li key={i} className="text-muted-foreground text-sm flex items-start gap-2">
                      <span className="text-muted-foreground">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <RefreshCw className="h-5 w-5 text-cyan-400" />
                  <h3 className="font-semibold text-cyan-400">退款政策</h3>
                </div>
                <ul className="space-y-2">
                  {shopInfo.refund.map((item, i) => (
                    <li key={i} className="text-muted-foreground text-sm flex items-start gap-2">
                      <span className="text-muted-foreground">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <HelpCircle className="h-5 w-5 text-red-400" />
                  <h3 className="font-semibold text-red-400">需要幫助？</h3>
                </div>
                <ul className="space-y-2">
                  {shopInfo.help.map((item, i) => (
                    <li key={i} className="text-muted-foreground text-sm flex items-start gap-2">
                      <span className="text-muted-foreground">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </PageLayout>
  )
}
