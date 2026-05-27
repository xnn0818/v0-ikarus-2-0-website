import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

interface PageLayoutProps {
  children: React.ReactNode
  backgroundImage?: string
}

export function PageLayout({ children, backgroundImage }: PageLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16 relative">
        {backgroundImage && (
          <div
            className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-10"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          >
            <div className="absolute inset-0 bg-background/70" />
          </div>
        )}
        {children}
      </main>
      <Footer />
    </div>
  )
}
