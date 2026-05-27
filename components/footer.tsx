import Link from "next/link"

const quickLinks = [
  { name: "伺服器規則", href: "/rules" },
  { name: "管理團隊", href: "/team" },
  { name: "常見問題", href: "/faq" },
]

const communityLinks = [
  { name: "Discord", href: "https://discord.gg/icarus" },
  { name: "論壇", href: "#" },
  { name: "Instagram", href: "#" },
]

const legalLinks = [
  { name: "服務條款", href: "#" },
  { name: "隱私政策", href: "#" },
  { name: "退款政策", href: "#" },
]

export function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl font-bold gradient-text-cyan">台灣之都全RP</span>
            </Link>
            <p className="text-muted-foreground text-sm">
              台灣半 RP FiveM 伺服器 - 多元遊戲模式
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">快速連結</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">社群</h3>
            <ul className="space-y-2">
              {communityLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">法律資訊</h3>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <div className="text-center text-muted-foreground text-sm">
            <p>&copy; 2025 台灣之都全RP. 版權所有。</p>
            <p className="mt-2">
              本伺服器與 Rockstar Games 或 Take-Two Interactive 無關
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
