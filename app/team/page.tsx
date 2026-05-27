import { PageLayout } from "@/components/page-layout"
import { Card } from "@/components/ui/card"
import { MessageCircle } from "lucide-react"
import Image from "next/image"

const teamMembers = [
  {
    name: "Kody Chan",
    role: "創辦人",
    roleColor: "bg-purple-500",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80",
  },
  {
    name: "博士助理",
    role: "創辦人",
    roleColor: "bg-purple-500",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    name: "阿儒",
    role: "管理員",
    roleColor: "bg-cyan-500",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcabd36?w=200&q=80",
  },
]

export default function TeamPage() {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative py-20">
        <div 
          className="absolute inset-0 bg-cover bg-center -z-10"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1920&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-background/80" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">管理團隊</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              認識我們專業且熱情的管理團隊，為您提供最佳遊戲體驗
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 relative">
        <div 
          className="absolute inset-0 bg-cover bg-center -z-10"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1920&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-background/85" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {teamMembers.map((member) => (
              <Card key={member.name} className="glass-card p-6 text-center">
                <div className="relative w-24 h-24 mx-auto mb-4">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-cyan-500/30">
                    <Image
                      src={member.avatar}
                      alt={member.name}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-medium text-white ${member.roleColor}`}>
                    {member.role}
                  </div>
                </div>
                <h3 className="text-lg font-semibold mt-4 mb-2">{member.name}</h3>
                <button className="text-muted-foreground hover:text-foreground transition-colors">
                  <MessageCircle className="h-5 w-5" />
                </button>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
